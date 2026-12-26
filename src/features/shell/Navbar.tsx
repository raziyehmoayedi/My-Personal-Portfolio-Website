
import { useEffect, useState } from "react";
import { copy, profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import "./Navbar.css";
const links = [
  "about",
  "experience",
  "projects",
  "skills",
  "learning",
  "contact",
] as const;

export function Navbar() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const sections = ["hero", ...links]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.2, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const switchLanguage = () => {
    setLang(lang === "en" ? "fa" : "en");
  };

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`signature-header ${
        scrolled ? "is-scrolled" : ""
      }`}
      dir={lang === "fa" ? "rtl" : "ltr"}
    >
      <div className="signature-header__glow" />

      <nav className="signature-nav">
        {/* Brand */}
        <a
          href="#hero"
          className="signature-brand"
          onClick={closeMenu}
          aria-label={profile.name[lang]}
        >
          <span className="signature-brand__logo">
            <img
              src="/brand/logo-lockup.png"
              alt=""
            />
          </span>
          <span className="signature-brand__name">
            {profile.name[lang]}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="signature-links">
          {links.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className={`signature-link ${
                active === key ? "active" : ""
              }`}
            >
              {copy.nav[key][lang]}
              <span className="signature-link__indicator" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="signature-actions">
          <span className="signature-status">
            <span className="signature-status__dot" />
            <span>
              {lang === "fa" ? "آماده همکاری" : "Available for work"}
            </span>
          </span>

          <button
            type="button"
            className="signature-language"
            onClick={switchLanguage}
            aria-label="Switch language"
          >
            <span>{lang === "en" ? "FA" : "EN"}</span>
            <span className="signature-language__arrow">↗</span>
          </button>

          <button
            type="button"
            className="signature-menu-button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            <span className={open ? "open" : ""} />
            <span className={open ? "open" : ""} />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`signature-mobile ${
          open ? "is-open" : ""
        }`}
        aria-hidden={!open}
      >
        <div className="signature-mobile__inner">
          <span className="signature-mobile__caption">
            NAVIGATION / 00{links.length}
          </span>

          {links.map((key, index) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={closeMenu}
              tabIndex={open ? 0 : -1}
              className={
                active === key ? "active" : ""
              }
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {copy.nav[key][lang]}
              <span className="mobile-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
