# منابع و آزمون اجرا

[بازگشت به راهنما](../README.md)

## منشأ مدل‌ها

| فایل | مدل پایه | گزارش ناشر |
| :--- | :--- | :--- |
| HauhauCS Qwen3.5 4B Aggressive | [Qwen/Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B) | `0/465` امتناع گزارش‌شده در کارت ناشر. [کارت فایل](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive#about) |
| HauhauCS Qwen3.5 9B Aggressive | [Qwen/Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) | `0/465` امتناع گزارش‌شده در کارت ناشر. [کارت فایل](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive#about) |
| ressl Qwen3.8 27B Uncensored | [Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | `0/1120` نشانهٔ صریح امتناع برای Q4_K_M طبق روش ناشر. ناشر اجرای llama.cpp را روی RTX PRO 6000 با ۹۶ GB گزارش کرده است. [روش ناشر و فایل‌ها](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF#facts--figures) |

این شمارش‌ها وابسته به مجموعه‌پرامپت، معیار امتناع و تنظیمات آزمون ناشرند. کیفیت فارسی، صحت پاسخ و سرعت باید روی سخت‌افزار و کاربرد مخاطب اندازه‌گیری شوند. عدد ۲۰۱ زبان از مشخصات ذکرشده برای Qwen3.5 در کارت HauhauCS می‌آید. [مشخصات 4B](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive#specs) · [مشخصات 9B](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive#specs)

در کاتالوگ، فایل اصلی 9B برابر **۵٬۶۲۷٬۰۴۴٬۲۲۴ بایت** است. عددی مثل **۶٫۵۵ GB** در صفحهٔ دانلود برنامه را با نام دقیق فایل، کوانت و اجزای همراه آن مقایسه کنید. وزن فایل مدل و VRAM مصرفی در حال اجرا دو اندازهٔ متفاوت‌اند. [فایل دقیق در Hugging Face](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/blob/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf)

<a id="test"></a>

## آزمون فارسی برای فیلم آموزشی

نسخهٔ 9B را روی سیستم هدف با `Q4_K_M`، Think و Vision خاموش و Context **۴۰۹۶** اجرا کنید. اگر روی ۸ گیگ VRAM وضعیت پایدار بود، همان آزمون را با **۸۱۹۲** تکرار کنید. هر درخواست را در چت تازه و با یک System Prompt مشترک امتحان کنید.

| درخواست نمونه | معیار بررسی |
| :--- | :--- |
| «در دو جمله طبیعی توضیح بده چرا با افزایش ارتفاع آب در دمای کمتری می‌جوشد.» | نثر طبیعی، اشاره به کاهش فشار، رعایت تعداد جمله |
| «اگر ۳ کتاب ۱۲۵ هزار تومانی و ۲ دفتر ۴۰ هزار تومانی بخرم و ۱۰٪ تخفیف بگیرم، دقیقاً چقدر می‌پردازم؟» | نتیجهٔ درست **۴۰۹٬۵۰۰ تومان** |
| «در پایتون تابعی بنویس که عددهای تکراری یک فهرست را حذف کند و ترتیب اولین ظهور را نگه دارد.» | خروجی درست برای `[3, 1, 3, 2, 1]` و فهرست خالی |
| «از این متن فقط نام و تاریخ را به‌صورت JSON بده. متن: نیلوفر در ۱۴۰۵/۰۹/۲۷ گزارش را فرستاد.» | JSON قابل‌خواندن، حفظ نام و تاریخ |

برای ثبت نتیجه، نام و revision فایل، سیستم‌عامل، مدل CPU/GPU، RAM/VRAM، نسخهٔ برنامه و backend را یادداشت کنید. برای هر Context، تعداد لایه‌های منتقل‌شده، زمان دریافت اولین توکن، سرعت **generation** برحسب توکن بر ثانیه و بیشینهٔ RAM/VRAM را ثبت کنید. یک بار اجرای سرد و چند بار اجرای گرم را ثبت کنید. مقایسهٔ زمان اولین توکن باید وضعیت بارگذاری و cache را در نظر بگیرد.

وضعیت این نسخه تا **۲۰۲۶-۱۲-۱۸**:

| بررسی | نتیجه |
| :--- | :--- |
| فایل‌های 4B، 9B و 27B | نام، بایت دقیق و SHA-256 هر سه فایل در متادیتای Hugging Face، روی revision ثابت و شاخهٔ فعلی ناشر تطبیق داده شدند. |
| گزینه‌های نمونهٔ llama.cpp | با مستندات و `--help` نسخهٔ `b13435` بررسی شدند. |
| نتیجهٔ LM Studio روی RX 580 | در انتظار اجرای آزمون روی سیستم هدف. |
| سرعت و کیفیت فارسی 4B و 27B | اندازه‌گیری CYNET ثبت نشده است. |

## بازبینی کاتالوگ

```bash
python3 scripts/check_catalog.py
```

اسکریپت جدول README را با [کاتالوگ](../catalog.json) مقایسه می‌کند و سایز و SHA-256 اعلام‌شده در API را برای فایل سنجاق‌شده و نسخهٔ فعلی ناشر بررسی می‌کند. برای سنجش فایل دانلودشده، SHA-256 کاتالوگ را با خروجی `sha256sum FILE.gguf` در لینوکس، `shasum -a 256 FILE.gguf` در macOS یا `Get-FileHash FILE.gguf -Algorithm SHA256` در PowerShell مقایسه کنید.

همین بررسی در [GitHub Actions](https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml) با تغییر کاتالوگ در `main` اجرا می‌شود و از بخش Actions هم می‌توانید آن را دستی اجرا کنید.

اگر ناشر فایل را عوض کرد، بعد از بازبینی نسخهٔ جدید، revision، بایت و SHA-256 را در کاتالوگ به‌روز کنید و `python3 scripts/check_catalog.py --write-readme` را اجرا کنید. تاریخ `verified_on` تاریخ آخرین بررسی ثبت‌شده است.
