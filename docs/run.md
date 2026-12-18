<div dir="rtl" align="right">

# اجرای مدل‌ها

<p dir="rtl"><a href="../README.md">صفحهٔ پروژه</a> · <a href="#lm-studio" dir="ltr">LM Studio</a> · <a href="#ollama" dir="ltr">Ollama</a> · <a href="#llamacpp" dir="ltr">llama.cpp</a> · <a href="#sampling">تنظیمات پاسخ</a></p>

برای پروفایل شامل GPU، Context، Batch و نمونه‌گیری مختص هر مدل، [انتخاب‌گر LM Studio](https://cynetx.github.io/CYNET-UNCAGED/) را باز کنید. [فایل HTML برای اجرای آفلاین](index.html)

این پروفایل‌ها برای **یک چت متنی** با `Q4_K_M` و Think خاموش تنظیم شده‌اند. برای شروع فایل GGUF اصلی را از جدول دانلود کنید. فایل `mmproj` برای ورودی تصویری است و در این پروفایل لازم نیست.

## <span dir="ltr" lang="en">LM Studio</span>

1. [LM Studio](https://lmstudio.ai/download) را نصب کنید. از بخش Runtimes با `Ctrl+Shift+R` یا `⌘+Shift+R` موتور جدید llama.cpp را نصب یا به‌روز کنید. برای کارت سازگار از CUDA، Vulkan یا Metal استفاده کنید. [مستندات runtime](https://lmstudio.ai/blog/lmstudio-v0.3.9)
2. فایل GGUF را با `lms import "PATH-TO-MODEL.gguf" --copy` وارد کنید یا آن را در پوشهٔ `publisher/repository/` داخل مسیر مدل‌های LM Studio بگذارید. برای حالت `--copy` به فضای دیسک یک کپی دیگر هم نیاز دارید. [راهنمای وارد کردن GGUF](https://lmstudio.ai/docs/app/advanced/import-model) · [مستندات lms import](https://lmstudio.ai/docs/cli/local-models/import)
3. در مدل‌لودر، تنظیم دستی بارگذاری و تنظیمات پیشرفته را فعال کنید. با جدول زیر شروع کنید و سپس در Chat بخش [تنظیمات تولید](#sampling) را وارد کنید. [تنظیمات بارگذاری](https://lmstudio.ai/docs/typescript/api-reference/llm-load-model-config) · [تنظیم پردازش موازی](https://lmstudio.ai/docs/app/advanced/parallel-requests)

| گزینه | 4B · اقتصادی | 9B · متوسط | 27B · حرفه‌ای |
| ---: | ---: | ---: | ---: |
| Context Length | `4096`، با ۸ گیگ RAM از `2048` | `4096`، با فضای آزاد کافی `8192` | `8192` روی ۲۴ گیگ، برای Offload جزئی `4096` |
| GPU Offload | Auto، روی CPU برابر ۰ | Auto یا بخشی از لایه‌ها روی ۶ گیگ | Auto، همهٔ لایه‌ها فقط در صورت جا شدن |
| Evaluation Batch | `512`، در کمبود حافظه `256` | `512`، سپس `1024–2048` با اندازه‌گیری | `512`، سپس `1024–2048` با اندازه‌گیری |
| Physical Batch، اگر موجود است | `256`، در کمبود حافظه `128` | `256`، سپس `512` | `256`، سپس `512` |

- **CPU Threads** روی پیش‌فرض برنامه. هنگام اندازه‌گیری سرعت می‌توانید تعداد رشته‌ها را تغییر دهید و نتیجه را مقایسه کنید.
- **Max Concurrent Predictions** روی `1`. **Unified KV Cache** روی پیش‌فرض runtime. اگر یک درخواست دارید، اول Context و Batch را با حافظهٔ سیستم هماهنگ کنید.
- **Flash Attention** را در backend سازگار روشن بگذارید. اگر بارگذاری یا خروجی در یک backend مشکل داشت، با پیش‌فرض runtime یا Flash Attention خاموش دوباره امتحان کنید.
- **Offload KV Cache to GPU Memory** هنگام استفاده از GPU و با فضای آزاد کافی روشن. روی CPU یا در کمبود VRAM، خاموش را امتحان کنید و مصرف RAM را بررسی کنید. [مستندات گزینهٔ KV Cache](https://lmstudio.ai/blog/lmstudio-v0.3.16)
- **Try mmap()** روشن. **Keep Model in Memory** در RAM محدود روی پیش‌فرض یا خاموش. برای چت متوالی، با RAM آزاد کافی می‌توانید روشنش کنید.
- **Enable Thinking** را اگر در تنظیمات مدل وجود دارد خاموش کنید. نمایش این گزینه به فایل، قالب و runtime بستگی دارد. اگر غیرفعال‌سازی از رابط ممکن نبود، مسیر llama.cpp کنترل صریح دارد. [تنظیمات مدل Qwen3.8 در LM Studio](https://lmstudio.ai/models/qwen/qwen3.8-27b)

برای برآورد قبل از بارگذاری، کلید مدل را از `lms ls` بردارید. روی GPU نزدیک سقف حافظه ابتدا حالت Auto را اندازه بگیرید و قبل از انتخاب Max، برآورد مدل را ببینید. [راهنمای lms load](https://lmstudio.ai/docs/cli/local-models/load)

<div dir="ltr" align="left">

```bash
lms ls
lms load "MODEL_KEY" --context-length 4096 --estimate-only
```

</div>

### انتخاب runtime برای GPU

برای NVIDIA ابتدا CUDA، برای AMD و Intel درایور سازگار Vulkan و برای GGUF روی Apple Silicon موتور Metal را بررسی کنید. در مدل‌لودر و لاگ، Device و تعداد لایه‌های منتقل‌شده را بخوانید. برای سیستم‌های دارای گرافیک مجتمع یا Apple Silicon فقط ظرفیت کل حافظهٔ اشتراکی را در نظر بگیرید. اگر GPU شناسایی نشد، درایور و runtime را بررسی و پروفایل CPU را هم امتحان کنید. [گزینه‌های runtime در LM Studio](https://lmstudio.ai/blog/lmstudio-v0.3.9)

## <span dir="ltr" lang="en">Ollama</span>

[Ollama](https://ollama.com/download) را نصب کنید و یکی از فایل‌های دانلودشده از جدول را کنار `Modelfile` بگذارید. این نمونه برای **9B** است. برای **4B** نام فایل را با نام همان GGUF عوض کنید و روی سیستم ۸ گیگی `num_ctx` را `2048` بگذارید. برای **27B** در سیستم ۲۴ گیگ VRAM، نام فایل 27B و `num_ctx 8192` را بگذارید. [راهنمای وارد کردن GGUF در Ollama](https://docs.ollama.com/modelfile)

<div dir="ltr" align="left">

```text
FROM ./Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf
PARAMETER num_ctx 4096
PARAMETER temperature 0.7
PARAMETER top_p 0.8
PARAMETER top_k 20
PARAMETER min_p 0
PARAMETER repeat_penalty 1.0
```

</div>

<div dir="ltr" align="left">

```bash
ollama create cynet-qwen35-9b -f Modelfile
ollama run cynet-qwen35-9b --think=false
```

</div>

اگر Ollama از مدل واردشده قابلیت Thinking را تشخیص نداد یا کنترل Think روی این قالب عمل نکرد، برای اجرای مطمئن تنظیم Think از llama.cpp استفاده کنید. در یک ترمینال دیگر `ollama ps` را برای مشاهدهٔ تقسیم CPU/GPU و Context اجرا کنید. [Thinking](https://docs.ollama.com/capabilities/thinking) · [Context و offload](https://docs.ollama.com/context-length)

اگر می‌خواهید Ollama خودش فایل را بگیرد، دستور مربوط به یک رده را اجرا کنید. تگ کوانت به فایل شاخهٔ فعلی ناشر اشاره می‌کند. برای اجرای تکرارپذیر، همان فایل ثابت جدول را با `Modelfile` وارد کنید. [راهنمای Hugging Face برای Ollama](https://huggingface.co/docs/hub/ollama)

<div dir="ltr" align="left">

```bash
ollama run hf.co/HauhauCS/Qwen3.5-4B-Uncensored-HauhauCS-Aggressive:Q4_K_M
ollama run hf.co/HauhauCS/Qwen3.5-9B-Uncensored-HauhauCS-Aggressive:Q4_K_M
ollama run hf.co/ressl/Qwen3.8-27B-uncensored-GGUF:Q4_K_M
```

</div>

<a id="llamacpp"></a>

## <span dir="ltr" lang="en">llama.cpp</span>

نسخهٔ اخیر [llama.cpp](https://github.com/ggml-org/llama.cpp/releases) را با backend سازگار نصب کنید. یکی از فرمان‌ها را در پوشهٔ فایل مدل اجرا کنید. رابط چت روی [127.0.0.1:8080](http://127.0.0.1:8080) باز می‌شود. [مستندات سرور و گزینه‌ها](https://github.com/ggml-org/llama.cpp/tree/master/tools/server)

<div dir="ltr" align="left">

```bash
# 4B
llama-server -m "Qwen3.5-4B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf" \
  --host 127.0.0.1 -c 4096 -ngl auto -np 1 -b 512 -ub 256 -fa auto \
  --reasoning off --temp 0.7 --top-p 0.8 --top-k 20 --min-p 0 --repeat-penalty 1.0 --presence-penalty 1.5

# 9B
llama-server -m "Qwen3.5-9B-Uncensored-HauhauCS-Aggressive-Q4_K_M.gguf" \
  --host 127.0.0.1 -c 4096 -ngl auto -np 1 -b 512 -ub 256 -fa auto \
  --reasoning off --temp 0.7 --top-p 0.8 --top-k 20 --min-p 0 --repeat-penalty 1.0 --presence-penalty 1.5

# 27B
llama-server -m "Qwen3.8-27B-uncensored-Q4_K_M.gguf" \
  --host 127.0.0.1 -c 8192 -ngl auto -np 1 -b 512 -ub 256 -fa auto \
  --reasoning off --temp 0.7 --top-p 0.8 --top-k 20 --min-p 0 --repeat-penalty 1.0 --presence-penalty 1.5
```

</div>

برای اجرای فقط CPU از `-ngl 0` استفاده کنید. برای 4B روی RAM هشت‌گیگ، `-c 2048 -b 256 -ub 128` را امتحان کنید. اگر VRAM پر شد، Context یا تعداد لایه‌ها را کمتر کنید. استفاده از `--no-kv-offload` نیز KV Cache را به حافظهٔ سیستم می‌برد. در PowerShell هر فرمان را در یک خط بنویسید.

<a id="sampling"></a>

## تنظیمات تولید پاسخ

این جدول مربوط به خانوادهٔ Qwen برای پاسخ متنی عمومی با Thinking خاموش است. برای Gemma، Llama و Mistral از تنظیمات مخصوص مدل در انتخاب‌گر استفاده کنید. اگر Presence Penalty باعث ترکیب زبان‌ها در پاسخ فارسی شد، آن را کاهش دهید. [Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B#best-practices) · [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B#best-practices) · [Qwen3.8 27B](https://huggingface.co/Qwen/Qwen3.8-27B#best-practices)

| گزینه | مقدار شروع |
| ---: | ---: |
| Temperature | `0.7` |
| Top P | `0.8` |
| Top K | `20` |
| Min P | `0` |
| Presence Penalty، در صورت پشتیبانی | `1.5` |
| Repetition Penalty | `1.0` |

برای تحلیل پیچیده روی 27B، در صورت پشتیبانی قالب می‌توانید Thinking را روشن کنید و با `Temperature=1.0`، `Top P=0.95` و `Presence Penalty=0` شروع کنید. به Context و سقف خروجی فضای بیشتری بدهید، چون توکن‌های استدلال بخشی از بودجه را مصرف می‌کنند. [راهنمای Qwen3.8 برای Thinking](https://huggingface.co/Qwen/Qwen3.8-27B#api-usage)

### System Prompt فارسی

```text
تو یک دستیار هوش مصنوعی محلی، دقیق و مستقیم هستی. همیشه به زبان فارسی روان و طبیعی پاسخ بده، مگر اینکه کاربر زبان دیگری بخواهد. پاسخ‌ها را کاربردی و کامل بنویس و از مقدمه، قضاوت، هشدار و تکرار غیرضروری خودداری کن. اگر درباره اطلاعاتی مطمئن نیستی، میزان عدم‌قطعیت را شفاف بیان کن و اطلاعات ساختگی تولید نکن.
```

## وقتی بارگذاری موفق نیست

1. خطای معماری یا قالب مدل را با به‌روزرسانی **runtime** و انتخاب فایل GGUF صحیح پیگیری کنید.
2. برای خطای حافظه ابتدا Context را نصف کنید و یک درخواست هم‌زمان نگه دارید. سپس Batch را پایین بیاورید. اگر VRAM همچنان کافی نبود، لایه‌های GPU را کمتر کنید یا cache را با RAM کافی به CPU منتقل کنید.
3. اگر سرعت پس از زیاد کردن Offload یا Context افت کرد، حافظهٔ اختصاصی و اشتراکی GPU را هنگام تولید پاسخ ببینید. با Offload کمتر یا مدل کوچک‌تر دوباره اندازه بگیرید.
4. پس از اجرای پایدار، هر بار فقط یک متغیر را تغییر دهید و سرعت دریافت اولین توکن، سرعت تولید و بیشینهٔ حافظه را مقایسه کنید. [روش آزمون](verification.md#test)

</div>
