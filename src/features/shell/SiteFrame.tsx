import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import "./Navbar.css";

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
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site">
      <header className={scrolled ? "signature-header is-scrolled" : "signature-header"}>
        <nav className="signature-nav">
          <NavLink to="/" className="signature-brand" end aria-label="raziyeh moayedi">
            <span className="signature-brand__logo">
              <img src="/brand/logo-lockup.png" alt="" />
            </span>
          </NavLink>
          <div className="signature-links">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `signature-link${isActive ? " active" : ""}`}>
                {lang === "fa" ? link.fa : link.en}
                <span className="signature-link__indicator" />
              </NavLink>
            ))}
          </div>
          <div className="signature-actions">
            <div className="signature-language">
              <button type="button" className={lang === "fa" ? "on" : ""} onClick={() => setLang("fa")}>
                FA
              </button>
              <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
                EN
              </button>
            </div>
            <button type="button" className="signature-menu-button" aria-expanded={open} aria-label={lang === "fa" ? "منو" : "Menu"} onClick={() => setOpen((v) => !v)}>
              <span className={open ? "open" : ""} />
              <span className={open ? "open" : ""} />
            </button>
          </div>
        </nav>
        <div className={open ? "signature-mobile is-open" : "signature-mobile"}>
          <div className="signature-mobile__inner">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? "active" : "")}>
                {lang === "fa" ? link.fa : link.en}
              </NavLink>
            ))}
          </div>
        </div>
      </header>
      {children}
      <footer className="site-foot">
        <img className="brand-logo" src="/brand/logo-lockup.png" alt="" />
        <p>© {new Date().getFullYear()} {profile.name[lang]}</p>
      </footer>
    </div>
  );
}
