export type NavLinkItem = {
  to: string;
  en: string;
  fa: string;
  end: boolean;
};

export const NAV_LINKS: readonly NavLinkItem[] = [
  { to: "/", en: "Home", fa: "خانه", end: true },
  { to: "/projects", en: "Projects", fa: "پروژه‌ها", end: false },
  { to: "/about", en: "About", fa: "درباره", end: false },
  { to: "/contact", en: "Contact", fa: "ارتباط", end: false },
];

export const NAV_SCROLL_OFFSET = 40;
