# Project Architecture — Phase 2

**تاریخ:** 12 December 2026  
**وضعیت:** برنامه فنی. اپلیکیشن هنوز scaffold نشده است.

## محیط فعلی

| ابزار | نسخه / وضعیت |
|--------|----------------|
| Node | v22.23.4 |
| npm | 10.9.9 |
| pnpm / yarn | نصب است؛ برای این پروژه **npm + Vite** تا وابستگی کمتر به ابزار اضافه |
| Git | 2.54.0 |
| Python | نصب نیست (برای بیلد لازم نیست) |

محدودیت خاصی برای React/Vite/Tailwind دیده نشد.

## هویت قفل‌شده (ورودی محصول)

- نام: راضیه مؤیدی / Raziyeh Moayedi
- Hero: `Frontend Developer | Developing Full-Stack Skills | Developing Product Manager Skills`
- تم: Dark only، Navy + Cyan، سینمایی
- شخصیت Hero: انیمیشنی با **کت قرمز**؛ لباس Navy جدا لازم نیست
- پروژه‌های نمایشی: سلامت، سپه (کارت جدا)، Novin، SunAgger، Biman
- خارج از All Projects: farm.rahbaan.ir
- محتوا: TypeScript data از فایل‌های `portfolio-source` / همین پوشه‌ها؛ بدون آمار ساختگی

## Stack پیشنهادی (نسخه اول، بدون Backend)

| لایه | انتخاب | دلیل |
|------|--------|------|
| UI | React 19 + TypeScript + Vite | هم‌راستا با مهارت رزومه؛ سریع؛ مناسب one-page |
| استایل | Tailwind CSS + CSS variables (design tokens) | Dark navy/cyan؛ RTL/LTR با `dir` روی `html` |
| محتوا | فایل‌های `src/content/*.ts` | جدا از کامپوننت؛ FA/EN در یک مدل |
| زبان | Context سبک (`LanguageProvider`) | بدون i18next در نسخه اول |
| حرکت UI | `motion` (Framer) فقط برای سکشن/کارت | کنترل‌شده؛ احترام به `prefers-reduced-motion` |
| ۳D | `@react-three/fiber` + `three` + `@react-three/drei`، **lazy** | فقط Hero؛ در موبایل/reduced-motion fallback تصویر |
| اسکرول | CSS `scroll-margin` + navbar anchor؛ Lenis فقط اگر smooth واقعی لازم شد | فعلاً بدون Lenis |
| آیکن | `lucide-react` | سبک |
| مسیر | One page؛ بدون React Router در نسخه ۱ | بخش‌ها با `id` |
| تصاویر | فایل در `public/` + lazy `loading` | ماک تا اسکرین واقعی |
| SEO | `index.html` meta + JSON-LD Person | Open Graph ساده |

نصب نمی‌شود مگر با نیاز مشخص: Next.js، i18next، Redux، MUI، Lenis، فیزیک سه‌بعدی سنگین، backend.

## شخصیت سه‌بعدی — تصمیم فنی (هنوز اجرا نشده)

هدف: شخصیت زن نیمه‌واقع‌گرا با کت قرمز، ژست نشسته/دست‌روی‌هم، شباهت به پرتره‌ها، واکنش سبک به ماوس و اسکرول.

گزینه‌ها:

| روش | کیفیت/شباهت | حجم | انیمیشن | حکم |
|------|-------------|------|---------|------|
| عکس ثابت به‌جای ۳D | بالا برای چهره | کم | هیچ | فقط fallback؛ ادعا نمی‌شود ۳D است |
| PNGهای `animation-*` | سبک کارتونی | کم | محدود | مرجع سبک، نه مدل نهایی |
| تولید GLB از پرتره (Meshy/Tripo و مشابه) سپس R3F | متوسط؛ نیاز به اصلاح کت قرمز | متوسط | Rig در صورت خروجی مناسب | **مسیر اصلی Phase 5** اگر مدل قابل قبول شود |
| مدل آماده generic زن | ضعیف در شباهت | متوسط | خوب | رد؛ شباهت اولویت است |
| Spline جدا | سریع | وابسته به embed | متوسط | رد برای نسخه ۱ (قفل vendor + وزن) |

تا وقتی GLB واقعی در ریپو نباشد، Hero از پرتره استودیو + لایه motion استفاده می‌کند و صحنه Three فقط بعد از دارایی مدل فعال می‌شود.

## معماری پوشه (پس از scaffold)

پروژه وب روی **همین workspace** ساخته می‌شود؛ پوشه‌های محتوا حفظ می‌شوند.

```
src/
  app/                 # providers, App shell
  content/             # profile, experience, projects, skills, contact (FA/EN)
  design-system/       # tokens, Button, Card, Modal, Navbar, Input
  features/
    intro/
    hero/              # 3D lazy + fallback
    about/
    experience/
    projects/
    skills/
    learning/
    philosophy/
    stats/             # فقط آمار تأییدشده؛ در غیر این صورت مخفی یا «در حال تکمیل»
    interests/
    contact/
    footer/
  i18n/
  shared/
public/
  resumes/
  images/
  models/              # خالی تا GLB
docs/
profile/ resume/ projects/ ...   # منبع حقیقت محتوا
```

Feature-based: هر بخش UI داده را از `content` می‌گیرد، نه از متن هاردکد.

## برنامه اجرا

| فاز | کار | معیار اتمام |
|------|------|-------------|
| 3 | Vite + Tailwind + tokens + Navbar/Button/Card/Modal | تم Dark navy/cyan؛ RTL آزمایشی |
| 4 | اسکلت ۱۳ بخش one-page | اسکرول و nav کار کند؛ محتوا از `content/` |
| 5 | ۳D کت قرمز + motion؛ fallback موبایل | بدون افت شدید FPS؛ بدون ادعای مدل اگر GLB نیست |
| 6 | اتصال تصاویر ماک/واقعی و PDF رزومه | دانلود FA/EN |
| 7 | سوییچ زبان کامل | بدون متن مخلوط ناخواسته |
| 8 | QA: tsc, build, a11y, contrast | بدون error بیلد |
| 9 | پیشنهاد دامنه/هاست (ایران + خارج) | بدون خرید تا تأیید |
| 10 | README و راهنماها | هم‌تراز کد |

## آمار و بخش‌های خالی

- Statistics: تا عدد تأییدشده نیاید، بخش یا خالی حرفه‌ای می‌ماند یا حذف موقت — عدد ساخته نمی‌شود.
- Contact form: نسخه ۱ بدون backend؛ `mailto:` یا فرم ظاهری + راهنمای اتصال بعدی.

## گام بعدی

Phase 3: Design System روی Vite. بعد از تأیید همین سند شروع می‌شود.
