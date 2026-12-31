# RUNLOG — گزارشِ هر اجرای ناظر

> یک بخش برای هر اجرا؛ **جدیدترین در انتها**. قالب: `## YYYY-MM-DD HH:MM UTC — دورِ کامل | صفِ فوری` سپس
> وضعیت در یک خط · برگه‌ها (شماره، نتیجه، کامیت) · چه اجرا شد · یافته‌ها با شدت · چه ماند · روند (عدد).

## 2026-11-02 — راه‌اندازی (پیش از اولین اجرا)
- وضعیت: زرد — سامانه ساخته و آزموده شد؛ ذخیره‌سازِ production تا `FIREBASE_SERVICE_ACCOUNT` موقت است.
- آزمونِ سرتاسری روی سرورِ محلی: `whoami` ✓، `pull` (کدِ ۴، متنِ کاملِ پیوست) ✓، `answer --outcome fixed` بی‌تصویر ⇒ ۴۲۲ ✓،
  با تصویر و کامیت ⇒ «✓ درست شد» ✓، `urgent` خالی ⇒ کدِ ۰ ✓، `screenshot.mjs '#/lessons'` بی‌خطای کنسول ✓.
- تست‌ها: node ‏۱۸ تستِ نظارت، vitest ‏۱۲ تستِ نظارت (همه سبز).

## 2026-11-02 21:xx UTC — راستی‌آزماییِ production پس از سه ارسال (نشستِ سازنده، نه روتین)
- دیپلوی‌ها: `7095188`، `a293ab1`، `4174cf9` هر سه `live` (deploys.py کدِ ۰). نکته: چند ثانیه پس از «live» هنوز نسخهٔ قبلی
  پاسخ داد (۴۰۴ برای مسیرِ تازه) — پس از «live» کمی صبر کن و دوباره بسنج.
- `/api/inspection` بی‌توکن ⇒ ۴۰۱ ✓؛ ورودِ ناظر ⇒ ۵۰۳ «SUPERVISOR_PASSWORD تنظیم نشده» (انتظار می‌رفت؛ OPEN_ITEMS ۴).
- Chromium روی `https://language-k4q9.onrender.com/#/inspection` (۴۲۰×۸۰۰): صفحهٔ «ورود با گوگل» بی‌هیچ خطا/هشدارِ کنسول
  (CSP سالم). ورودِ گوگلِ واقعی سنجیده نشد (حسابِ مالک لازم است).

## 2026-11-02 ~21:50 UTC — آزمونِ پایداری با برگهٔ آزمایشیِ مالک (نشستِ سازنده)
- وضعیت: سبز برای ذخیره‌سازی. `whoami` ⇒ `firestore / durable=true`.
- برگهٔ ۱ (ثبتِ هماهنگ‌کننده با اجازهٔ مالک) ⇒ `pull` ⇒ پاسخِ ناظر «دریافت شد» (`fixed`، تصویرِ بعد، `noChangeReason`؛ بی‌تغییرِ کد).
- پس از دیپلویِ `8d06f1b` دوباره خوانده شد: `answered`، «✓ درست شد»، ۲ یادداشت (مالک + ناظر) ⇒ با دیپلوی پاک نمی‌شود.
- production: Gemini/analytics بی‌توکن ۴۰۱؛ `/ws/live` بی‌توکن/جعلی ۴۰۱؛ مرورگرِ مالک چت و TTS ‏۲۰۰ (لاگِ Render). Live با کاربرِ واقعی سنجیده نشد.

## 2026-11-04 — صفِ فوری: برگهٔ #2
- دکمهٔ نظارت روی دایرهٔ دستیار؛ هر دو bottom-6 left-6. اصلاح: نظارت به left-24. جواب زیرِ برگه پس از دیپلوی.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-04 — صفِ فوری: برگهٔ #3
- فرمِ کادر مختصات/اسکرین/محیط نشان نمی‌داد. اصلاح: capture.js (html2canvas) + پنلِ مختصات + فیلدِ env. جواب پس از دیپلوی زیرِ برگه.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-05 02:30 UTC — دورِ کامل (روتین)
- وضعیت: سبز. برگهٔ ۳ از قبل `answered/partial` است و مالک پاسخ تازه ننوشته؛ کارِ تازه‌ای نیست (برگهٔ ۱ بایگانی شد).
- اجرا: node ‏۱۸۹ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۱۶ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- production: `prod_check` بی‌یافته (health/SPA ‏۲۰۰، inspection بی‌توکن ۴۰۱، ورودِ ناظر ۲۰۰ و ذخیره‌سازِ Firestore ماندگار)؛ `deploys.py` کدِ ۰، live = main = `42ec533`.
- نرفته: Chromium روی صفحه‌ها و ورودِ واقعیِ گوگل/Live سنجیده نشد (بک‌لاگ: OPEN_ITEMS ۶). دستورِ `inspection.py round` در ابزار وجود ندارد؛ `urgent` به‌جایش سرزدن را ثبت کرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-09 02:30 UTC — دورِ کامل (روتین)
- وضعیت: سبز. تنها برگهٔ باز (۳) از قبل `answered/partial` است و مالک پاسخِ تازه ننوشته؛ کارِ تازه‌ای نبود.
- اجرا: node ‏۱۹۱ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۲۷ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- production: `prod_check` بی‌یافته (ورودِ ناظر ۲۰۰، Firestore ماندگار)؛ `deploys.py` کدِ ۰، live = main = `9898174`.
- نرفته: Chromium روی صفحه‌ها و ورودِ واقعیِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-12 02:30 UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم است ولی ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، «ورودِ ناظر ناموفق (HTTP 401): رمزِ ناظر نادرست است».
  رمز طبقِ دستورِ تازهٔ مالک فقط از متغیرِ `SUPERVISOR_PASSWORD` ِ محیطِ روتین خوانده شد (نه از Render API)؛ مقدار خوش‌شکل است
  (≥۱۶ نویسه، بی‌فاصله/نقل‌قول/خطِ نو) ولی با مقدارِ سرویسِ `language` یکی نیست ⇒ OPEN_ITEMS ۱۰ (P1، کارِ مالک).
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). `file`/`pull`/`answer`/`round` اجرا نشد؛ «سرزدن» ثبت نشد. فقط ۲ تلاشِ ورود (whoami + prod_check)؛ بیشتر نه.
- اجرا: node ‏۱۹۱ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۲۷ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی (۱۰ نما: dashboard، lessons، planner، journal، stats، settings، cultural، quiz، archivedConversations، inspection): همه بی‌خطای کنسول؛
  سه تصویر (dashboard، lessons، settings) با چشم دیده شد — چیدمانِ RTL سالم. با دادهٔ خالی؛ جریان‌های درونِ درس/آزمون سنجیده نشد.
- production: health ‏۲۰۰، SPA ‏۲۰۰، inspection بی‌توکن ۴۰۱، Gemini با توکنِ جعلی ۴۰۱؛ `deploys.py` کدِ ۰، live = main = `ac73c53`.
  ماندگاریِ ذخیره‌ساز و هر چیزِ پشتِ ورودِ ناظر **سنجیده نشد**. ورودِ گوگل/Live هم نه (OPEN_ITEMS ۶).
- روند: تست‌ها ۴۹۸ (بی‌تغییر)؛ کدی تغییر نکرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-16 02:3x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر باز هم **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین،
  نگاشته به `LANG_SUPERVISOR_PASSWORD`). OPEN_ITEMS ۱۰ دومین دورِ پیاپی باز است — مالک هنوز رمزِ محیطِ روتین را با Render هم‌خوان نکرده.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`answer`/`round`/`prod_check` (که خودش وارد می‌شود) اجرا نشد.
- اجرا: node ‏۱۹۱ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۲۷ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection بی‌خطای کنسول؛ dashboard با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production: health ‏۲۰۰، SPA ‏۲۰۰، inspection بی‌توکن ۴۰۱؛ `deploys.py` بی‌مشکل، live = main = `f3de2b5`. پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد.
- روند: تست‌ها ۴۹۸ (بی‌تغییر)؛ کدی تغییر نکرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-19 02:2x UTC — دورِ کامل (روتین)
- وضعیت: سبز. `whoami` کدِ ۰ (رمزِ محیطِ روتین حالا درست است ⇒ OPEN_ITEMS ۱۰ بسته). `file` ⇒ ۰ بایگانی؛ `urgent` خالی؛ `pull` ⇒ ۱ برگه (۳، `partial`).
- برگهٔ ۳: افزودنِ ۸ خطا/هشدارِ آخرِ کنسول به برگه (`consoleTap.js`) + سقفِ env ‏۸۰۰۰؛ عکسِ «بعد» از خودِ کامپوننت در Chromium (هارنسِ موقت). جواب `partial` (خوانشِ «خیلی چیزا» هنوز فرضِ من است).
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۱ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- production: `prod_check` بی‌یافته (ورودِ ناظر ۲۰۰، Firestore ماندگار، ناشناس ۴۰۱)؛ `deploys.py` کدِ ۰، live = main = `baa98e9` پیش از این ارسال.
- نرفته: ورودِ گوگل/Live و فرم روی production (OPEN_ITEMS ۶).
- روند: تست‌ها ۴۹۸ ⇒ ۵۰۳.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-23 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). در 2026-11-19 همین مسیر ۲۰۰ داد ⇒ رمزِ یکی از دو طرف از آن پس عوض شده. OPEN_ITEMS ۱۰ بازگشایی شد (کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۱ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner بی‌خطای کنسول؛ dashboard با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `fbf9175`. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۰۳ (بی‌تغییر)؛ کدی تغییر نکرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-26 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`؛ مقدار خوش‌شکل: ≥۱۶ نویسه، بی‌فاصله/نقل‌قول/خطِ نو). دومین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۱ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ dashboard و quiz با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `0aea068` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- یافته (P2، رفع شد): vitest ناپایدار — عکسِ خودکارِ کادر پس از unmount/برای کادرِ قبلی در state نوشته می‌شد (`InspectionLayer.jsx`)؛ نگهبانِ سوار/شمارهٔ کادر + ۲ تست.
- روند: تست‌ها ۵۰۳ ⇒ ۵۰۵.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-11-30 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). **سومین دورِ پیاپی** (۱۱-۲۳، ۱۱-۲۶، ۱۱-۳۰)؛ OPEN_ITEMS ۱۰ باز (کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۳ ✓ (بی‌خطای گرفته‌نشده)، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ lessons با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `6b330fb` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۰۵ (بی‌تغییر)؛ کدی تغییر نکرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-03 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). **چهارمین دورِ پیاپی** (۱۱-۲۳، ۱۱-۲۶، ۱۱-۳۰، ۱۲-۰۳)؛ OPEN_ITEMS ۱۰ باز (کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۳ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ settings با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` بی‌مشکل، live = main = `9b0e4f5` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۰۵ (بی‌تغییر)؛ کدی تغییر نکرد؛ از دورِ قبل هیچ کامیتِ تازه‌ای روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-07 — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). **پنجمین دورِ پیاپی** (۱۱-۲۳، ۱۱-۲۶، ۱۱-۳۰، ۱۲-۰۳، ۱۲-۰۷)؛ OPEN_ITEMS ۱۰ باز (کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۳ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ planner (مرکزِ پیشرفت) با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `a038b85` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۰۵ (بی‌تغییر)؛ کدی تغییر نکرد؛ از دورِ قبل جز ثبتِ خودِ ناظر کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-10 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **سبز** — ورودِ ناظر پس از پنج دورِ ۴۰۱ دوباره کار کرد (`whoami` ✓، Firestore ماندگار) ⇒ OPEN_ITEMS ۱۰ بسته.
- کارتابل: `file` ‏۰، `urgent` خالی، `pull` ‏۱ برگه. برگهٔ ۳ (`partial` از 2026-11-19، بی‌پاسخِ تازهٔ مالک): ثبتِ خودکارِ درخواست‌های شبکهٔ ناموفق اضافه شد؛ جواب دوباره `partial` (خوانشِ «خیلی چیزا» هنوز فرض است).
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk). فرمِ نظارت در Chromium با هارنسِ موقت دیده شد.
- production: `prod_check` بی‌یافته (health/SPA ۲۰۰، ناشناس ۴۰۱، توکنِ جعلی ۴۰۱، ورودِ ناظر ۲۰۰)، `deploys.py` کدِ ۰، live = main = `21ad355` پیش از ارسال. ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۰۵ ⇒ ۵۱۰.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-14 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`؛ مقدار خوش‌شکل). دورِ قبل (۱۲-۱۰) کار کرده بود ⇒ رمز احتمالاً در یکی از دو طرف عوض شده. OPEN_ITEMS ۱۰ بازگشایی شد. اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ stats (مرکزِ پیشرفت) با چشم دیده شد (RTL سالم، دادهٔ خالی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `68581fd` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۰ (بی‌تغییر)؛ کدی تغییر نکرد.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-17 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). دومین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (۱۲-۱۴، ۱۲-۱۷؛ کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ journal با چشم دیده شد (RTL سالم، یک رویدادِ راه‌اندازی).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `b9c6ff6` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۰ (بی‌تغییر)؛ کدی تغییر نکرد؛ از دورِ قبل جز ثبتِ خودِ ناظر کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-21 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). سومین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (۱۲-۱۴، ۱۲-۱۷، ۱۲-۲۱؛ کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ quiz با چشم دیده شد (RTL سالم، فرمِ آزمون کامل).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `b9499dd` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۰ (بی‌تغییر)؛ کدی تغییر نکرد؛ از دورِ قبل جز ثبتِ خودِ ناظر کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-24 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). چهارمین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (۱۲-۱۴، ۱۲-۱۷، ۱۲-۲۱، ۱۲-۲۴؛ کارِ مالک). اعلانِ فوری فرستاده شد.
- سرنخِ تازه: رویدادهای Render (فقط خواندنی) از 2026-12-10 هیچ دیپلویِ ناشی از تغییرِ متغیر نشان نمی‌دهد؛ فقط دیپلویِ کامیت‌های خودِ ناظر و یک نگه‌داریِ خودکارِ Render (12-14 08:18، پس از اولین ۴۰۱). پس یا مقدارِ محیطِ روتین عوض شده، یا مقدارِ Render بی‌دیپلوی ذخیره شده و با دیپلویِ بعدی اثر کرده؛ کدام‌یک، **ثابت نشد**.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). فقط یک تلاشِ ورود؛ `file`/`pull`/`urgent`/`answer`/`round` و `prod_check` (که خودش وارد می‌شود) اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا: node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ dashboard و inspection با چشم دیده شد (RTL سالم؛ inspection محلی فقط پیامِ «ورودِ گوگل لازم است» دارد).
- production (دستی، فقط GET): health ‏۲۰۰، SPA ‏۲۰۰ با CSP/HSTS/X-Frame، `/api/inspection/items|rounds` بی‌توکن ۴۰۱، `/api/gemini/status` با توکنِ جعلی ۴۰۱، `/api/list-models` ناشناس ۴۰۱؛
  `deploys.py` کدِ ۰، live = main = `4c5ed05` پیش از این ارسال. ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۰ (بی‌تغییر)؛ کدی تغییر نکرد؛ از دورِ قبل جز ثبتِ خودِ ناظر کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-28 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). پنجمین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (۱۲-۱۴، ۱۲-۱۷، ۱۲-۲۱، ۱۲-۲۴، ۱۲-۲۸؛ کارِ مالک). اعلانِ فوری فرستاده شد.
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). `file`/`pull`/`urgent`/`answer`/`round` اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا (پیش از تغییر): node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۳۸ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal بی‌خطای کنسول؛ lessons، stats، planner و settings با چشم دیده شد.
- یافته و رفع (P3): منوی کناری در تنظیمات، آمار و صفحهٔ درس هیچ آیتمی را فعال نشان نمی‌داد ⇒ رفع + ۲ تست (WORKLOG 2026-12-28).
- production: `prod_check` کدِ ۱ فقط به‌خاطرِ ورودِ ناظر؛ health/SPA ‏۲۰۰ با هدرهای امنیتی، مسیرهای محافظت‌شده بی‌توکن/با توکنِ جعلی ۴۰۱؛ `deploys.py` کدِ ۰، live = main = `6363fac` پیش از این ارسال.
  ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۰ ⇒ ۵۱۲؛ از دورِ قبل جز ثبتِ خودِ ناظر کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`

## 2026-12-31 02:2x UTC — دورِ کامل (روتین)
- وضعیت: **زرد** — محصول سالم؛ ناظر **وارد کارتابل نشد**: `whoami` کدِ ۳، ۴۰۱ «رمزِ ناظر نادرست است» (رمز از `SUPERVISOR_PASSWORD` ِ محیطِ روتین، نگاشته به
  `LANG_SUPERVISOR_PASSWORD`). ششمین دورِ پیاپی پس از بازگشاییِ OPEN_ITEMS ۱۰ (۱۲-۱۴ تا ۱۲-۳۱؛ کارِ مالک). اعلانِ فوری فرستاده شد (در متنش شمارِ تست‌ها به‌اشتباه ۵۱۴ آمد؛ درست ۵۱۲ است).
- برگه‌ها: **دیده نشد** (نه «صفِ خالی»). `file`/`pull`/`urgent`/`answer`/`round` اجرا نشد ⇒ «سرزدن» ثبت نشد. برگهٔ ۳ (`partial`) منتظر می‌ماند.
- اجرا (پیش از تغییر): node ‏۱۹۲ ✓، backend pytest ‏۱۱ ✓، root pytest ‏۶۹ ✓، vitest ‏۲۴۰ ✓، build ✓ (فقط هشدارِ اندازهٔ chunk).
- Chromium محلی: dashboard، lessons، settings، inspection، planner، quiz، stats، journal در دسکتاپ و عرضِ ۳۹۰ بی‌خطای کنسول؛ هر ۸ صفحه در عرضِ موبایل با چشم دیده شد (دادهٔ خالی).
- یافته و رفع: P2 تبِ «چالش‌ها» ِ مرکزِ پیشرفت در موبایل بیرونِ صفحه بود؛ P3 متنِ نوعِ سؤال‌ها از کادر بیرون می‌زد ؛ P2 تبِ «پشتیبان‌گیری» ِ تنظیمات و دکمهٔ «ایجاد» ِ داشبورد هم بریده بودند ⇒ همه رفع (WORKLOG 2026-12-31).
- production: `prod_check` کدِ ۱ فقط به‌خاطرِ ورودِ ناظر؛ health/SPA ‏۲۰۰ با هدرهای امنیتی، مسیرهای محافظت‌شده بی‌توکن/با توکنِ جعلی ۴۰۱؛ `deploys.py` کدِ ۰، live = main = `44e77af` پیش از این ارسال.
  لاگِ Render از ۱۲-۲۴: جست‌وجوی «Client connected to Live» و سطحِ error هر دو صفر نتیجه (اینکه لاگ کامل نگه داشته می‌شود سنجیده نشد). ماندگاریِ ذخیره‌ساز، پشتِ ورودِ ناظر و ورودِ گوگل/Live سنجیده نشد (OPEN_ITEMS ۶).
- روند: تست‌ها ۵۱۲ (بی‌تغییر)؛ از دورِ قبل کامیتی روی `main` نیامده.
> **امضا:** `ناظرِ خودکار (Claude Code routine)`
