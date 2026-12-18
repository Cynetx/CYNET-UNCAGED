<div dir="rtl" align="right">

<h2 dir="ltr" align="right">CYNET-UNCAGED</h2>

<p><strong>روی همین سیستم اجراش کن.</strong><br>مدل محلی <span dir="ltr">GGUF</span> را پیدا کن و تنظیمات آمادهٔ <span dir="ltr">LM Studio</span> را بگیر.</p>

<p dir="rtl">
  <a href="https://cynetx.github.io/CYNET-UNCAGED/"><img alt="انتخاب مدل" height="24" src="https://img.shields.io/badge/%D8%A7%D9%86%D8%AA%D8%AE%D8%A7%D8%A8%20%D9%85%D8%AF%D9%84-6D28D9?style=for-the-badge&amp;logo=githubpages&amp;logoColor=white"></a>
  <a href="#دانلود-مدل‌ها"><img alt="دانلود مدل‌ها" height="24" src="https://img.shields.io/badge/%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF%20%D9%85%D8%AF%D9%84%E2%80%8C%D9%87%D8%A7-075985?style=for-the-badge&amp;logo=huggingface&amp;logoColor=white"></a>
  <a href="docs/run.md#lm-studio"><img alt="راهنمای نصب" height="24" src="https://img.shields.io/badge/%D8%B1%D8%A7%D9%87%D9%86%D9%85%D8%A7%DB%8C%20%D9%86%D8%B5%D8%A8-047857?style=for-the-badge&amp;logo=readthedocs&amp;logoColor=white"></a>
  <a href="docs/index.html"><img alt="نسخه آفلاین" height="24" src="https://img.shields.io/badge/%D9%86%D8%B3%D8%AE%D9%87%20%D8%A2%D9%81%D9%84%D8%A7%DB%8C%D9%86-A84314?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a>
</p>

<p dir="rtl">
  <a href="https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml"><img alt="وضعیت بررسی کاتالوگ" height="20" src="https://img.shields.io/github/actions/workflow/status/Cynetx/CYNET-UNCAGED/catalog.yml?branch=main&amp;label=catalog&amp;style=flat-square&amp;labelColor=1E293B"></a>
  <a href="#دانلود-مدل‌ها"><img alt="فرمت GGUF، کوانت Q4_K_M" height="20" src="https://img.shields.io/badge/GGUF-Q4__K__M-1D4ED8?style=flat-square&amp;labelColor=1E293B"></a>
  <a href="LICENSE"><img alt="مجوز MIT" height="20" src="https://img.shields.io/badge/License-MIT-C2410C?style=flat-square&amp;labelColor=1E293B"></a>
</p>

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

### مدل رو گرفتی؟

[وارد کردن فایل در LM Studio](docs/run.md#lm-studio) · [اجرا با Ollama](docs/run.md#ollama) · [اجرا با llama.cpp](docs/run.md#llamacpp)

[انتخاب‌گر آفلاین](docs/index.html) را با <span dir="ltr">Download raw file</span> ذخیره کن و در مرورگر باز کن.

<sub><a href="catalog.json">کاتالوگ و هش فایل‌ها</a> · <a href="docs/verification.md">منابع و روش آزمون</a> · <a href="https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml">بررسی خودکار داده‌ها</a></sub>

</div>
