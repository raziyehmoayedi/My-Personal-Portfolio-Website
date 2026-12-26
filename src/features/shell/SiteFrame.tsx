import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { useGlassLighting } from "../../theme/glass.biz";
import { ThemeToggle } from "../../theme/ThemeToggle.view";
import { useSiteChrome } from "./shell.biz";
import { NAV_LINKS } from "./shell.model";
import "./Navbar.css";

export function SiteFrame({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const { open, setOpen, scrolled } = useSiteChrome();
  useGlassLighting();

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
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `signature-link${isActive ? " active" : ""}`}>
                {lang === "fa" ? link.fa : link.en}
                <span className="signature-link__indicator" />
              </NavLink>
            ))}
          </div>
          <div className="signature-actions">
            <ThemeToggle />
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
            {NAV_LINKS.map((link) => (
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
