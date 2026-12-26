import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { copy, profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

const links = ["about", "experience", "projects", "contact"] as const;

export function HeroStage() {
  const { lang, setLang } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const box = wrap.current;
      const el = inner.current;
      if (!box || !el) return;
      const r = box.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const pad = 150;
      const near = Math.abs(cx - e.clientX) < r.width / 2 + pad && Math.abs(cy - e.clientY) < r.height / 2 + pad;
      if (near) {
        el.style.transition = "transform 0.3s ease-out";
        const x = (e.clientX - cx) / 3;
        const y = (e.clientY - cy) / 3;
        const rx = ((e.clientY - cy) / r.height) * -8;
        const ry = ((e.clientX - cx) / r.width) * 10;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      } else {
        el.style.transition = "transform 0.6s ease-in-out";
        el.style.transform = "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)";
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="jack-hero" id="hero">
      <FadeIn y={-20}>
        <nav className="jack-nav">
          {links.map((id) =>
            id === "projects" ? (
              <Link key={id} to="/projects">
                {copy.nav.projects[lang]}
              </Link>
            ) : (
              <a key={id} href={`#${id}`}>
                {copy.nav[id][lang]}
              </a>
            ),
          )}
          <button type="button" onClick={() => setLang(lang === "en" ? "fa" : "en")}>
            {lang === "en" ? "FA" : "EN"}
          </button>
        </nav>
      </FadeIn>

      <div className="code-haze" aria-hidden="true">{`const role = "frontend"
type Portal = { react: true; mobileFirst: true }
// 3 years software · 4 years networks, banking, HR
await deliver(problem → interface)`}</div>

      <FadeIn y={40} delay={150}>
        {lang === "fa" ? (
          <h1 className="jack-title-fa grad-text">
            سلام،
            <br />
            من راضیه‌ام
          </h1>
        ) : (
          <h1 className="jack-title grad-text">{copy.hugeName.en}</h1>
        )}
      </FadeIn>

      <div style={{ flex: 1 }} />

      <div className="jack-bottom">
        <FadeIn y={20} delay={350}>
          <p className="jack-tag">{copy.tagline[lang]}</p>
        </FadeIn>
        <FadeIn y={20} delay={500}>
          <a className="cta" href="#contact">
            {copy.contactMe[lang]}
          </a>
        </FadeIn>
      </div>

      <div className="jack-portrait" ref={wrap}>
        <FadeIn y={30} delay={600}>
          <div ref={inner} style={{ transformStyle: "preserve-3d" }}>
            <img src="/images/character/renders/10-portrait.webp" alt={profile.name[lang]} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
