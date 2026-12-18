const GIB = 2 ** 30;
const CONTEXTS = [32768, 16384, 8192, 4096, 2048, 1024];
const DISCRETE = new Set(["nvidia", "amd", "intel"]);
const QWEN = { temperature: 0.7, topP: 0.8, topK: 20, minP: 0, presence: 1.5, repeat: 1 };
const SAMPLING = {
  qwen35: QWEN,
  qwen36: QWEN,
  qwen38: QWEN,
  "gemma-e4b": { temperature: 1, topP: 0.95, topK: 64 },
  "gemma-12b": { temperature: 0.6, topP: 0.9, topK: 64, minP: 0.05, repeat: 1.1 },
  llama: { temperature: 0.6, topP: 0.9 },
  mistral: { temperature: 0.15 },
};

export function parseCapacity(value) {
  const digits = [..."۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩"];
  const normalized = String(value).trim().replace(/[۰-۹٠-٩]/g, char => digits.indexOf(char) % 10)
    .replace("٫", ".");
  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}

function planFor(model, system, context) {
  const weight = model.bytes / GIB;
  const ramBudget = system.ram - Math.min(10, Math.max(1.5, system.ram * 0.25));
  const gpuBudget = system.vram - Math.min(4, Math.max(0.75, system.vram * 0.12));
  const cache = model.kv_gib_per_1k * context / 1024;
  const runtime = Math.max(0.65, weight * 0.05);
  const total = weight * 1.03 + cache + runtime;

  if (DISCRETE.has(system.accelerator) && system.ram >= 4) {
    const staging = Math.max(0.8, weight * 0.08);
    if (total <= gpuBudget && staging <= ramBudget) {
      return { mode: "gpu", context, layers: "Max", cache: true };
    }

    // Reserve space for temporary buffers and for uneven weight sizes between layers.
    const fraction = Math.min(0.9, (gpuBudget - runtime) / (weight * 1.25));
    const layers = Math.floor(fraction * model.layers);
    if (layers > 0 && total - weight * (layers / model.layers) * 0.85 + staging <= ramBudget) {
      return { mode: "hybrid", context, layers, cache: false };
    }
  }

  if (total <= ramBudget) {
    if (system.accelerator === "apple") {
      return { mode: "unified", context, layers: "Max", cache: true };
    }
    if (system.accelerator === "shared") {
      return { mode: "shared", context, layers: "Auto", cache: false };
    }
    return { mode: "cpu", context, layers: 0, cache: false };
  }
  return null;
}

const MODE_RANK = { gpu: 0, unified: 0, shared: 1, hybrid: 1, cpu: 2 };

function settingsFor(model, system, plan) {
  const tight = system.ram <= 8 || plan.context <= 2048 || (plan.mode === "hybrid" && system.vram <= 6);
  const batch = tight ? 256 : 512;
  const accelerated = plan.mode !== "cpu";
  return {
    ...plan, batch, physicalBatch: batch / 2,
    backend: accelerated ? {
      apple: "Metal", nvidia: "CUDA", amd: "Vulkan", intel: "Vulkan", shared: "Vulkan",
    }[system.accelerator] : "CPU",
    threads: system.cores || "Auto",
    sampling: SAMPLING[model.profile],
  };
}

export function recommend(models, system) {
  const contexts = CONTEXTS.filter(context => context <= system.context);
  const results = [];
  let diskExcluded = 0;

  for (const model of models) {
    const plan = contexts.map(context => planFor(model, system, context)).find(Boolean);
    if (!plan) continue;
    if (system.disk !== null && model.bytes / GIB + 0.5 > system.disk) {
      diskExcluded += 1;
      continue;
    }
    results.push({ model, settings: settingsFor(model, system, plan) });
  }

  results.sort((a, b) => {
    const context = b.settings.context - a.settings.context;
    const mode = MODE_RANK[a.settings.mode] - MODE_RANK[b.settings.mode];
    const size = a.model.bytes - b.model.bytes;
    if (system.priority === "speed") return context || mode || size;
    if (system.priority === "capacity") return context || -size || mode;
    return context || mode || -size;
  });
  return { results, diskExcluded };
}
