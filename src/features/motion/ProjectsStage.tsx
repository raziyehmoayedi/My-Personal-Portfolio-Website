import { useEffect } from "react";
import { copy, projects } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

export function ProjectsStage() {
  const { lang } = useLang();
  const featured = projects.filter((p) => p.featured);

  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById("projects");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (section.scrollHeight - window.innerHeight)));
      const total = featured.length;
      document.querySelectorAll<HTMLElement>(".stack-card").forEach((card) => {
        const index = Number(card.dataset.index);
        const rangeStart = index / total;
        const targetScale = 1 - (total - 1 - index) * 0.03;
        let scale = 1;
        if (progress > rangeStart) {
          scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
        }
        scale = Math.max(targetScale, Math.min(1, scale));
        card.style.transform = `scale(${scale})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [featured.length]);

  return (
    <section className="projects-jack" id="projects">
      <div className="projects-head">
        <FadeIn y={40}>
          <h2 className="grad-text">{copy.projectsTitle[lang]}</h2>
        </FadeIn>
      </div>
      {featured.map((p, index) => (
        <div className="stack-slot" key={p.id}>
          <article className="stack-card" data-index={index} style={{ top: index * 28 }}>
            <div className="stack-head">
              <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                <span className="stack-num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <div className="stack-cat">{p.title[lang]}</div>
                  <div className="stack-name">{p.role[lang]}</div>
                </div>
              </div>
              <span className="ghost-btn">{copy.mockLabel[lang]}</span>
            </div>
            <div className="stack-imgs">
              <div className="col">
                <img src={p.image} alt="" />
                <p className="stack-name" style={{ padding: "8px 4px" }}>
                  {p.overview[lang]}
                </p>
              </div>
              <img className="wide" src={p.image} alt="" />
            </div>
            <p className="mock-note">{p.tech.join(" · ")}</p>
          </article>
        </div>
      ))}
    </section>
  );
}
