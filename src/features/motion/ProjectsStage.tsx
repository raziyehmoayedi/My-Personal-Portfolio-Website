import { useEffect } from "react";
import { Link } from "react-router-dom";
import { featuredProjects } from "../../content/projects";
import { copy } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

export function ProjectsStage() {
  const { lang } = useLang();

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = document.getElementById("projects");
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / (section.scrollHeight - window.innerHeight)));
        const total = featuredProjects.length;
        document.querySelectorAll<HTMLElement>(".stack-card").forEach((card) => {
          const index = Number(card.dataset.index);
          const rangeStart = index / total;
          const targetScale = 1 - (total - 1 - index) * 0.03;
          let scale = 1;
          if (progress > rangeStart) scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
          scale = Math.max(targetScale, Math.min(1, scale));
          card.style.transform = `scale(${scale})`;
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="projects-jack" id="projects">
      <div className="projects-head">
        <FadeIn y={40}>
          <h2 className="grad-text">{copy.projectsTitle[lang]}</h2>
        </FadeIn>
        <p className="lede" style={{ textAlign: "center", margin: "16px auto 0" }}>
          {lang === "fa"
            ? "پنج کار با تصویر واقعی. جزئیات و بقیهٔ پروژه‌ها صفحهٔ خودشان را دارند."
            : "Five projects with real screens. The rest, and the full story, live on their own pages."}
        </p>
      </div>
      {featuredProjects.map((item, index) => (
        <div className="stack-slot" key={item.slug}>
          <article className="stack-card" data-index={index} style={{ top: index * 20 }}>
            <div className="stack-head">
              <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                <span className="stack-num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <div className="stack-cat">{item.title[lang]}</div>
                  <div className="stack-name">{item.role[lang]}</div>
                </div>
              </div>
              <Link className="ghost-btn" to={`/projects/${item.slug}`}>
                {lang === "fa" ? "جزئیات" : "Details"}
              </Link>
            </div>
            <div className="stack-imgs">
              <div className="col">
                <img src={item.images[0]} alt="" />
                <p className="stack-name" style={{ padding: "8px 4px" }}>
                  {item.summary[lang]}
                </p>
              </div>
              <img className="wide" src={item.images[1] ?? item.images[0]} alt="" />
            </div>
          </article>
        </div>
      ))}
      <p style={{ textAlign: "center", padding: "12px 0 48px" }}>
        <Link className="cta" to="/projects">
          {lang === "fa" ? "همهٔ پروژه‌ها" : "All projects"}
        </Link>
      </p>
    </section>
  );
}
