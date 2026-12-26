import type { Localized } from "./site";

export type DeviceKind = "phone" | "desktop" | "thumb";

export type Project = {
  slug: string;
  featured: boolean;
  /** Case-study page. Other listed projects use a quick-view modal. */
  caseStudy?: boolean;
  /** Omitted from the public site. Rahbaan stays in source only. */
  listed?: boolean;
  device: DeviceKind;
  title: Localized;
  summary: Localized;
  context?: Localized;
  role: Localized;
  roleConfirmed: boolean;
  features?: Localized[];
  tech?: string[];
  images: string[];
};

const p = (folder: string, file: string) => `/images/projects/${folder}/${file}`;

export const projects: Project[] = [
  {
    slug: "iran-health",
    featured: true,
    caseStudy: true,
    device: "phone",
    title: { fa: "پرتال شهروندی بیمه سلامت", en: "Iran Health Insurance Citizen Portal" },
    summary: {
      fa: "رابط شهروندی را از صفر با React ساختم؛ موبایل اول بود و خروجی اندروید هم داشت. جستجوی مرکز، پرونده و بستری از همین پنل رد می‌شود.",
      en: "I built the citizen frontend from scratch in React, mobile-first, with an Android APK. Center search, records, and inpatient files live in this panel.",
    },
    context: {
      fa: "در رزومه این کار در یک خط با پنل ملت و سپه آمده. اینجا کارت جداست، چون محصول جداست.",
      en: "The resume lists this on one line with Mellat and Sepah. It is a separate product, so it is a separate card.",
    },
    role: { fa: "فرانت‌اند — طراحی و توسعه از صفر", en: "Frontend — designed and built from scratch" },
    roleConfirmed: true,
    features: [
      { fa: "رویکرد Mobile-First", en: "Mobile-first layout" },
      { fa: "ساختار MVC", en: "MVC structure" },
      { fa: "خروجی Android APK", en: "Android APK build" },
    ],
    tech: ["React", "Mobile-First", "MVC"],
    images: [
      p("پنل شهروندی بیمه سلامت", "پنل شهروندی بیمه سلامت.png"),
      p("پنل شهروندی بیمه سلامت", "جستجوی مراکز - پنل شهروندی بیمه سلامت.png"),
      p("پنل شهروندی بیمه سلامت", "پرونده های بستری -پنل شهروندی بیمه سلامت.png"),
      p("پنل شهروندی بیمه سلامت", "پنل شهروندی بیمه سلامت - پرونده ها.png"),
    ],
  },
  {
    slug: "mellat-citizen",
    featured: true,
    caseStudy: true,
    device: "phone",
    title: { fa: "پنل شهروندی بانک ملت", en: "Bank Mellat Citizen Panel" },
    summary: {
      fa: "همان خانوادهٔ پرتال‌های شهروندی: ورود، خانه، جستجوی مراکز و پروفایل. قاب صفحه موبایل است و اسکرول داخل گوشی صفحهٔ بلند را نشان می‌دهد.",
      en: "The same citizen-portal family: login, home, center search, and profile. The UI is phone-shaped, so the detail page scrolls inside a phone frame.",
    },
    role: { fa: "فرانت‌اند — طراحی و توسعه از صفر", en: "Frontend — designed and built from scratch" },
    roleConfirmed: true,
    tech: ["React", "Mobile-First", "MVC"],
    images: [
      p("پنل شهروندی بانک ملت", "home-page.png"),
      p("پنل شهروندی بانک ملت", "login.png"),
      p("پنل شهروندی بانک ملت", "CentersSearch-page.png"),
      p("پنل شهروندی بانک ملت", "sideBar.png"),
      p("پنل شهروندی بانک ملت", "پنل شهروندی بانک ملت -profile.png"),
    ],
  },
  {
    slug: "bank-sepah",
    featured: true,
    caseStudy: true,
    device: "desktop",
    title: { fa: "پنل شهروندی سپه", en: "Bank Sepah Citizen Panel" },
    summary: {
      fa: "نسخهٔ سپه را جدا نشان می‌دهم. نقشه، جستجوی مرکز، درخواست و هزینه روی چیدمان عریض نشسته‌اند، پس قاب دسکتاپ درست‌تر از گوشی است.",
      en: "Sepah is its own product. Map, center search, requests, and costs sit on a wide layout, so the frame is a desktop, not a phone.",
    },
    role: { fa: "فرانت‌اند — طراحی و توسعه از صفر", en: "Frontend — designed and built from scratch" },
    roleConfirmed: true,
    tech: ["React", "Mobile-First", "MVC"],
    images: [
      p("پنل شهروندی سپه", "map.png"),
      p("پنل شهروندی سپه", "search-center.png"),
      p("پنل شهروندی سپه", "req.png"),
      p("پنل شهروندی سپه", "cost-req.png"),
    ],
  },
  {
    slug: "sunagger",
    featured: true,
    caseStudy: true,
    device: "desktop",
    title: { fa: "SunAgger", en: "SunAgger" },
    summary: {
      fa: "ابزاری شبیه Postman برای دیدن، مستند کردن و صدا زدن API. روی دسکتاپ، موبایل، تبلت و تلویزیون هوشمند کار می‌کند.",
      en: "A Postman-like tool for browsing, documenting, and calling APIs, built for desktop, mobile, tablet, and smart TV.",
    },
    role: { fa: "فرانت‌اند — طراحی و توسعه", en: "Frontend — designed and developed" },
    roleConfirmed: true,
    features: [
      { fa: "فهرست و جزئیات API", en: "API list and detail" },
      { fa: "چندسکویی: دسکتاپ، موبایل، تبلت، Smart TV", en: "Desktop, mobile, tablet, and smart TV" },
    ],
    tech: ["React"],
    images: [
      p("sunagger", "sunagger-home.png"),
      p("sunagger", "sunagger-apis.png"),
      p("sunagger", "sunagger-view-api.png"),
    ],
  },
  {
    slug: "rahbaan",
    featured: false,
    listed: false,
    device: "desktop",
    title: { fa: "سامانه کشاورزی هوشمند رهبان", en: "Rahbaan Smart Agriculture" },
    summary: {
      fa: "سامانه کشاورزی هوشمند رهبان. نمای واقعی محصول روی چیدمان دسکتاپ.",
      en: "Rahbaan, a smart agriculture system. This is a real product view on a desktop layout.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("سامانه کشاورزی هوشمند رهبان", "سامانه کشاورزی هوشمند رهبان.png")],
  },
  {
    slug: "novin",
    featured: true,
    caseStudy: true,
    device: "thumb",
    title: { fa: "سامانه ملی نسخه‌نویسی الکترونیک بیمه سلامت", en: "National Electronic Prescription (NRX)" },
    summary: {
      fa: "همان «نسخه الکترونیک نوین» رزومه: روی فرانت یکی از پروژه‌های بزرگ ملی سلامت کار کردم؛ باگ گرفتم و عملکرد را بهتر کردم. تصویری که الان هست بندانگشتی اسلاید است، نه صفحهٔ تمام‌قد.",
      en: "This is the resume’s Novin electronic prescription system. I worked on the frontend of a large national health product: bug fixes and performance. The current image is a slide thumbnail, not a full-page capture.",
    },
    role: { fa: "فرانت‌اند — مشارکت، رفع باگ، بهبود عملکرد", en: "Frontend — contribution, bug fixes, performance" },
    roleConfirmed: true,
    tech: ["React"],
    images: [p("سامانه ملی نسخه‌نویسی الکترونیک بیمه سلامت", "ProjectsFrame5.webp")],
  },
  {
    slug: "avihang-school",
    featured: false,
    device: "desktop",
    title: { fa: "سایت آموزشگاه آویهنگ", en: "Avihang School Website" },
    summary: {
      fa: "صفحهٔ بلند آموزشگاه. در جزئیات، مانیتور ثابت می‌ماند و خود صفحه داخل قاب اسکرول می‌شود.",
      en: "A long school landing page. On the detail view the monitor stays still and the page scrolls inside the screen.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("سایت آموزشگاه آویهنگ", "سایت آموزشگاه آویهنگ.png")],
  },
  {
    slug: "mellat-partners",
    featured: false,
    device: "desktop",
    title: { fa: "سامانه مدیریت شرکای کاری بانک ملت", en: "Mellat Insurance Partner Management" },
    summary: {
      fa: "داشبورد مدیریت شریک کاری و فرم ثبت همکار.",
      en: "Partner-management dashboard and the colleague registration form.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [
      p("سامانه مدیریت شرکای کاری بانک بیمه بانک ملت", "داشبورد- مدیریت شریک کاری بانک ملت.png"),
      p("سامانه مدیریت شرکای کاری بانک بیمه بانک ملت", "پروفایل شریک کاری-  ثبت همکار.png"),
    ],
  },
  {
    slug: "health-badge",
    featured: false,
    device: "desktop",
    title: { fa: "سامانه مدیریت نشان سازمان بیمه سلامت", en: "Health Insurance Badge Management" },
    summary: {
      fa: "نمای کارپوشهٔ صفحهٔ اصلی سامانهٔ نشان.",
      en: "The inbox view of the badge-management home screen.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("سامانه مدیریت نشان سازمان بیمه سلامت", "صفحه اصلی - view کارپوشه.png")],
  },
  {
    slug: "paresh-site",
    featured: false,
    device: "thumb",
    title: { fa: "سایت نوین‌اندیشان پرش ماندگار", en: "Paresh Company Website" },
    summary: {
      fa: "سایت شرکت. فایل فعلی باریک است و برای قاب تمام‌صفحه کافی نیست.",
      en: "The company site. The current file is too narrow for a full device frame.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("طراحی و توسعه سایت شرکت نوین اندیشان پرش ماندگار", "سایت شرکت نوین اندیشان پرش ماندگار.png")],
  },
  {
    slug: "mana-invoice",
    featured: false,
    device: "thumb",
    title: { fa: "صورتحساب الکترونیکی مانا", en: "MANA Electronic Tax Invoice" },
    summary: {
      fa: "سامانهٔ ارسال صورتحساب. فعلاً فقط نمای اسلاید موجود است.",
      en: "Electronic invoice submission. Only a slide thumbnail is available so far.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("سامانه مدیریت و ارسال صورتحساب الکترونیکی مانا", "ProjectsFrame1.webp")],
  },
  {
    slug: "mana-site",
    featured: false,
    device: "thumb",
    title: { fa: "وب‌سایت معتمد مالیاتی مانا", en: "MANA Corporate Website" },
    summary: {
      fa: "وب‌سایت مانا. تصویر فعلی بندانگشتی اسلاید است.",
      en: "The MANA website. The current image is a slide thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("طراحی و توسعه وب‌سایت معتمد مالیاتی مانا", "ProjectsFrame2.webp")],
  },
  {
    slug: "peyman",
    featured: false,
    device: "thumb",
    title: { fa: "پلتفرم حسابداری پیمان", en: "Peyman Accounting Platform" },
    summary: {
      fa: "حسابداری و مدیریت مالی یکپارچهٔ پیمان. تصویر فعلی بندانگشتی است.",
      en: "Peyman’s integrated accounting and finance platform. The current image is a thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("پلتفرم یکپارچه حسابداری و مدیریت مالی پیمان", "ProjectsFrame9.webp")],
  },
  {
    slug: "ppp",
    featured: false,
    device: "thumb",
    title: { fa: "پرتال مشارکت عمومی و خصوصی", en: "Public–Private Partnership Portal" },
    summary: {
      fa: "پرتال PPP. تصویر فعلی بندانگشتی اسلاید است.",
      en: "The PPP portal. The current image is a slide thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("پرتال مشارکت عمومی و خصوصی", "ProjectsFrame4.webp")],
  },
  {
    slug: "gas-workflow",
    featured: false,
    device: "thumb",
    title: { fa: "بازطراحی فرآیندهای شرکت گاز", en: "Gas Company Workflow Redesign" },
    summary: {
      fa: "بازطراحی سامانهٔ مدیریت فرآیند. تصویر فعلی بندانگشتی است.",
      en: "Workflow system redesign. The current image is a thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("بازطراحی سامانه مدیریت فرآیندهای شرکت گاز", "ProjectsFrame8.webp")],
  },
  {
    slug: "avihang-tech",
    featured: false,
    device: "thumb",
    title: { fa: "وب‌سایت فناورانه آویهنگ", en: "Avihang Technology Website" },
    summary: {
      fa: "سایت فناورانهٔ آویهنگ، جدا از سایت آموزشگاه. تصویر فعلی بندانگشتی است.",
      en: "Avihang’s technology site, separate from the school site. The current image is a thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("طراحی و توسعه وب‌سایت فناورانه آویهنگ", "ProjectsFrame11.webp")],
  },
  {
    slug: "azaralborz",
    featured: false,
    device: "thumb",
    title: { fa: "وب‌سایت آذرالبرز کاسپین", en: "Azaralborz Caspian Website" },
    summary: {
      fa: "وب‌سایت تخصصی آذرالبرز کاسپین. تصویر فعلی بندانگشتی است.",
      en: "The Azaralborz Caspian website. The current image is a thumbnail.",
    },
    role: { fa: "فرانت‌اند دولوپر", en: "Frontend developer" },
    roleConfirmed: true,
    images: [p("طراحی و توسعه وب‌سایت تخصصی آذرالبرز کاسپین", "ProjectsFrame10.webp")],
  },
  {
    slug: "biman",
    featured: false,
    device: "thumb",
    title: { fa: "سامانه‌های سازمانی بیمان", en: "Biman Enterprise Systems" },
    summary: {
      fa: "مشارکت در فرانت اپلیکیشن‌های حسابداری، مالیات، حقوق و بیمه. اسکرین‌شات جداگانه‌ای در پوشهٔ پروژه نیست.",
      en: "Frontend contribution on accounting, tax, payroll, and insurance apps. No separate screenshot is in the project folder.",
    },
    role: { fa: "فرانت‌اند — مشارکت", en: "Frontend — contribution" },
    roleConfirmed: true,
    tech: ["React"],
    images: [],
  },
];

const aliases: Record<string, string> = {
  "health-citizen": "iran-health",
  "sepah-citizen": "bank-sepah",
  nrx: "novin",
};

export const publicProjects = projects.filter((item) => item.listed !== false);
export const featuredProjects = publicProjects.filter((item) => item.featured);
export const caseStudies = publicProjects.filter((item) => item.caseStudy);

export function projectBySlug(slug: string) {
  const id = aliases[slug] ?? slug;
  return publicProjects.find((item) => item.slug === id);
}
