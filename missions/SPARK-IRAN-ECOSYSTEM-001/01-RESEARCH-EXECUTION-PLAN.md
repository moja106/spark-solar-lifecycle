# SPARK-IRAN-ECOSYSTEM-001 — برنامه مرجع اجرای پژوهش

**Revision:** 2.0.0  
**Status:** ACTIVE — پژوهش کامل نشده است  
**Market priority:** Iran  
**Parent:** 00-MISSION-CHARTER.md

## 1. هدف

این برنامه، پژوهش جامع و قابل ردیابی R01–R11 را به دانش حرفه‌ای، requirement، مدل داده، specification محاسبات، workflow، آزمون و deliverable تبدیل می‌کند. پژوهش نباید به تولید خلاصه یا جمع‌آوری لینک محدود شود.

## 2. پروتکل اجرا

- RSP-1.1.0 برای پژوهش علمی و تولید دانش؛ چهار بخش discovery، architecture، production و validation.
- PSP-1.0 برای sprint پیاده‌سازی نرم‌افزار؛ مراحل CORE، SHELL، INTEGRATION TESTING — CORE IN SHELL، FINAL INTEGRATION & DELIVERY.
- Sprint Record و Handover Package خروجی Stage 4 در PSP هستند، نه stage پنجم.
- هر ادعا باید claim ID، ناشر، URL/شناسه سند، تاریخ انتشار/اثر/دسترسی، jurisdiction، applicability، evidence grade، محدودیت و ارتباط با requirement/decision داشته باشد.
- A: سند اولیه authoritative و مستقلاً بررسی‌شده؛ B: منبع اولیه معتبر یا secondary authoritative؛ C: ثانویه/ناقص؛ D: ضعیف/تأییدنشده؛ X: مردود/نامعتبر/منسوخ.
- منابع متعارض حفظ و resolution مستند شود. lead کشف‌شده به verified تبدیل نشود.
- هیچ نرخ، تعرفه، قانون، threshold فنی، قیمت یا yield بدون منبع و applicability معتبر وارد default تولیدی نمی‌شود.

## 3. Workstreams

### R01 — بازار و مدل کسب‌وکار
ظرفیت نصب‌شده و در حال توسعه، تولید، تقاضا، جغرافیا، بازیگران، رقبا، زنجیره ارزش، بخش مصرف‌کننده، سیاست و مسیر تجاری. خروجی: dataset نسخه‌دار، market map، opportunity intelligence و commercialization routes.

### R02 — زمین، منبع و GIS
GHI/DNI/DHI، اقلیم، توپوگرافی، parcel، کاربری زمین، محیط زیست، راه، پست و شبکه. برای هر layer: ناشر، پوشش، رزولوشن، vintage، CRS، روش، اعتبار، مجوز، دسترسی، offline suitability و gap. خروجی: layer catalogue و روش غربالگری با exclusions قابل توضیح.

### R03 — مهندسی و طراحی
PV/CSP/BESS/hybrid، module/inverter، structure، DC/AC، electrical، grid interface، energy yield، losses، degradation، reliability، water و O&M. هر مدل باید equation/method، units، boundary conditions، assumptions، uncertainty، version، reference vectors و limitations داشته باشد.

### R04 — اقتصاد و مالی
CAPEX/OPEX، درآمد و قرارداد، cash flow پروژه/equity، NPV، IRR، LCOE، DSCR، finance، tax، insurance، FX، inflation، degradation، replacement، residual value، working capital و sensitivity. مدل پروژه و equity جدا؛ nominal/real و IRR/toman صریح؛ مدل screening را bankable معرفی نکنید.

### R05 — حقوق و مقررات ایران
قانون، آیین‌نامه، بخشنامه، tariff، grid code، permit، نهاد، قرارداد، تعهد و تاریخ اثر. اصل سند صادرشده، اصلاحات، نسخ، پیوست‌ها، applicability و مسئولیت نهادی بررسی شود. خروجی: regulatory corpus نسخه‌دار و workflow مجوزها.

### R06 — تأمین و زنجیره عرضه
سازنده، محصول، datasheet، استاندارد، certificate، warranty، local availability، قیمت/تاریخ، ارز، واردات، حمل، گمرک، RFQ، tender و bid evaluation. ادعای فروشنده با سند مستقل تفکیک شود.

### R07 — مأموریت شرکت اصلی
mandate، scope، delegated authority، مسئولیت، proposal، negotiation، contract، service level، حق‌الزحمه، طرف‌های تجاری و stakeholder relationship. مدل یک engagement اصلی و چند پروژه/قرارداد/ذی‌نفع است، نه چند مشتری مستقل.

### R08 — توسعه، EPC و ساخت
WBS، engineering coordination، procurement، schedule، cost، contract administration، QA/QC، HSE، claims، variations، progress و handover. خروجی: project controls و evidence-backed work packages.

### R09 — commissioning، O&M و دارایی
آزمون و grid synchronization، acceptance، telemetry، meter، generation، availability، performance، maintenance، incident، spare، warranty، repowering، decommissioning و recycling. خروجی: asset register، operational records و lifecycle decision support.

### R10 — دانش و اسناد
taxonomy، source registry، document/version، search، Persian tokenization، license، checksum، retention، provenance، update cadence، knowledge gap و contradiction. خروجی: دانش آفلاین، جست‌وجو و پیوند evidence با claims و product capabilities.

### R11 — میزکار مشاوره و deliverables
due diligence، feasibility، engineering assessment، investment memo، regulatory report، procurement evaluation، EPC/project controls، commissioning dossier، asset report و executive report. خروجی باید فارسی‌محور، traceable، قابل بازتولید و قابل export باشد.

## 4. بلوغ دانش

برای هر حوزه و زیرحوزه: taxonomy، learning outcomes، prerequisite graph، competency levels (introductory / working / applied / advanced)، reading path، primary references، worked examples، practical exercises، self-assessment، gap register و ارتباط با product requirements. مسیر یادگیری باید از مبانی تا تحلیل تخصصی و تصمیم حرفه‌ای پیش برود.

## 5. ترتیب پژوهش

1. Corpus gate و تثبیت authority.
2. نقش‌ها، mandate، lifecycle و decision rights.
3. نقشه بازار و زنجیره ارزش ایران.
4. corpus حقوقی/مقرراتی و مدل‌های تجاری.
5. داده زمین/منبع/GIS و شبکه.
6. مهندسی و مدل‌های yield.
7. اقتصاد، مالی و حساسیت.
8. تأمین، EPC، commissioning و O&M.
9. taxonomy و برنامه بلوغ دانش.
10. traceability از یافته تا requirements، architecture، implementation و test.
11. validation مستقل و به‌روزرسانی منابع متغیر.

## 6. خروجی اجباری هر بسته پژوهشی

Research question، روش، corpus و manifest، claim/evidence register، تحلیل و synthesis، اختلاف‌ها و gaps، نتیجه و حدود اعتبار، پیشنهادهای قابل تصمیم، پیوند requirement/ADR، learning material و تمرین، و handover package با version و SHA-256.

## 7. مرز پذیرش

پژوهش تا زمانی که منبع، تاریخ، applicability، روش و محدودیت‌ها بررسی نشده، VERIFIED نیست. research report به‌تنهایی مدل یا محصول را قبول‌شده نمی‌کند. تکمیل R01–R11 و پذیرش دانش، outcome مستقل از software implementation است.
