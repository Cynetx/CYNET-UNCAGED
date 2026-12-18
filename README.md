<div dir="rtl" align="right">

<p align="center">
  <img src="assets/banner.png" width="100%" alt="CYNET-UNCAGED — مدل‌های زبانی محلی و بدون سانسور">
</p>

<p align="center">
  <strong>مدل زبانی محلی، بدون سانسور، روی سیستم خودت.</strong><br>
  <sub>مدل <span dir="ltr">GGUF</span> مناسب سیستمت را پیدا کن، دانلود کن و با تنظیمات آماده در <span dir="ltr">LM Studio</span> اجرا کن.</sub>
</p>

<p align="center">
  <a href="https://cynetx.github.io/CYNET-UNCAGED/"><img alt="انتخاب مدل" height="30" src="assets/badges/model-picker.svg"></a>
  <a href="#دانلود-مدل‌ها"><img alt="دانلود مدل‌ها" height="30" src="assets/badges/downloads.svg"></a>
  <a href="docs/run.md#lm-studio"><img alt="راهنمای نصب" height="30" src="assets/badges/setup.svg"></a>
  <a href="docs/index.html"><img alt="نسخهٔ آفلاین" height="30" src="assets/badges/offline.svg"></a>
</p>

<p align="center">
  <a href="https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml"><img alt="وضعیت بررسی کاتالوگ" height="20" src="https://img.shields.io/github/actions/workflow/status/Cynetx/CYNET-UNCAGED/catalog.yml?branch=main&amp;label=catalog&amp;style=flat-square&amp;labelColor=1E293B"></a>
  <a href="#دانلود-مدل‌ها"><img alt="فرمت GGUF، کوانت Q4_K_M" height="20" src="https://img.shields.io/badge/GGUF-Q4__K__M-1D4ED8?style=flat-square&amp;labelColor=1E293B"></a>
  <a href="LICENSE"><img alt="مجوز MIT" height="20" src="https://img.shields.io/badge/License-MIT-C2410C?style=flat-square&amp;labelColor=1E293B"></a>
</p>

<p align="center"><img src="assets/divider.svg" width="100%" height="8" alt=""></p>

<p><strong>روی همین سیستم اجراش کن.</strong> این مخزن فقط یک فهرست لینک نیست؛ هر مدل از قبل بر اساس رم و حافظهٔ گرافیکت دسته‌بندی شده، حجم واقعی و هش فایل ثبت شده و هر شب هم به‌صورت خودکار بررسی می‌شود تا لینک خراب یا حجم اشتباه سر راهت نباشد.</p>

<table dir="rtl" width="100%">
<tr>
<td width="50%" align="right" valign="top">🔓 <strong>بدون سانسور</strong><br><sub>کوانت <span dir="ltr">Q4_K_M</span> از نسخه‌های <span dir="ltr">Uncensored / Heretic / Abliterated</span></sub></td>
<td width="50%" align="right" valign="top">💻 <strong>صددرصد محلی و محرمانه</strong><br><sub>همه‌چیز روی سیستم خودت اجرا می‌شود؛ هیچ داده‌ای جایی نمی‌رود</sub></td>
</tr>
<tr>
<td align="right" valign="top">🎛️ <strong>انتخابگر هوشمند</strong><br><sub>بر اساس رم و <span dir="ltr">VRAM</span> سیستمت مناسب‌ترین مدل را پیشنهاد می‌دهد</sub></td>
<td align="right" valign="top">🩺 <strong>بررسی خودکار روزانه</strong><br><sub>لینک، حجم و هش فایل‌ها با <span dir="ltr">CI</span> سنجیده می‌شود</sub></td>
</tr>
<tr>
<td align="right" valign="top">🧰 <strong>راهنمای اجرای فارسی</strong><br><sub>تنظیمات آمادهٔ <span dir="ltr">LM Studio / Ollama / llama.cpp</span></sub></td>
<td align="right" valign="top">🌐 <strong>انتخاب‌گر آفلاین</strong><br><sub>یک فایل <span dir="ltr">HTML</span>؛ حتی بدون اینترنت کار می‌کند</sub></td>
</tr>
</table>

<p align="center"><img src="assets/divider.svg" width="100%" height="8" alt=""></p>

### انتخاب سریع

سیستمت به کدوم نزدیک‌تره؟ همون گزینه رو باز کن.

<details dir="rtl" open>
<summary>🟢 <strong>لپ‌تاپ یا سیستم سبک</strong> &nbsp; <img height="18" alt="۴ تا ۸ گیگ رم" src="https://img.shields.io/badge/RAM-4%20to%208%20GiB-047857?style=flat-square&amp;labelColor=1E293B"></summary>

با <span dir="ltr"><strong>Qwen3.5 2B</strong></span> شروع کن. اگر حافظه خیلی محدوده، <span dir="ltr">0.8B</span> سبک‌تره. با ۸ گیگ رم و حافظهٔ آزاد کافی، <span dir="ltr">4B</span> هم گزینهٔ بعدیه.

<kbd>Context</kbd> <kbd>۲۰۴۸ توکن</kbd> برای شروع

</details>

<details dir="rtl">
<summary>🔵 <strong>سیستم میان‌رده</strong> &nbsp; <img height="18" alt="۶ تا ۱۲ گیگ حافظهٔ گرافیکی، پیشنهاد رم ۱۶ گیگ" src="https://img.shields.io/badge/VRAM-6%20to%2012%20GiB-1D4ED8?style=flat-square&amp;labelColor=1E293B"></summary>

<kbd>۱۶ گیگ رم</kbd> برای این رده

<span dir="ltr"><strong>Qwen3.5 9B</strong></span> و <span dir="ltr">Gemma 4 E4B</span> گزینه‌های شروع‌اند. با حافظهٔ گرافیکی بیشتر، <span dir="ltr">Gemma 4 12B</span> را هم در انتخاب‌گر بررسی کن.

<kbd>Context</kbd> <kbd>۴۰۹۶ توکن</kbd> برای شروع

</details>

<details dir="rtl">
<summary>🟣 <strong>سیستم پرقدرت</strong> &nbsp; <img height="18" alt="۱۶ تا ۲۴ گیگ حافظهٔ گرافیکی، پیشنهاد رم ۳۲ گیگ" src="https://img.shields.io/badge/VRAM-16%20to%2024%20GiB-6D28D9?style=flat-square&amp;labelColor=1E293B"></summary>

<kbd>۳۲ گیگ رم</kbd> برای این رده

<span dir="ltr"><strong>Mistral Small 24B</strong></span> یا <span dir="ltr"><strong>Qwen3.8 27B</strong></span> را بررسی کن. وقتی حافظهٔ کارت کم می‌آید، انتخاب‌گر می‌تواند اجرای ترکیبی پردازنده و کارت گرافیک را پیشنهاد بدهد.

<kbd>Context</kbd> <kbd>۴۰۹۶ توکن</kbd> برای شروع · با حافظهٔ کافی <kbd>۸۱۹۲ توکن</kbd>

</details>

<details dir="rtl">
<summary>🟠 <strong>مک با تراشهٔ اپل یا ورک‌استیشن</strong> &nbsp; <img height="18" alt="حافظهٔ یکپارچه در مک" src="https://img.shields.io/badge/Apple-Silicon-A84314?style=flat-square&amp;labelColor=1E293B"></summary>

روی مک، ظرفیت کل حافظهٔ یکپارچه را وارد کن. روی ورک‌استیشن، رم و حافظهٔ اختصاصی کارت را جداگانه وارد کن تا مدل‌های سنگین‌تر هم بر اساس حافظهٔ واقعی بررسی شوند.

<a href="https://cynetx.github.io/CYNET-UNCAGED/">باز کردن انتخاب‌گر ←</a>

</details>

### دانلود مدل‌ها

<!-- catalog:start -->
<details dir="rtl">
<summary><strong>فهرست کامل مدل‌ها و لینک دانلود</strong></summary>

<p>آخرین بررسی فایل‌ها <span dir="ltr">2026-12-18</span></p>
<table dir="rtl">
<thead><tr><th align="right">مدل</th><th align="right">حجم فایل</th><th align="right">سیستم پیشنهادی</th><th align="right">دانلود</th></tr></thead>
<tbody>
<tr>
<td align="right"><a href="https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF"><strong dir="ltr">Qwen3.5 0.8B</strong></a><br><sub dir="ltr">Peymandc · Heretic</sub></td>
<td align="right"><span dir="ltr">0.53 GB</span><br><sub dir="ltr">0.50 GiB</sub></td>
<td align="right">۴ تا ۸ گیگ RAM</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF/resolve/1c5d1116ddbaef84e997dfb00e63732289d302ad/Qwen3.5-0.8B-Heretic.Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF/blob/1c5d1116ddbaef84e997dfb00e63732289d302ad/Qwen3.5-0.8B-Heretic.Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Qwen3.5 2B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">1.27 GB</span><br><sub dir="ltr">1.18 GiB</sub></td>
<td align="right">۴ تا ۸ گیگ RAM</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive/resolve/2bcf35c1ebf62c837c12c1aa90b578ff4717e831/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive/blob/2bcf35c1ebf62c837c12c1aa90b578ff4717e831/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF"><strong dir="ltr">Llama 3.2 3B</strong></a><br><sub dir="ltr">Second State · Uncensored</sub></td>
<td align="right"><span dir="ltr">2.24 GB</span><br><sub dir="ltr">2.09 GiB</sub></td>
<td align="right">۸ گیگ RAM یا GPU چهارگیگ</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF/resolve/45d9a3ff10d1304bed71fbdca100e34e03b11b78/Llama-3.2-3B-Instruct-Uncensored-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF/blob/45d9a3ff10d1304bed71fbdca100e34e03b11b78/Llama-3.2-3B-Instruct-Uncensored-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Qwen3.5 4B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">2.71 GB</span><br><sub dir="ltr">2.52 GiB</sub></td>
<td align="right">۸ تا ۱۶ گیگ RAM، CPU یا GPU چهارگیگ</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/resolve/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/blob/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Gemma 4 E4B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">5.34 GB</span><br><sub dir="ltr">4.97 GiB</sub></td>
<td align="right">۱۶ گیگ RAM، GPU هشت‌گیگ</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive/resolve/45b6a334b4bcd1d7f37179df58b3b1d66a184e5d/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive/blob/45b6a334b4bcd1d7f37179df58b3b1d66a184e5d/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Qwen3.5 9B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">5.63 GB</span><br><sub dir="ltr">5.24 GiB</sub></td>
<td align="right">۱۶ گیگ RAM، GPU شش تا هشت گیگ یا CPU</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/resolve/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/blob/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced"><strong dir="ltr">Gemma 4 12B</strong></a><br><sub dir="ltr">HauhauCS · Balanced</sub></td>
<td align="right"><span dir="ltr">7.38 GB</span><br><sub dir="ltr">6.87 GiB</sub></td>
<td align="right">۱۶ گیگ RAM، GPU ده تا دوازده‌گیگ</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced/resolve/ae8045ac2bd216293ca49a3065da2c942dde4b68/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced/blob/ae8045ac2bd216293ca49a3065da2c942dde4b68/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF"><strong dir="ltr">Mistral Small 3.2 24B</strong></a><br><sub dir="ltr">Huihui / mradermacher</sub></td>
<td align="right"><span dir="ltr">14.33 GB</span><br><sub dir="ltr">13.35 GiB</sub></td>
<td align="right">۳۲ گیگ RAM، ترجیحاً GPU بیست گیگ یا بیشتر</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF/resolve/4737318711c389a453d274fea0ee9b2bd009b573/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed.Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF/blob/4737318711c389a453d274fea0ee9b2bd009b573/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed.Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF"><strong dir="ltr">Qwen3.8 27B</strong></a><br><sub dir="ltr">ressl · Uncensored</sub></td>
<td align="right"><span dir="ltr">16.81 GB</span><br><sub dir="ltr">15.66 GiB</sub></td>
<td align="right">۳۲ گیگ RAM، ترجیحاً GPU بیست‌وچهار گیگ</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/resolve/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/blob/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Qwen3.6 35B-A3B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">21.17 GB</span><br><sub dir="ltr">19.71 GiB</sub></td>
<td align="right">۳۲ تا ۴۸ گیگ RAM، GPU بیست‌وچهارگیگ یا بالاتر</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive/resolve/f12a584fecbeb5f20001130d8ecd66c9327ae685/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive/blob/f12a584fecbeb5f20001130d8ecd66c9327ae685/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
<tr>
<td align="right"><a href="https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive"><strong dir="ltr">Qwen3.5 122B-A10B</strong></a><br><sub dir="ltr">HauhauCS · Aggressive</sub></td>
<td align="right"><span dir="ltr">74.21 GB</span><br><sub dir="ltr">69.11 GiB</sub></td>
<td align="right">۹۶ تا ۱۲۸ گیگ حافظه، یا RAM و VRAM کافی برای اجرای ترکیبی</td>
<td align="right"><a dir="ltr" href="https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive/resolve/f4cb0b62dd608c596f0edacd200363676a826abc/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true">Q4_K_M</a><br><sub><a href="https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive/blob/f4cb0b62dd608c596f0edacd200363676a826abc/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf">جزئیات فایل</a></sub></td>
</tr>
</tbody>
</table>

</details>
<!-- catalog:end -->

<p align="center"><img src="assets/divider.svg" width="100%" height="8" alt=""></p>

### مدل رو گرفتی؟

<p align="center">
<table dir="rtl" width="100%">
<tr>
<td align="center" width="33%">🖥️ <a href="docs/run.md#lm-studio"><b dir="ltr">LM Studio</b></a><br><sub>وارد کردن فایل مدل و تنظیمات آماده</sub></td>
<td align="center" width="33%">🦙 <a href="docs/run.md#ollama"><b dir="ltr">Ollama</b></a><br><sub>اجرا با مدل</sub></td>
<td align="center" width="33%">⚙️ <a href="docs/run.md#llamacpp"><b dir="ltr">llama.cpp</b></a><br><sub>اجرا با خط فرمان</sub></td>
</tr>
</table>
</p>

<p align="center">🌐 <a href="docs/index.html">انتخاب‌گر آفلاین</a> را با <span dir="ltr">Download raw file</span> ذخیره کن و در مرورگر باز کن.</p>

<p align="center"><img src="assets/divider.svg" width="100%" height="8" alt=""></p>

<p align="center"><strong>ما را در شبکه‌های اجتماعی دنبال کن</strong></p>

<p align="center">
  <a href="https://cynetx.ir"><img alt="وب‌سایت ساینت" height="22" src="https://img.shields.io/badge/%F0%9F%8C%90%20%D9%88%D8%A8%E2%80%8C%D8%B3%D8%A7%DB%8C%D8%AA-cynetx.ir-7C3AED?style=flat-square&amp;labelColor=1E293B&amp;logo=googlechrome&amp;logoColor=white"></a>
  <a href="https://www.youtube.com/@cynetxir"><img alt="کانال یوتیوب ساینت" height="22" src="https://img.shields.io/badge/YouTube-%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D8%B3%D8%A7%DB%8C%D9%86%D8%AA-CC0000?style=flat-square&amp;labelColor=1E293B&amp;logo=youtube&amp;logoColor=white"></a>
  <a href="https://t.me/cynetx"><img alt="کانال تلگرام ساینت" height="22" src="https://img.shields.io/badge/Telegram-t.me%2Fcynetx-26A5E4?style=flat-square&amp;labelColor=1E293B&amp;logo=telegram&amp;logoColor=white"></a>
  <a href="https://t.me/ognorah"><img alt="پشتیبانی تلگرام" height="22" src="https://img.shields.io/badge/%D9%BE%D8%B4%D8%AA%DB%8C%D8%A8%D8%A7%D9%86%DB%8C-t.me%2Fognorah-0E7A9E?style=flat-square&amp;labelColor=1E293B&amp;logo=telegram&amp;logoColor=white"></a>
  <a href="https://forum.cynetx.ir"><img alt="انجمن ساینت" height="22" src="https://img.shields.io/badge/%F0%9F%92%AC%20%D8%A7%D9%86%D8%AC%D9%85%D9%86-forum.cynetx.ir-1D4ED8?style=flat-square&amp;labelColor=1E293B"></a>
  <a href="https://github.com/Cynetx"><img alt="گیت‌هاب ساینت" height="22" src="https://img.shields.io/badge/GitHub-%40Cynetx-24292F?style=flat-square&amp;labelColor=1E293B&amp;logo=github&amp;logoColor=white"></a>
</p>

<p align="center"><img src="assets/divider.svg" width="100%" height="8" alt=""></p>

<p align="center"><img src="assets/icon.png" height="88" alt="CYNET-UNCAGED"></p>

<p align="center">
  <sub><a href="catalog.json">کاتالوگ و هش فایل‌ها</a> · <a href="docs/verification.md">منابع و روش آزمون</a> · <a href="https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml">بررسی خودکار داده‌ها</a></sub><br>
  <sub>مجوز <a href="LICENSE"><span dir="ltr">MIT</span></a> — مسئولیت استفاده از مدل‌ها در چارچوب قوانین محلی با کاربر است.</sub>
</p>

</div>
