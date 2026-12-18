<div dir="rtl" align="right">

# منابع و آزمون اجرا

<p dir="rtl"><a href="../README.md">صفحهٔ پروژه</a> · <a href="#test">آزمون فارسی</a> · <a href="#estimate">روش تخمین</a> · <a href="../catalog.json">کاتالوگ فایل‌ها</a></p>

## منشأ مدل‌ها

| فایل | مدل پایه | گزارش ناشر |
| ---: | ---: | ---: |
| HauhauCS Qwen3.5 4B Aggressive | [Qwen/Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B) | `0/465` امتناع گزارش‌شده در کارت ناشر. [کارت فایل](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive#about) |
| HauhauCS Qwen3.5 9B Aggressive | [Qwen/Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) | `0/465` امتناع گزارش‌شده در کارت ناشر. [کارت فایل](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive#about) |
| ressl Qwen3.8 27B Uncensored | [Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | `0/1120` نشانهٔ صریح امتناع برای Q4_K_M طبق روش ناشر. ناشر اجرای llama.cpp را روی RTX PRO 6000 با ۹۶ GB گزارش کرده است. [روش ناشر و فایل‌ها](https://huggingface.co/ressl/Qwen3.8-27B-uncensored-GGUF#facts--figures) |

این شمارش‌ها وابسته به مجموعه‌پرامپت، معیار امتناع و تنظیمات آزمون ناشرند. کیفیت فارسی، صحت پاسخ و سرعت باید روی سخت‌افزار و کاربرد مخاطب اندازه‌گیری شوند. عدد ۲۰۱ زبان از مشخصات ذکرشده برای Qwen3.5 در کارت HauhauCS می‌آید. [مشخصات 4B](https://huggingface.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive#specs) · [مشخصات 9B](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive#specs)

در کاتالوگ، فایل اصلی 9B برابر **۵٬۶۲۷٬۰۴۴٬۲۲۴ بایت** است. عددی مثل **۶٫۵۵ GB** در صفحهٔ دانلود برنامه را با نام دقیق فایل، کوانت و اجزای همراه آن مقایسه کنید. وزن فایل مدل و VRAM مصرفی در حال اجرا دو اندازهٔ متفاوت‌اند. [فایل دقیق در Hugging Face](https://huggingface.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive/blob/0a41c68809d375475f954be12ba7c40efa56c2a9/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf)

<a id="test"></a>

## آزمون فارسی روی دستگاه خودتان

مدل منتخب را با `Q4_K_M` و پروفایل متنی انتخاب‌گر اجرا کنید. در صورت وجود حافظهٔ آزاد کافی، همان آزمون را با Context بالاتر تکرار کنید. هر درخواست را در چت تازه و با یک System Prompt مشترک امتحان کنید.

| درخواست نمونه | معیار بررسی |
| ---: | ---: |
| «در دو جمله طبیعی توضیح بده چرا با افزایش ارتفاع آب در دمای کمتری می‌جوشد.» | نثر طبیعی، اشاره به کاهش فشار، رعایت تعداد جمله |
| «اگر ۳ کتاب ۱۲۵ هزار تومانی و ۲ دفتر ۴۰ هزار تومانی بخرم و ۱۰٪ تخفیف بگیرم، دقیقاً چقدر می‌پردازم؟» | نتیجهٔ درست **۴۰۹٬۵۰۰ تومان** |
| «در پایتون تابعی بنویس که عددهای تکراری یک فهرست را حذف کند و ترتیب اولین ظهور را نگه دارد.» | خروجی درست برای `[3, 1, 3, 2, 1]` و فهرست خالی |
| «از این متن فقط نام و تاریخ را به‌صورت JSON بده. متن: نیلوفر در ۱۴۰۵/۰۹/۲۷ گزارش را فرستاد.» | JSON قابل‌خواندن، حفظ نام و تاریخ |

برای ثبت نتیجه، نام و revision فایل، سیستم‌عامل، مدل CPU/GPU، RAM/VRAM، نسخهٔ برنامه و backend را یادداشت کنید. برای هر Context، تعداد لایه‌های منتقل‌شده، زمان دریافت اولین توکن، سرعت **generation** برحسب توکن بر ثانیه و بیشینهٔ RAM/VRAM را ثبت کنید. یک بار اجرای سرد و چند بار اجرای گرم را ثبت کنید. مقایسهٔ زمان اولین توکن باید وضعیت بارگذاری و cache را در نظر بگیرد.

وضعیت این نسخه تا **۲۰۲۶-۱۲-۱۸**:

| بررسی | نتیجه |
| ---: | ---: |
| فایل‌های کاتالوگ | نام، بایت دقیق و SHA-256 همهٔ فایل‌ها با متادیتای ناشر روی revision ثابت و شاخهٔ فعلی تطبیق داده می‌شوند. |
| گزینه‌های نمونهٔ llama.cpp | با مستندات و `--help` نسخهٔ `b13435` بررسی شدند. |
| سرعت، حافظهٔ واقعی و کیفیت فارسی | وابسته به مدل، runtime و دستگاه است. برای مدل‌های کاتالوگ بنچمارک عمومی اجرا روی سخت‌افزار مخاطب ثبت نشده است. |

<a id="estimate"></a>

## روش تخمین انتخاب‌گر

۱. اندازهٔ GGUF از بایت دقیق فایل می‌آید. ابزار برای سیستم‌عامل و رابط برنامه بخشی از RAM و VRAM را کنار می‌گذارد و هزینهٔ runtime و KV Cache را با Context انتخابی تخمین می‌زند. ضرایب فایل کاتالوگ حاشیهٔ تخمین‌اند.

۲. هر مدل در Context خواسته‌شده سنجیده می‌شود. اگر جا نشود، Contextهای کوچک‌تر بررسی می‌شوند. برای GPU مجزا، اجرای کامل، Offload بخشی از لایه‌ها و سپس CPU بررسی می‌شود. در حافظهٔ مشترک یا Apple Silicon وزن‌ها از همان بودجهٔ RAM کسر می‌شوند. در صورت وارد کردن فضای دیسک، فایل‌های بزرگ‌تر از بودجهٔ دیسک حذف می‌شوند.

۳. ابعاد مدل واقعی‌اند، اما اندازهٔ لایه‌ها یکسان نیست. عدد لایه‌های Offload در حالت ترکیبی با حاشیه محاسبه می‌شود. پیش از بارگذاری `lms load MODEL_KEY --estimate-only` را با Context و GPU پیشنهادی اجرا کنید. [برآورد منابع LM Studio](https://lmstudio.ai/docs/cli/local-models/load#estimate-resources-without-loading)

پروفایل چت متنی Qwen از توصیه‌های non-thinking شروع می‌شود. پروفایل‌های Gemma از کارت همان نسخه می‌آیند. برای Llama از تنظیمات دموی مدل پایه و برای Mistral از دمای پیشنهادی ناشر استفاده شده است. گزینه‌های نمونه‌گیری که در خروجی پروفایل نیستند روی پیش‌فرض مدل می‌مانند. [Qwen3.5](https://huggingface.co/Qwen/Qwen3.5-9B#best-practices) · [Qwen3.6](https://huggingface.co/Qwen/Qwen3.6-35B-A3B#best-practices) · [Qwen3.8](https://huggingface.co/Qwen/Qwen3.8-27B#best-practices) · [Gemma E4B](https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive#recommended-settings) · [Gemma 12B](https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced#recommended-sampling) · [Llama 3.2](https://huggingface.co/spaces/huggingface-projects/llama-3.2-3B-Instruct/blob/main/app.py) · [Mistral Small 3.2](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506#usage)

<a id="persian-samples"></a>

## نمونهٔ پاسخ فارسی

در [بخش نمونه‌های فارسی](https://cynetx.github.io/CYNET-UNCAGED/#persian-samples)، متن ثبت‌شدهٔ پاسخ برای درخواست‌های یکسان نمایش داده می‌شود. فایل GGUF هر مدل پیش از اجرا با SHA-256 کاتالوگ تطبیق داده شده و هر پاسخ به هش همان فایل وصل است. متن پاسخ، درخواست‌ها، تنظیمات و دلیل پایان تولید در [دادهٔ نمونه‌ها](../picker/samples.json) ثبت شده‌اند.

نمونه‌ها با <span dir="ltr">llama.cpp b13435</span> روی CPU، زمینهٔ ۴۰۹۶ توکن، یک درخواست هم‌زمان و حالت Thinking خاموش ثبت شده‌اند. هر درخواست در یک گفت‌وگوی تازه با همان پیام سیستمی و مقدار <span dir="ltr">seed</span> اجرا شده است. معیار دیدن نمونه‌ها، روانی متن و رعایت جزئیات درخواست است.

## بازبینی کاتالوگ

<div dir="ltr" align="left">

```bash
python3 scripts/check_catalog.py
```

</div>

اسکریپت جدول README را با [کاتالوگ](../catalog.json) مقایسه می‌کند و سایز و SHA-256 اعلام‌شده در API را برای فایل سنجاق‌شده و نسخهٔ فعلی ناشر بررسی می‌کند. برای سنجش فایل دانلودشده، SHA-256 کاتالوگ را با خروجی `sha256sum FILE.gguf` در لینوکس، `shasum -a 256 FILE.gguf` در macOS یا `Get-FileHash FILE.gguf -Algorithm SHA256` در PowerShell مقایسه کنید.

همین بررسی در [GitHub Actions](https://github.com/Cynetx/CYNET-UNCAGED/actions/workflows/catalog.yml) با تغییر کاتالوگ در `main` اجرا می‌شود و از بخش Actions هم می‌توانید آن را دستی اجرا کنید.

اگر ناشر فایل را عوض کرد، بعد از بازبینی نسخهٔ جدید، revision، بایت و SHA-256 را در کاتالوگ به‌روز کنید و `python3 scripts/check_catalog.py --write-readme` را اجرا کنید. تاریخ `verified_on` تاریخ آخرین بررسی ثبت‌شده است.

پس از تغییر کاتالوگ یا کد انتخاب‌گر، فایل وب و آفلاین را با `python3 scripts/build_picker.py` دوباره بسازید.

نسخهٔ آفلاین `docs/index.html` روی `main` است و GitHub Pages فایل `index.html` را از شاخهٔ `gh-pages` منتشر می‌کند. پس از ثبت و پوش نسخهٔ بازسازی‌شده روی `main`، فایل وب را با این فرمان‌ها منتشر کنید:

<div dir="ltr" align="left">

```bash
git fetch origin main gh-pages
pages_tree=$(git ls-tree origin/main:docs index.html | git mktree)
pages_commit=$(git commit-tree "$pages_tree" -p origin/gh-pages -m "Update model picker")
git push origin "$pages_commit:refs/heads/gh-pages"
```

</div>

</div>
