const catalog = JSON.parse(document.getElementById("catalog").textContent);
const form = document.getElementById("hardware");
const fields = form.elements;
const error = document.getElementById("error");
const results = document.getElementById("results");
const cards = document.getElementById("cards");
const feedback = document.getElementById("feedback");
const format = new Intl.NumberFormat("fa-IR");
const modeLabels = {
  gpu: "اجرای GPU", hybrid: "اجرای ترکیبی CPU و GPU", cpu: "اجرای CPU",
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

function capacity(field, label, min, max, optional = false, integer = false) {
  if (optional && !field.value.trim()) return null;
  const value = parseCapacity(field.value);
  if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
    if (field.closest("details")) field.closest("details").open = true;
    field.setAttribute("aria-invalid", "true");
    field.focus();
    throw new Error(`${label} را ${integer ? "به‌صورت عدد صحیح " : ""}بین ${format.format(min)} و ${format.format(max)} وارد کنید.`);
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
  document.getElementById("ram-label").textContent = mac ? "حافظهٔ یکپارچه (Unified Memory)" : "حافظهٔ سیستم (RAM)";
  document.getElementById("memory-note").textContent = dedicated
    ? "برای VRAM، حافظهٔ اختصاصی همان کارتی را وارد کنید که در LM Studio انتخاب می‌کنید."
    : "فقط ظرفیت کل حافظهٔ سیستم را وارد کنید. ارقام فارسی و انگلیسی پذیرفته می‌شوند.";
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

async function copySettings(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "کپی شد";
    feedback.textContent = "تنظیمات LM Studio کپی شد.";
  } catch {
    const fallback = el("textarea", "copy-fallback");
    fallback.value = text;
    fallback.readOnly = true;
    fallback.setAttribute("aria-label", "تنظیمات برای کپی دستی");
    button.replaceWith(fallback);
    fallback.focus();
    fallback.select();
    feedback.textContent = "متن تنظیمات انتخاب شد. از کلید کپی استفاده کنید.";
  }
}

function modelCard(result, index) {
  const { model, settings } = result;
  const article = el("article", index === 0 ? "card featured" : "card");
  const meta = el("div", "card-meta");
  meta.append(el("span", "mode", modeLabels[settings.mode]));
  if (index === 0) meta.append(el("span", "first", "پیشنهاد اول"));

  const name = el("h3", "model-name", model.name);
  name.dir = "ltr";
  const caption = el("p", "model-caption", `${model.publisher}  ·  ${model.quant}  ·  ${(model.bytes / GIB).toFixed(2)} GiB`);
  caption.dir = "ltr";
  const description = el("p", "model-description", model.description);
  const highlights = el("div", "metrics");
  for (const [label, value] of [["Context", format.format(settings.context)], ["Runtime", settings.backend]]) {
    const tile = el("div", "metric");
    tile.append(el("span", "", label), el("strong", "", value));
    highlights.append(tile);
  }

  const settingsBox = el("details", "settings");
  settingsBox.open = index === 0;
  settingsBox.append(el("summary", "", "تنظیمات LM Studio"));
  const rows = configuration(result);
  const config = el("dl", "config");
  config.dir = "ltr";
  for (const [label, value] of rows) {
    const row = el("div", "config-row");
    row.append(el("dt", "", label), el("dd", "", value));
    config.append(row);
  }
  const estimateParam = settings.mode === "cpu" ? "off"
    : settings.mode === "hybrid" ? (settings.layers / model.layers).toFixed(2)
    : settings.layers === "Max" ? "max" : null;
  const command = `lms load "MODEL_KEY" --context-length ${settings.context}${estimateParam ? ` --gpu ${estimateParam}` : ""} --estimate-only`;
  const metadataNote = el("p", "hint", "* اگر گزینه در runtime موجود است. برای Offload ترکیبی عدد لایه‌ها تخمین شروع است.");
  const commandBox = el("code", "command", command);
  commandBox.dir = "ltr";
  settingsBox.append(config, metadataNote, el("p", "hint", "کلید مدل را از lms ls بردارید و حافظه را پیش از بارگذاری تخمین بزنید."), commandBox);
  if (settings.backend === "Vulkan") {
    settingsBox.append(el("p", "hint", "Vulkan را وقتی انتخاب کنید که LM Studio پردازندهٔ گرافیکی را شناسایی کند. در غیر این صورت CPU را در فرم انتخاب کنید."));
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
  actions.append(link("دانلود GGUF", download, "download"), link("منبع مدل", repo), copyButton);
  article.append(meta, name, caption, description, highlights, settingsBox, actions);
  return article;
}

form.addEventListener("change", event => {
  if (event.target === fields.os || event.target === fields.accelerator) syncHardware();
  results.hidden = true;
});
form.addEventListener("input", event => {
  event.target.removeAttribute("aria-invalid");
  error.hidden = true;
  results.hidden = true;
});
form.addEventListener("submit", event => {
  event.preventDefault();
  error.hidden = true;
  results.hidden = true;
  let system;
  try {
    system = {
      accelerator: fields.accelerator.value,
      ram: capacity(fields.ram, "RAM", 2, 512),
      vram: fields.vram.disabled ? 0 : capacity(fields.vram, "VRAM", 1, 256),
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
  if (reduced) notes.push(`برای ${format.format(reduced)} مدل، Context قابل شروع کمتر از مقدار درخواستی است.`);
  if (matches.diskExcluded) notes.push(`${format.format(matches.diskExcluded)} مدل به دلیل فضای دیسک کنار گذاشته شد.`);
  if (notes.length === 0) notes.push("تنظیمات براساس حافظهٔ واردشده تخمین زده شده‌اند. قبل از بارگذاری از برآورد LM Studio استفاده کنید.");
  document.getElementById("summary").textContent = notes.join(" ");
  cards.replaceChildren(...matches.results.map(modelCard));
  results.hidden = false;
  document.getElementById("result-heading").focus();
});

document.getElementById("catalog-count").textContent = `${format.format(catalog.models.length)} مدل GGUF`;
const date = el("bdi", "", catalog.verified_on);
date.dir = "ltr";
document.getElementById("catalog-date").append("بررسی فایل‌ها در ", date);
syncHardware();
