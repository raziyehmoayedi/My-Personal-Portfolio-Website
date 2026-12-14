import { useState } from "react";
import { copy, profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";

const links = ["about", "experience", "projects", "skills", "learning", "contact"] as const;

export function Navbar() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#07101c]/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <a href="#hero" className="flex items-center gap-2 text-sm font-semibold tracking-wide text-teal-100">
          <img src="/logo.svg" alt="" width={28} height={28} />
          {profile.name[lang]}
        </a>
        <ul className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          {links.map((k) => (
            <li key={k}>
              <a className="hover:text-teal-200" href={`#${k}`}>
                {copy.nav[k][lang]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full border border-teal-300/30 px-3 py-1 text-xs text-teal-100"
            onClick={() => setLang(lang === "en" ? "fa" : "en")}
            aria-label="Switch language"
          >
            {lang === "en" ? "FA" : "EN"}
          </button>
          <button type="button" className="md:hidden text-teal-100 text-sm" onClick={() => setOpen((v) => !v)}>
            {open ? "×" : "☰"}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="space-y-2 border-t border-white/5 px-5 py-4 text-sm text-slate-200 md:hidden">
          {links.map((k) => (
            <li key={k}>
              <a href={`#${k}`} onClick={() => setOpen(false)}>
                {copy.nav[k][lang]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
