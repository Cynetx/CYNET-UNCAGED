const sampleSection = document.getElementById("persian-samples");
const sampleChoices = document.getElementById("sample-choices");
const samplePrompt = document.getElementById("sample-prompt");
const sampleCards = document.getElementById("sample-cards");
const sampleCopy = document.getElementById("sample-copy");
const sampleModels = new Map(catalog.models.map(model => [model.sha256, model]));
const sampleCases = persianSamples.cases.filter(example => example.answers.some(answer => sampleModels.has(answer.sha256)));

function showPersianSamples(example, selectedButton) {
  for (const button of sampleChoices.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selectedButton));
  }
  const fallback = sampleSection.querySelector(".sample-prompt-header .copy-fallback");
  if (fallback) fallback.replaceWith(sampleCopy);
  sampleCopy.textContent = "کپی درخواست";
  samplePrompt.textContent = example.prompt;
  sampleCards.replaceChildren();
  for (const answer of example.answers) {
    const model = sampleModels.get(answer.sha256);
    if (!model) continue;
    const card = el("article", "sample-card");
    const name = el("h3", "sample-model", model.name);
    name.dir = "ltr";
    name.lang = "en";
    const quant = el("span", "sample-quant", model.quant);
    quant.dir = "ltr";
    const response = el("blockquote", "sample-answer", answer.text);
    response.dir = "auto";
    card.append(name, quant, response);
    if (answer.finish_reason === "length") card.append(el("p", "hint", "تولید با رسیدن به سقف توکن متوقف شد."));
    sampleCards.append(card);
  }
}

if (sampleCases.length) {
  for (const example of sampleCases) {
    const button = el("button", "sample-choice", example.label);
    button.type = "button";
    button.addEventListener("click", () => showPersianSamples(example, button));
    sampleChoices.append(button);
  }
  const run = persianSamples.run;
  const runDate = el("time", "", run.recorded_on);
  runDate.dateTime = run.recorded_on;
  runDate.dir = "ltr";
  document.getElementById("sample-run").append(
    localized("span", "", `اجرای محلی با ${run.engine} روی ${run.backend}، زمینهٔ ${format.format(run.context)} توکن`),
    " · ", runDate
  );
  sampleCopy.addEventListener("click", () => copySettings(sampleCopy, samplePrompt.textContent, "درخواست فارسی کپی شد."));
  showPersianSamples(sampleCases[0], sampleChoices.firstElementChild);
  sampleSection.hidden = false;
  document.getElementById("samples-link").hidden = false;
}
