<div align="center" dir="rtl">

<h1 dir="ltr">CYNET-UNCAGED</h1>
<h3>مدل محلی برای سخت‌افزار تو</h3>
<p><kbd dir="ltr">GGUF</kbd> &nbsp; <kbd dir="ltr">LM Studio</kbd> &nbsp; <kbd>انتخاب بر اساس حافظه</kbd></p>

</div>

> [!TIP]
> <p dir="rtl" align="right"><strong><a href="https://cynetx.github.io/CYNET-UNCAGED/">⚡ باز کردن انتخاب‌گر مدل</a></strong><br>مشخصات دستگاهت را وارد کن و فایل سازگار و تنظیمات قابل کپی <span dir="ltr">LM Studio</span> را بگیر.</p>

<div dir="rtl" align="right">

<table dir="rtl">
<tbody>
<tr>
<td width="50%" align="right" valign="top"><strong>🔵 انتخاب سریع</strong><br>مدل مناسب کامپیوتر، لپ‌تاپ یا مک را ببین.<br><a href="#انتخاب-سریع">رفتن به مدل‌ها ←</a></td>
<td width="50%" align="right" valign="top"><strong>🟣 راهنمای اجرا</strong><br>دانلود فایل، بارگذاری و تنظیم حافظه.<br><a href="docs/run.md">باز کردن راهنما ←</a></td>
</tr>
<tr>
<td align="right" valign="top"><strong>🟢 نسخهٔ آفلاین</strong><br>از دکمهٔ <span dir="ltr">Download raw file</span> استفاده کن.<br><a href="docs/index.html">دریافت فایل انتخاب‌گر ←</a></td>
<td align="right" valign="top"><strong>🟠 منابع و آزمون</strong><br>هش فایل‌ها، منشأ مدل‌ها و روش برآورد حافظه.<br><a href="docs/verification.md">دیدن منابع و روش آزمون ←</a></td>
</tr>
</tbody>
</table>

## انتخاب سریع

<table dir="rtl">
  <thead>
    <tr>
      <th align="right">ردهٔ سخت‌افزار</th>
      <th align="right">مدل‌های شروع</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="right">🟢 <strong>اقتصادی</strong><br>۴ تا ۸ گیگ رم</td>
      <td align="right"><span dir="ltr">Qwen3.5 0.8B / 2B / 4B</span>، بسته به حافظهٔ آزاد</td>
    </tr>
    <tr>
      <td align="right">🔵 <strong>متعادل</strong><br>۱۶ گیگ رم و ۶ تا ۱۲ گیگ حافظهٔ گرافیکی</td>
      <td align="right"><span dir="ltr">Gemma 4 E4B</span>، <span dir="ltr">Qwen3.5 9B</span> یا <span dir="ltr">Gemma 4 12B</span></td>
    </tr>
    <tr>
      <td align="right">🟣 <strong>حرفه‌ای</strong><br>۳۲ گیگ رم و ۱۶ تا ۲۴ گیگ حافظهٔ گرافیکی</td>
      <td align="right"><span dir="ltr">Mistral Small 24B</span> یا <span dir="ltr">Qwen3.8 27B</span>؛ با حافظهٔ گرافیکی کمتر، اجرای ترکیبی را بررسی کن</td>
    </tr>
    <tr>
      <td align="right">🟠 <strong>مک و ورک‌استیشن</strong></td>
      <td align="right">ظرفیت حافظهٔ یکپارچه یا رم و حافظهٔ گرافیکی اختصاصی را در انتخاب‌گر وارد کن.</td>
    </tr>
  </tbody>
</table>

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

## منابع پروژه

[کاتالوگ و هش فایل‌ها](catalog.json) · [راهنمای LM Studio](docs/run.md#lm-studio) · [راهنمای Ollama](docs/run.md#ollama) · [فرمان‌های llama.cpp](docs/run.md#llamacpp) · [بررسی خودکار کاتالوگ](https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml)

</div>

> [!NOTE]
> <p dir="rtl" align="right">حجم فایل از فرادادهٔ <span dir="ltr">Hugging Face</span> می‌آید. مصرف حافظه هنگام اجرا به طول زمینه، درایور و حافظهٔ آزاد دستگاه بستگی دارد.</p>
