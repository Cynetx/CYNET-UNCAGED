# CYNET-UNCAGED

راهنمای فارسی انتخاب و اجرای محلی مدل‌های جامعه‌محور با برچسب **Uncensored**. مدل را بر اساس حافظهٔ سیستم انتخاب کنید، فایل دقیق GGUF را بگیرید و با پروفایل متنی مناسب شروع کنید.

## انتخاب سریع

<!-- catalog:start -->
آخرین بررسی متادیتای فایل‌ها در Hugging Face **2026-12-18**.

| رده | مدل و ناشر | حجم فایل Q4_K_M | سخت‌افزار پیشنهادی | فایل دقیق |
| :--- | :--- | ---: | :--- | :--- |
| اقتصادی | [Qwen3.5 4B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive) | 2.71 GB / 2.52 GiB | ۸ تا ۱۶ گیگ RAM، CPU یا GPU چهارگیگ | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/blob/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive/resolve/c09cdbcdb1fefad6d335809d445621b5f5ba0c6e/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| متوسط · انتخاب اصلی | [Qwen3.5 9B · HauhauCS · Aggressive](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive) | 5.63 GB / 5.24 GiB | ۱۶ گیگ RAM، GPU شش تا هشت گیگ یا CPU | [فایل](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/blob/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf) · [دانلود](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/resolve/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf?download=true) |
| حرفه‌ای | [Qwen3.8 27B · ressl · Uncensored](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF) | 16.81 GB / 15.66 GiB | ۳۲ گیگ RAM، ترجیحاً GPU بیست‌وچهار گیگ | [فایل](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/blob/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf) · [دانلود](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF/resolve/50866b356d89d7e6de7120328d91cfda8df9d770/Qwen3.8-27B-uncensored-Q4_K_M.gguf?download=true) |
<!-- catalog:end -->

اعداد ستون حجم برای فایل متن در Hugging Face هستند. `GB` ده‌دهی و `GiB` دودویی است. سیستم‌عامل، وزن‌ها، KV Cache و بافرهای runtime با هم حافظه مصرف می‌کنند. ظرفیت جدول نقطهٔ شروع است و سرعت و میزان offload به درایور، پردازنده و حافظهٔ آزاد بستگی دارد.

### اگر سخت‌افزار شما بین دو رده است

- **۸ گیگ RAM یا ۴ گیگ VRAM** — از **4B** شروع کنید. برای ۸ گیگ RAM یا پردازندهٔ گرافیکی مجتمع با حافظهٔ مشترک، ابتدا Context را روی **۲۰۴۸** بگذارید.
- **۱۶ گیگ RAM بدون GPU مجزا** — **4B** اولویت سرعت است. **9B** را در حالت CPU با Context **۲۰۴۸ تا ۴۰۹۶** امتحان کنید.
- **۱۶ گیگ RAM و GPU شش تا هشت گیگ** — **9B** انتخاب پیشنهادی است. روی ۶ گیگ از **Offload خودکار/جزئی** و Context **۴۰۹۶** شروع کنید. روی ۸ گیگ، اگر پس از اجرا فضای کافی باقی ماند، **۸۱۹۲** را امتحان کنید.
- **۳۲ گیگ RAM و GPU دوازده یا شانزده گیگ** — **9B** مسیر سریع‌تر است. برای **27B** با همین کوانت، Offload جزئی و Context **۴۰۹۶** را امتحان کنید.
- **۳۲ گیگ RAM و GPU بیست‌وچهار گیگ** — از **27B** با Context **۸۱۹۲** و Offload خودکار شروع کنید.
- **Apple Silicon** — حافظهٔ گزارش‌شده بین CPU و GPU مشترک است. با **۸ / ۱۶ / ۳۲ گیگ** به‌ترتیب **4B / 9B / 27B** را با Context اولیهٔ **۲۰۴۸ / ۴۰۹۶ / ۸۱۹۲** بررسی کنید.

در ویندوز مقدار **Dedicated GPU Memory** را در Task Manager ← Performance ← GPU بخوانید. برای LM Studio روی x64 ویندوز، AVX2 الزامی است و ۱۶ GB RAM و ۴ GB VRAM توصیه شده‌اند. پشتیبانی مک برای Apple Silicon با macOS 14 یا جدیدتر است. [پیش‌نیازهای رسمی LM Studio](https://lmstudio.ai/docs/app/system-requirements)

## برنامه و تنظیمات

| برنامه | وقتی مناسب است که… | شروع |
| :--- | :--- | :--- |
| **LM Studio** | نصب گرافیکی، تنظیم دستی Offload یا برآورد حافظه می‌خواهید | [دانلود و وارد کردن GGUF، نصب و تنظیمات](docs/run.md#lm-studio) |
| **Ollama** | خط فرمان یا API محلی می‌خواهید | [فرمان هر سه مدل و تنظیمات چت](docs/run.md#ollama) |
| **llama.cpp** | به CPU، Vulkan یا کنترل دقیق لایه‌ها و Batch نیاز دارید | [فرمان‌های اجرا و تنظیمات](docs/run.md#llamacpp) |

برای **RX 580 هشت‌گیگ** ابتدا 9B را در LM Studio یا llama.cpp با backend سازگار Vulkan، Context ۴۰۹۶ و Offload خودکار امتحان کنید. دسترسی واقعی به GPU را در لاگ بارگذاری بررسی کنید. [پروفایل RX 580 و رفع خطا](docs/run.md#rx-580)

## اعتبار داده‌ها

- صفحهٔ ناشر و متادیتای Hugging Face، مرجع فایل و اندازه‌اند. لینک هر فایل به یک revision مشخص متصل است. [کاتالوگ شامل بایت دقیق و SHA-256](catalog.json)
- امتیازهای امتناع، گزارش ناشران روی مجموعه‌های متفاوت‌اند و برای پیش‌بینی کیفیت فارسی یا مقایسهٔ مستقیم مدل‌ها کافی نیستند. [منشأ مدل‌ها و روش آزمون فارسی](docs/verification.md)
- سازگاری و سرعت به ترکیب مدل، runtime و سخت‌افزار بستگی دارد. [نتایج ثبت‌شده و روش بازتولید](docs/verification.md#test)

برای تطبیق مجدد کاتالوگ با فایل‌های فعلی ناشران و کنترل جدول بالا، دستور `python3 scripts/check_catalog.py` را اجرا کنید.
