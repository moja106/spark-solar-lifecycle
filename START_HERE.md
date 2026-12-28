# SPARK — راهنمای شروع و bootstrap مأموریت

**مأموریت canonical:** SPARK-IRAN-ECOSYSTEM-001  
**منشور مرجع:** missions/SPARK-IRAN-ECOSYSTEM-001/00-MISSION-CHARTER.md  
**Issue یگانه:** https://github.com/moja106/spark-solar-lifecycle/issues/1  
**شاخه مرجع:** main

## ترتیب bootstrap

1. این فایل و operations/STATE.md را بخوانید.
2. منشور canonical و Issue #1 را بررسی کنید.
3. قبل از هر تصمیم درباره حذف، جایگزینی، انتقال یا supersede کردن اسناد، ASAMES-CORPUS-GATE-001 و manifest را اجرا/بازبینی کنید.
4. دامنه را مطابق مدل «یک شرکت اصلی با مأموریت تفویض‌شده، چند پروژه و چند ذی‌نفع» تفسیر کنید.
5. برای پژوهش علمی و تولید دانش از RSP-1.1.0 و برای sprint پیاده‌سازی نرم‌افزار از PSP-1.0 استفاده کنید؛ این دو پروتکل مستقل‌اند.
6. تصمیم‌ها، منابع، نسخه‌ها، شواهد، hashها، آزمون‌ها و وضعیت واقعی را در مخزن ثبت کنید.
7. در هر خروجی، وضعیت DISCOVERED، RESEARCHED، PROPOSED، APPROVED، IMPLEMENTED، TESTED، VERIFIED و ACCEPTED را جدا نگه دارید.

## مرجعیت و ضدانحراف

- منشور حاضر بر هر تعریف متعارض تاریخی مقدم است.
- Issue #1 تنها issue مرجع مأموریت است؛ issue موازی نسازید.
- شرکت اصلی یک client/engagement سطح سازمانی است؛ investor، landowner، industrial consumer، developer، EPC، supplier، lender، authority، grid operator و O&M provider نقش‌های زمینه‌ای در پروژه‌ها هستند.
- CRM، فرم مشتری، pipeline فروش یا داشبورد به‌تنهایی تعریف SPARK نیست.
- هیچ screen یا calculator مستقل از domain contract، واحدها، فرض‌ها، شواهد و workflow مربوط ساخته نشود.
- هیچ قانون یا تعرفه ایران بدون سند اولیه، تاریخ اثر و applicability معتبر به‌عنوان rule جاری یا مقدار پیش‌فرض محاسبات استفاده نشود.
- نزدیکی به شبکه، ظرفیت اتصال را اثبات نمی‌کند؛ تناسب منبع، دسترس‌پذیری زمین را اثبات نمی‌کند.
- CI موفق، deployment وب، research report یا source code به‌تنهایی محصول را ACCEPTED نمی‌کند.

## baseline فنی مصوب

ADR-SPARK-011: Android با Kotlin/Jetpack Compose/Room؛ Web با TypeScript/React/Vite/IndexedDB/Service Worker؛ قراردادهای JSON نسخه‌دار و آزمون‌های conformance. GIS و قابلیت‌های آفلاین مکانی تا ارائه prototype و شواهد، مشروط باقی می‌مانند.

SPARK باید مستقل اجرا شود و GAOE فقط محیط حاکمیتی توسعه و شواهد است، نه وابستگی اجباری runtime.

## نقاط توقف

اجرای پژوهش و تغییرات غیرمخرب در محدوده مجوز ادامه می‌یابد. ادغام PR، انتشار release، حذف branch یا داده، تغییر مجوز/امنیت repository، deployment حساس و هر اقدام برگشت‌ناپذیر تابع مجوز و مرزهای تأیید مالک است. در صورت ابهام صرفاً تصمیم مالک یا مانع واقعی مطرح شود؛ پرسش‌های روتین ایجاد نشود.
