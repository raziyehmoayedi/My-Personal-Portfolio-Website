import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";

const links = [
  { to: "/", en: "Home", fa: "خانه", end: true },
  { to: "/projects", en: "Projects", fa: "پروژه‌ها", end: false },
  { to: "/about", en: "About", fa: "درباره", end: false },
  { to: "/contact", en: "Contact", fa: "ارتباط", end: false },
] as const;

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <div className="site">
      <header className="site-nav">
        <NavLink to="/" className="brand" end>
          <span className="mark">RM</span>
          {profile.name[lang]}
        </NavLink>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-label={lang === "fa" ? "منو" : "Menu"} onClick={() => setOpen((v) => !v)}>
          {open ? "×" : "☰"}
        </button>
        <nav className={open ? "is-open" : ""}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? "is-active" : "")}>
              {lang === "fa" ? link.fa : link.en}
            </NavLink>
          ))}
        </nav>
        <div className="lang-switch">
          <button type="button" className={lang === "fa" ? "on" : ""} onClick={() => setLang("fa")}>
            FA
          </button>
          <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
            EN
          </button>
        </div>
      </header>
      {children}
      <footer className="site-foot">
        © {new Date().getFullYear()} {profile.name[lang]}
      </footer>
    </div>
  );
}
