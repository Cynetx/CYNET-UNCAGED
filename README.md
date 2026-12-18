# CYNET-UNCAGED

راهنمای فارسی انتخاب و اجرای محلی مدل‌های جامعه‌محور با برچسب **Uncensored**. مدل را بر اساس حافظهٔ سیستم انتخاب کنید، فایل دقیق GGUF را بگیرید و با پروفایل متنی مناسب شروع کنید.

## انتخاب‌گر تعاملی

**[باز کردن انتخاب‌گر مدل و تنظیمات LM Studio](https://cynetx.github.io/CYNET-UNCAGED/)** · [فایل HTML آفلاین](docs/index.html)

سیستم‌عامل، نوع پردازش، RAM، VRAM اختصاصی (در صورت وجود)، Context و فضای دیسک اختیاری را وارد کنید. نتیجه برای هر مدل شامل حالت اجرا، تنظیمات بارگذاری و نمونه‌گیری، دکمهٔ کپی و دانلود فایل دقیق است. برای استفادهٔ آفلاین، از نمای فایل در GitHub دکمهٔ **Download raw file** را بزنید و فایل HTML را در مرورگر باز کنید. مشخصات واردشده در مرورگر پردازش می‌شوند.

## انتخاب سریع

<!-- catalog:start -->
آخرین بررسی متادیتای فایل‌ها در Hugging Face **2026-12-18**.

| رده | مدل و ناشر | حجم فایل Q4_K_M | سخت‌افزار پیشنهادی | فایل دقیق |
| :--- | :--- | ---: | :--- | :--- |
| خیلی سبک | [Qwen3.5 0.8B · Peymandc · Heretic](https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF) | 0.53 GB / 0.50 GiB | ۴ تا ۸ گیگ RAM | [فایل](https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF/blob/1c5d1116ddbaef84e997dfb00e63732289d302ad/Qwen3.5-0.8B-Heretic.Q4_K_M.gguf) · [دانلود](https://huggingface.co/Peymandc/Qwen3.5-0.8B-Heretic-Uncensored-GGUF/resolve/1c5d1116ddbaef84e997dfb00e63732289d302ad/Qwen3.5-0.8B-Heretic.Q4_K_M.gguf?download=true) |
| خیلی سبک | [Qwen3.5 2B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive) | 1.27 GB / 1.18 GiB | ۴ تا ۸ گیگ RAM | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive/blob/2bcf35c1ebf62c837c12c1aa90b578ff4717e831/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive/resolve/2bcf35c1ebf62c837c12c1aa90b578ff4717e831/Qwen3.5-2B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| اقتصادی | [Llama 3.2 3B · Second State · Uncensored](https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF) | 2.24 GB / 2.09 GiB | ۸ گیگ RAM یا GPU چهارگیگ | [فایل](https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF/blob/45d9a3ff10d1304bed71fbdca100e34e03b11b78/Llama-3.2-3B-Instruct-Uncensored-Q4_K_M.gguf) · [دانلود](https://huggingface.co/second-state/Llama-3.2-3B-Instruct-Uncensored-GGUF/resolve/45d9a3ff10d1304bed71fbdca100e34e03b11b78/Llama-3.2-3B-Instruct-Uncensored-Q4_K_M.gguf?download=true) |
| اقتصادی | [Qwen3.5 4B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive) | 2.71 GB / 2.52 GiB | ۸ تا ۱۶ گیگ RAM، CPU یا GPU چهارگیگ | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/blob/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/resolve/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| متوسط | [Gemma 4 E4B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive) | 5.34 GB / 4.97 GiB | ۱۶ گیگ RAM، GPU هشت‌گیگ | [فایل](https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive/blob/45b6a334b4bcd1d7f37179df58b3b1d66a184e5d/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive/resolve/45b6a334b4bcd1d7f37179df58b3b1d66a184e5d/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| متوسط | [Qwen3.5 9B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive) | 5.63 GB / 5.24 GiB | ۱۶ گیگ RAM، GPU شش تا هشت گیگ یا CPU | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/blob/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/resolve/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| متوسط | [Gemma 4 12B · HauhauCS · Balanced](https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced) | 7.38 GB / 6.87 GiB | ۱۶ گیگ RAM، GPU ده تا دوازده‌گیگ | [فایل](https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced/blob/ae8045ac2bd216293ca49a3065da2c942dde4b68/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced/resolve/ae8045ac2bd216293ca49a3065da2c942dde4b68/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced-Q4_K_M.gguf?download=true) |
| حرفه‌ای | [Mistral Small 3.2 24B · Huihui / mradermacher](https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF) | 14.33 GB / 13.35 GiB | ۳۲ گیگ RAM، ترجیحاً GPU بیست گیگ یا بیشتر | [فایل](https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF/blob/4737318711c389a453d274fea0ee9b2bd009b573/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed.Q4_K_M.gguf) · [دانلود](https://huggingface.co/mradermacher/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed-GGUF/resolve/4737318711c389a453d274fea0ee9b2bd009b573/Huihui-Mistral-Small-3.2-24B-Instruct-2506-abliterated-llamacppfixed.Q4_K_M.gguf?download=true) |
| حرفه‌ای | [Qwen3.8 27B · ressl · Uncensored](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF) | 16.81 GB / 15.66 GiB | ۳۲ گیگ RAM، ترجیحاً GPU بیست‌وچهار گیگ | [فایل](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/blob/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf) · [دانلود](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/resolve/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf?download=true) |
| حرفه‌ای | [Qwen3.6 35B-A3B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive) | 21.17 GB / 19.71 GiB | ۳۲ تا ۴۸ گیگ RAM، GPU بیست‌وچهارگیگ یا بالاتر | [فایل](https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive/blob/f12a584fecbeb5f20001130d8ecd66c9327ae685/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive/resolve/f12a584fecbeb5f20001130d8ecd66c9327ae685/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| ورک‌استیشن | [Qwen3.5 122B-A10B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive) | 74.21 GB / 69.11 GiB | ۹۶ تا ۱۲۸ گیگ حافظه، یا RAM و VRAM کافی برای اجرای ترکیبی | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive/blob/f4cb0b62dd608c596f0edacd200363676a826abc/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive/resolve/f4cb0b62dd608c596f0edacd200363676a826abc/Qwen3.5-122B-A10B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
<!-- catalog:end -->

اعداد ستون حجم برای فایل متن در Hugging Face هستند. `GB` ده‌دهی و `GiB` دودویی است. سیستم‌عامل، وزن‌ها، KV Cache و بافرهای runtime با هم حافظه مصرف می‌کنند. ظرفیت جدول نقطهٔ شروع است و سرعت و میزان offload به درایور، پردازنده و حافظهٔ آزاد بستگی دارد.

### چند نقطهٔ شروع بر اساس سخت‌افزار

| دستگاه | مدل‌های شروع |
| :--- | :--- |
| ۴ گیگ RAM، فقط CPU | **Qwen 0.8B یا 2B** برای شرایط کم‌حافظه. اجرای LM Studio در این رده به حافظهٔ آزاد و سیستم‌عامل بستگی دارد. |
| ۸ گیگ RAM، فقط CPU یا گرافیک مجتمع | **Qwen 2B یا 4B** و **Llama 3B** را با Context اولیهٔ ۲۰۴۸ بررسی کنید. |
| ۱۶ گیگ RAM، GPU با ۴ یا ۶ گیگ VRAM | **Qwen 4B** یا **Llama 3B**. برای **Gemma E4B یا Qwen 9B** در صورت نیاز از Offload جزئی استفاده کنید. |
| ۱۶ گیگ RAM، GPU با ۸ تا ۱۲ گیگ VRAM | **Qwen 9B** یا **Gemma E4B**، یا **Gemma 12B** با فضای کافی و برآورد بارگذاری. |
| ۳۲ گیگ RAM، GPU با ۱۶ تا ۲۴ گیگ VRAM | **Gemma 12B** و **Mistral 24B** یا **Qwen 27B**. در سمت پایین این بازه، مدل‌های حجیم ممکن است به Offload جزئی نیاز داشته باشند. |
| ۴۸ تا ۶۴ گیگ RAM یا GPU با ۳۲ تا ۴۸ گیگ VRAM | **Qwen 27B** و **Qwen3.6 35B-A3B**. برای GPUهای کوچک‌تر، پیشنهاد ترکیبی را در ابزار بررسی کنید. |
| Apple Silicon | برای ۸ گیگ از **2B یا 4B** شروع کنید. در ۱۶ تا ۲۴ گیگ **E4B، 9B** یا **12B** و در ۳۲ گیگ به بالا **24B، 27B** یا **35B** را با انتخاب‌گر بررسی کنید. |
| ورک‌استیشن با ۹۶ تا ۱۲۸ گیگ حافظه | **Qwen3.5 122B-A10B** را با درنظرگرفتن حدود ۶۹٫۱ GiB وزن مدل و حافظهٔ اضافی اجرا بررسی کنید. پیش از دانلود، برآورد حافظه و فضای دیسک را ببینید. |

در ویندوز مقدار **Dedicated GPU Memory** را در Task Manager ← Performance ← GPU بخوانید. برای LM Studio روی x64 ویندوز، AVX2 الزامی است و ۱۶ GB RAM و ۴ GB VRAM توصیه شده‌اند. پشتیبانی مک برای Apple Silicon با macOS 14 یا جدیدتر است. [پیش‌نیازهای رسمی LM Studio](https://lmstudio.ai/docs/app/system-requirements)

## برنامه و تنظیمات

| برنامه | وقتی مناسب است که… | شروع |
| :--- | :--- | :--- |
| **LM Studio** | نصب گرافیکی، تنظیم دستی Offload یا برآورد حافظه می‌خواهید | [دانلود و وارد کردن GGUF، نصب و تنظیمات](docs/run.md#lm-studio) |
| **Ollama** | خط فرمان یا API محلی می‌خواهید | [فرمان هر سه مدل و تنظیمات چت](docs/run.md#ollama) |
| **llama.cpp** | به CPU، Vulkan یا کنترل دقیق لایه‌ها و Batch نیاز دارید | [فرمان‌های اجرا و تنظیمات](docs/run.md#llamacpp) |

## اعتبار داده‌ها

- صفحهٔ ناشر و متادیتای Hugging Face، مرجع فایل و اندازه‌اند. لینک هر فایل به یک revision مشخص متصل است. [کاتالوگ شامل بایت دقیق و SHA-256](catalog.json)
- امتیازهای امتناع، گزارش ناشران روی مجموعه‌های متفاوت‌اند و برای پیش‌بینی کیفیت فارسی یا مقایسهٔ مستقیم مدل‌ها کافی نیستند. [منشأ مدل‌ها و روش آزمون فارسی](docs/verification.md)
- سازگاری و سرعت به ترکیب مدل، runtime و سخت‌افزار بستگی دارد. [نتایج ثبت‌شده و روش بازتولید](docs/verification.md#test)

برای تطبیق مجدد کاتالوگ با فایل‌های فعلی ناشران و کنترل جدول بالا، دستور `python3 scripts/check_catalog.py` را اجرا کنید.
