const hardwareGuide = document.getElementById("hardware-help");
const guideForm = document.getElementById("hardware-guide");
const guideFields = guideForm.elements;
const guideSteps = guideForm.querySelectorAll("[data-guide-step]");
const guideProgress = guideForm.querySelectorAll(".guide-progress li");
const guideHeading = document.getElementById("guide-title");
const guideError = document.getElementById("guide-error");
const guideNext = document.getElementById("guide-next");
const guideBack = document.getElementById("guide-back");
const guideVramField = document.getElementById("guide-vram-field");
const guideTrigger = document.getElementById("guide-trigger");
let guideStep = 0;
let guideRam = null;
let guideReturnFocus = guideTrigger;

function syncGuide() {
  const platform = guideFields.platform.value;
  const mac = platform === "mac";
  const discrete = DISCRETE.has(guideFields.guideGpu.value);
  for (const hint of guideForm.querySelectorAll("[data-guide-platform]")) {
    hint.hidden = hint.dataset.guidePlatform !== platform;
  }
  document.getElementById("guide-intel-note").hidden = !mac || guideFields.macChip.value !== "intel";
  document.getElementById("guide-last-label").textContent = mac ? "آمادهٔ اجرا" : "گرافیک";
  document.getElementById("guide-ram-label").textContent = mac ? "ظرفیت حافظهٔ یکپارچه" : "ظرفیت حافظهٔ سیستم";
  document.getElementById("guide-mac-review").hidden = !mac;
  document.getElementById("guide-mac-memory").textContent = guideRam === null ? "" : `${format.format(guideRam)} GiB`;
  document.getElementById("guide-gpu-step").hidden = mac;
  guideVramField.hidden = mac || !discrete;
}

function showGuideStep(step) {
  guideStep = step;
  guideError.hidden = true;
  for (const [index, panel] of guideSteps.entries()) {
    panel.hidden = index !== step;
    if (index === step) guideProgress[index].setAttribute("aria-current", "step");
    else guideProgress[index].removeAttribute("aria-current");
  }
  const mac = guideFields.platform.value === "mac";
  guideHeading.textContent = [
    "روی چه دستگاهی اجرا می‌کنی؟",
    mac ? "مک چقدر حافظه دارد؟" : "عدد حافظه را پیدا کن",
    mac ? "مشخصات مک آماده است" : "کارت گرافیک مجزا داری؟",
  ][step];
  guideBack.hidden = step === 0;
  guideNext.textContent = step === 2 ? "نمایش مدل‌های مناسب ←" : "ادامه ←";
  syncGuide();
  guideHeading.focus();
}

function openGuide(trigger = guideTrigger) {
  if (hardwareGuide.open) return;
  guideReturnFocus = trigger;
  hardwareGuide.returnValue = "";
  hardwareGuide.showModal();
  showGuideStep(0);
}

function invalidGuideField(input, message) {
  input.setAttribute("aria-invalid", "true");
  guideError.textContent = message;
  guideError.hidden = false;
  input.focus();
  return null;
}

function guideCapacity(input, unit, min, max, caption) {
  const multiplier = unit.value === "mib" ? 1024 : 1;
  const value = parseCapacity(input.value) / multiplier;
  if (!Number.isFinite(value) || value < min || value > max) {
    const units = unit.options[unit.selectedIndex].text;
    return invalidGuideField(input, `${caption} را بین ${format.format(min * multiplier)} و ${format.format(max * multiplier)} ${units} وارد کن.`);
  }
  return value;
}

for (const launcher of document.querySelectorAll("[data-open-guide]")) {
  launcher.addEventListener("click", () => openGuide(launcher));
}
document.getElementById("guide-close").addEventListener("click", () => hardwareGuide.close());
guideBack.addEventListener("click", () => showGuideStep(guideStep - 1));
hardwareGuide.addEventListener("close", () => {
  if (hardwareGuide.returnValue !== "apply") guideReturnFocus.focus();
});
guideForm.addEventListener("input", event => {
  event.target.removeAttribute("aria-invalid");
  guideError.hidden = true;
});
guideForm.addEventListener("change", event => {
  if (event.target.name === "platform") {
    for (const name of ["guideRam", "macChip", "guideGpu", "guideVram"]) {
      guideFields[name].value = "";
      guideFields[name].removeAttribute("aria-invalid");
    }
    guideFields.ramUnit.value = guideFields.platform.value === "linux" ? "mib" : "gib";
    guideFields.guideRam.placeholder = guideFields.platform.value === "linux" ? "۱۵۸۴۰" : "۱۶";
  }
  if (event.target.name === "guideGpu") {
    const linuxNvidia = guideFields.platform.value === "linux" && guideFields.guideGpu.value === "nvidia";
    guideFields.guideVram.value = "";
    guideFields.vramUnit.value = linuxNvidia ? "mib" : "gib";
    guideFields.guideVram.placeholder = linuxNvidia ? "۸۱۹۲" : "۸";
  }
  syncGuide();
});
for (const button of guideForm.querySelectorAll("[data-guide-copy]")) {
  button.addEventListener("click", () => {
    copySettings(button, document.getElementById(button.dataset.guideCopy).textContent, "فرمان کپی شد.");
  });
}
guideForm.addEventListener("submit", event => {
  event.preventDefault();
  guideError.hidden = true;
  const platform = guideFields.platform.value;
  if (guideStep === 0) {
    if (!platform) return invalidGuideField(guideFields.platform[0], "اول بگو مدل روی چه دستگاهی اجرا می‌شود.");
  } else if (guideStep === 1) {
    if (platform === "mac" && guideFields.macChip.value !== "apple") {
      const message = guideFields.macChip.value === "intel"
        ? "برای این مسیر به مک با تراشهٔ اپل نیاز است."
        : "از بخش اطلاعات مک، نوع تراشه را انتخاب کن.";
      return invalidGuideField(guideFields.macChip, message);
    }
    guideRam = guideCapacity(guideFields.guideRam, guideFields.ramUnit, 2, 512, "حافظهٔ سیستم");
    if (guideRam === null) return;
  } else {
    const accelerator = platform === "mac" ? "apple" : guideFields.guideGpu.value;
    if (!accelerator) return invalidGuideField(guideFields.guideGpu, "نوع کارت را انتخاب کن یا با پردازنده ادامه بده.");
    let vram = "";
    if (DISCRETE.has(accelerator)) {
      vram = guideCapacity(guideFields.guideVram, guideFields.vramUnit, 1, 256, "حافظهٔ گرافیکی");
      if (vram === null) return;
    }
    hardwareGuide.close("apply");
    applyHardware({ os: platform, accelerator, ram: guideRam, vram });
    form.requestSubmit();
    return;
  }
  showGuideStep(guideStep + 1);
});

function openLinkedGuide() {
  if (window.location.hash === "#hardware-help") openGuide();
}
window.addEventListener("hashchange", openLinkedGuide);
openLinkedGuide();
