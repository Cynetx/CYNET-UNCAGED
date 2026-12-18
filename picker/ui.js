const catalog = JSON.parse(document.getElementById("catalog").textContent);
const persianSamples = JSON.parse(document.getElementById("persian-sample-data").textContent);
const testedFiles = new Set(persianSamples.cases.flatMap(example => example.answers.map(answer => answer.sha256)));
const form = document.getElementById("hardware");
const fields = form.elements;
const error = document.getElementById("error");
const results = document.getElementById("results");
const cards = document.getElementById("cards");
const feedback = document.getElementById("feedback");
const format = new Intl.NumberFormat("fa-IR");
const presets = {
  laptop: { os: "windows", accelerator: "cpu", ram: 8, vram: "" },
  desktop: { os: "windows", accelerator: "nvidia", ram: 16, vram: 8 },
  mac: { os: "mac", accelerator: "apple", ram: 16, vram: "" },
};
const presetButtons = document.querySelectorAll("[data-preset]");
const modeLabels = {
  gpu: "کارت گرافیک", hybrid: "پردازنده و کارت گرافیک", cpu: "فقط پردازنده",
  shared: "گرافیک مجتمع", unified: "حافظهٔ یکپارچه",
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label, href, className = "") {
  const anchor = el("a", className, label);
  anchor.href = href;
  return anchor;
}

function localized(tag, className, text) {
  const node = el(tag, className);
  const parts = text.split(/([A-Za-z][A-Za-z0-9.+/-]*(?: [A-Za-z][A-Za-z0-9.+/-]*)*)/);
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 0) {
      node.append(part);
    } else {
      const term = el("bdi", "", part);
      term.dir = "ltr";
      term.lang = "en";
      node.append(term);
    }
  }
  return node;
}

function capacity(field, label, min, max, optional = false, integer = false) {
  if (optional && !field.value.trim()) return null;
  const value = parseCapacity(field.value);
  if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
    if (field.closest("details")) field.closest("details").open = true;
    field.setAttribute("aria-invalid", "true");
    field.focus();
    throw new Error(`${label} را ${integer ? "به‌صورت عدد صحیح " : ""}بین ${format.format(min)} و ${format.format(max)} وارد کن.`);
  }
  return value;
}

function syncHardware() {
  const mac = fields.os.value === "mac";
  fields.accelerator.disabled = mac;
  fields.accelerator.querySelector('option[value="apple"]').disabled = !mac;
  if (mac) fields.accelerator.value = "apple";
  else if (fields.accelerator.value === "apple") fields.accelerator.value = "cpu";

  const dedicated = DISCRETE.has(fields.accelerator.value);
  document.getElementById("vram-field").hidden = !dedicated;
  fields.vram.disabled = !dedicated;
  document.getElementById("ram-label").textContent = mac ? "حافظهٔ یکپارچه" : "حافظهٔ سیستم";
  document.getElementById("ram-abbr").textContent = mac ? "Unified Memory" : "RAM";
  document.getElementById("memory-note").textContent = dedicated
    ? "حافظهٔ اختصاصی همان کارتی را وارد کن که برای اجرا انتخاب کرده‌ای."
    : "ظرفیت کل حافظهٔ سیستم را وارد کن. ارقام فارسی و انگلیسی هر دو پذیرفته می‌شوند.";
}

function showMemory() {
  const ram = parseCapacity(fields.ram.value);
  const vram = fields.vram.disabled ? 0 : parseCapacity(fields.vram.value);
  const validRam = ram >= 2 && ram <= 512;
  const validVram = vram >= 1 && vram <= 256;
  const shared = ["apple", "shared"].includes(fields.accelerator.value);
  const scale = Math.max(8, validRam ? ram : 0, validVram ? vram : 0);
  const liveVram = document.getElementById("live-vram");
  document.getElementById("live-ram-label").textContent = shared ? "حافظهٔ مشترک سیستم" : "حافظهٔ سیستم";
  document.getElementById("live-ram").textContent = validRam ? `${format.format(ram)} GiB` : "—";
  liveVram.textContent = validVram ? `${format.format(vram)} GiB` : shared ? "اشتراکی" : "—";
  liveVram.dir = validVram ? "ltr" : "rtl";
  document.getElementById("ram-bar").style.setProperty("--capacity", `${validRam ? 100 * ram / scale : 0}%`);
  document.getElementById("vram-bar").style.setProperty("--capacity", `${validVram ? 100 * vram / scale : 0}%`);
}

function applyHardware(profile, activePreset = null) {
  for (const [name, value] of Object.entries(profile)) {
    fields[name].value = typeof value === "number" ? format.format(value) : value;
    fields[name].removeAttribute("aria-invalid");
  }
  for (const preset of presetButtons) preset.setAttribute("aria-pressed", String(preset === activePreset));
  syncHardware();
  showMemory();
  results.hidden = true;
  error.hidden = true;
}

function configuration({ model, settings }) {
  const reasoning = model.profile.startsWith("qwen") || model.profile.startsWith("gemma");
  const samplingLabels = {
    temperature: "Temperature", topP: "Top P", topK: "Top K",
    minP: "Min P", presence: "Presence Penalty", repeat: "Repeat Penalty",
  };
  const offload = settings.mode === "hybrid" ? `${settings.layers} layers (start)` : settings.layers;
  return [
    ["Runtime", `llama.cpp · ${settings.backend}`],
    ["Context Length", settings.context],
    ["GPU Offload", offload],
    ["CPU Threads", settings.threads],
    ["Evaluation Batch Size", settings.batch],
    ["Physical Batch Size*", settings.physicalBatch],
    ["Max Concurrent Predictions*", 1],
    ["Offload KV Cache to GPU*", settings.cache ? "On" : "Off"],
    ["Flash Attention*", settings.mode === "cpu" ? "Runtime default" : "On if supported"],
    ["Try mmap()*", "On"],
    ["Keep Model in Memory*", "Off"],
    ["Enable Thinking*", reasoning ? "Off" : "—"],
    ["Vision", "Text GGUF only"],
    ...Object.entries(settings.sampling).map(([key, value]) => [samplingLabels[key], value]),
  ];
}

async function copySettings(button, text, confirmation = "تنظیمات LM Studio کپی شد.") {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "کپی شد";
    feedback.textContent = confirmation;
  } catch {
    const fallback = el("textarea", "copy-fallback");
    fallback.value = text;
    fallback.readOnly = true;
    fallback.setAttribute("aria-label", "متن برای کپی دستی");
    button.replaceWith(fallback);
    fallback.focus();
    fallback.select();
    feedback.textContent = "متن تنظیمات انتخاب شد. از کلید کپی استفاده کنید.";
  }
}

function modelCard(result, index) {
  const { model, settings } = result;
  const article = el("article", index === 0 ? "card featured" : "card");
  article.dataset.mode = settings.mode;
  const meta = el("div", "card-meta");
  meta.append(el("span", "mode", modeLabels[settings.mode]));
  if (index === 0) meta.append(el("span", "first", "پیشنهاد اول"));

  const name = el("h3", "model-name", model.name);
  name.dir = "ltr";
  name.lang = "en";
  const caption = el("p", "model-caption", `${model.publisher} · ${model.quant}`);
  caption.dir = "ltr";
  caption.lang = "en";
  const description = localized("p", "model-description", model.description);
  const highlights = el("div", "metrics");
  const metrics = [
    ["حجم فایل", `${(model.bytes / GIB).toFixed(2)} GiB`],
    ["طول زمینه", format.format(settings.context)],
    ["موتور اجرا", settings.backend],
  ];
  for (const [label, value] of metrics) {
    const tile = el("div", "metric");
    const data = el("strong", "", value);
    data.dir = "ltr";
    tile.append(el("span", "", label), data);
    highlights.append(tile);
  }

  const settingsBox = el("details", "settings");
  settingsBox.open = index === 0;
  settingsBox.append(localized("summary", "", "تنظیمات LM Studio"));
  const rows = configuration(result);
  const config = el("dl", "config");
  config.dir = "ltr";
  config.lang = "en";
  for (const [label, value] of rows) {
    const row = el("div", "config-row");
    row.append(el("dt", "", label), el("dd", "", value));
    config.append(row);
  }
  const estimateParam = settings.mode === "cpu" ? "off"
    : settings.mode === "hybrid" ? (settings.layers / model.layers).toFixed(2)
    : settings.layers === "Max" ? "max" : null;
  const command = `lms load "MODEL_KEY" --context-length ${settings.context}${estimateParam ? ` --gpu ${estimateParam}` : ""} --estimate-only`;
  const metadataNote = el("p", "hint", "گزینه‌های ستاره‌دار به موتور اجرا بستگی دارند. تعداد لایه‌ها در اجرای ترکیبی برآورد اولیه است.");
  const commandBox = el("code", "command", command);
  commandBox.dir = "ltr";
  settingsBox.append(config, metadataNote, localized("p", "hint", "کلید مدل را از lms ls بگیر و حافظه را پیش از بارگذاری تخمین بزن."), commandBox);
  if (settings.backend === "Vulkan") {
    settingsBox.append(localized("p", "hint", "اگر LM Studio کارت را با Vulkan شناسایی کرد، همین موتور را انتخاب کن. در غیر این صورت حالت پردازنده را امتحان کن."));
  }

  const actions = el("div", "card-actions");
  const repo = `https://huggingface.co/${model.repo}`;
  const download = `${repo}/resolve/${model.revision}/${encodeURIComponent(model.file)}?download=true`;
  const copyButton = el("button", "copy", "کپی تنظیمات");
  copyButton.type = "button";
  copyButton.addEventListener("click", () => copySettings(copyButton, [
    model.name,
    model.file,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    command,
  ].join("\n")));
  actions.append(link("دانلود مدل", download, "download"), copyButton, link("صفحهٔ ناشر ↗", repo));
  if (testedFiles.has(model.sha256)) actions.append(link("نمونهٔ فارسی ↓", "#persian-samples"));
  article.append(meta, name, caption, description, highlights, settingsBox, actions);
  return article;
}

form.addEventListener("change", event => {
  if (event.target === fields.os || event.target === fields.accelerator) syncHardware();
  showMemory();
  results.hidden = true;
});
form.addEventListener("input", event => {
  event.target.removeAttribute("aria-invalid");
  if (Object.hasOwn(presets.laptop, event.target.name)) {
    for (const button of presetButtons) button.setAttribute("aria-pressed", "false");
    showMemory();
  }
  error.hidden = true;
  results.hidden = true;
});
for (const button of presetButtons) {
  button.addEventListener("click", () => applyHardware(presets[button.dataset.preset], button));
}
form.addEventListener("submit", event => {
  event.preventDefault();
  error.hidden = true;
  results.hidden = true;
  let system;
  try {
    system = {
      accelerator: fields.accelerator.value,
      ram: capacity(fields.ram, "حافظهٔ سیستم", 2, 512),
      vram: fields.vram.disabled ? 0 : capacity(fields.vram, "حافظهٔ گرافیکی", 1, 256),
      disk: capacity(fields.disk, "فضای آزاد دیسک", 0, 8192, true),
      cores: capacity(fields.cores, "تعداد هسته‌های فیزیکی", 1, 256, true, true),
      context: Number(fields.context.value),
      priority: fields.priority.value,
    };
  } catch (issue) {
    error.textContent = issue.message;
    error.hidden = false;
    return;
  }

  const matches = recommend(catalog.models, system);
  const reduced = matches.results.filter(item => item.settings.context < system.context).length;
  document.getElementById("result-count").textContent = `${format.format(matches.results.length)} مدل`;
  const notes = [];
  if (!matches.results.length) notes.push("مدلی با این بودجهٔ حافظه و دیسک پیدا نشد.");
  if (reduced) notes.push(`برای ${format.format(reduced)} مدل، طول زمینهٔ قابل اجرا کمتر از مقدار درخواستی است.`);
  if (matches.diskExcluded) notes.push(`${format.format(matches.diskExcluded)} مدل به دلیل فضای دیسک کنار گذاشته شد.`);
  if (notes.length === 0) notes.push("پیش از بارگذاری، مصرف حافظه را با فرمان برآورد LM Studio بررسی کن.");
  document.getElementById("summary").replaceChildren(...localized("span", "", notes.join(" ")).childNodes);
  cards.replaceChildren(...matches.results.map(modelCard));
  results.hidden = false;
  document.getElementById("result-heading").focus();
});

document.getElementById("catalog-count").textContent = `${format.format(catalog.models.length)} مدل`;
const date = el("bdi", "", catalog.verified_on);
date.dir = "ltr";
document.getElementById("catalog-date").append("بررسی فایل‌ها در ", date);
syncHardware();
showMemory();
