import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { caseStudies, projectBySlug, publicProjects, type Project } from "../content/projects";
import { ProjectVisual } from "../features/devices/DeviceFrames";
import { usePageMeta } from "../features/shell/shell.biz";
import { SiteFrame } from "../features/shell/SiteFrame";
import { useLang } from "../i18n/LanguageProvider";

function Card({ item, onQuick }: { item: Project; onQuick: (item: Project) => void }) {
  const { lang } = useLang();
  const inner = (
    <>
      {item.images[0] ? <img src={item.images[0]} alt="" /> : <div className="no-shot" />}
      <div>
        <strong>{item.title[lang]}</strong>
        <span>{item.role[lang]}</span>
        <p>{item.summary[lang]}</p>
      </div>
    </>
  );
  if (item.caseStudy) {
    return (
      <Link className="work-card glass-tilt" to={`/projects/${item.slug}`}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" className="work-card glass-tilt" onClick={() => onQuick(item)}>
      {inner}
    </button>
  );
}

function QuickView({ item, onClose }: { item: Project | null; onClose: () => void }) {
  const { lang } = useLang();
  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="modal-back" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quick-title" onClick={(event) => event.stopPropagation()}>
        <h2 id="quick-title">{item.title[lang]}</h2>
        <p>{item.role[lang]}</p>
        <p>{item.summary[lang]}</p>
        {item.images[0] && <img src={item.images[0]} alt={item.title[lang]} />}
        <button type="button" onClick={onClose}>{lang === "fa" ? "بستن" : "Close"}</button>
      </div>
    </div>
  );
}

export function ProjectsPage() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const [quick, setQuick] = useState<Project | null>(null);
  usePageMeta(
    fa ? "پروژه‌های راضیه مؤیدی" : "Projects — Raziyeh Moayedi",
    fa ? "پروژه‌های واقعی فرانت‌اند: پرتال شهروندی، SunAgger و سامانه‌های سازمانی." : "Real frontend projects: citizen portals, SunAgger, and enterprise systems.",
  );
  const archive = publicProjects.filter((item) => !item.caseStudy);
  return (
    <SiteFrame>
      <main className="page">
        <h1>{fa ? "پروژه‌ها" : "Projects"}</h1>
        <p>
          {fa
            ? "کارت‌های شاخص به صفحهٔ مطالعهٔ موردی می‌روند. بقیه همین‌جا در یک نمای سریع باز می‌شوند."
            : "Featured cards open a case study. The rest open a quick view here."}
        </p>
        <h2>{fa ? "شاخص" : "Featured"}</h2>
        <div className="work-grid">
          {caseStudies.map((item) => (
            <Card key={item.slug} item={item} onQuick={setQuick} />
          ))}
        </div>
        <h2>{fa ? "آرشیو" : "Archive"}</h2>
        <div className="work-grid compact">
          {archive.map((item) => (
            <Card key={item.slug} item={item} onQuick={setQuick} />
          ))}
        </div>
      </main>
      <QuickView item={quick} onClose={() => setQuick(null)} />
    </SiteFrame>
  );
}

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const { lang } = useLang();
  const fa = lang === "fa";
  const project = projectBySlug(slug);
  usePageMeta(
    project ? `${project.title[lang]} — ${fa ? "راضیه مؤیدی" : "Raziyeh Moayedi"}` : fa ? "پروژه" : "Project",
    project?.summary[lang] ?? "",
  );
  if (!project || !project.caseStudy) {
    return (
      <SiteFrame>
        <main className="page">
          <p>{fa ? "مطالعهٔ موردی برای این مسیر نیست." : "There is no case study at this path."}</p>
          <Link to="/projects">{fa ? "بازگشت به پروژه‌ها" : "Back to projects"}</Link>
        </main>
      </SiteFrame>
    );
  }
  const index = caseStudies.findIndex((item) => item.slug === project.slug);
  const prev = caseStudies[index - 1];
  const next = caseStudies[index + 1];
  return (
    <SiteFrame>
      <main className="page">
        <p className="eyebrow">{project.role[lang]}</p>
        <h1>{project.title[lang]}</h1>
        <section>
          <h2>{fa ? "نگاه کلی" : "Overview"}</h2>
          <p>{project.summary[lang]}</p>
        </section>
        {project.context && (
          <section>
            <h2>{fa ? "زمینه" : "Context"}</h2>
            <p>{project.context[lang]}</p>
          </section>
        )}
        <section>
          <h2>{fa ? "نقش من" : "My role"}</h2>
          <p>{project.role[lang]}</p>
          {project.features && (
            <ul className="plain">
              {project.features.map((feature) => (
                <li key={feature.en}>{feature[lang]}</li>
              ))}
            </ul>
          )}
          {project.tech && <p>{project.tech.join(" · ")}</p>}
        </section>
        {project.images[0] && (
          <section className="detail-stage">
            <h2>{fa ? "نمای محصول" : "Product gallery"}</h2>
            {project.images.map((src) => (
              <ProjectVisual key={src} src={src} alt={project.title[lang]} device={project.device === "thumb" ? "thumb" : project.device} scroll={project.device !== "thumb"} />
            ))}
          </section>
        )}
        <nav className="pager">
          {prev ? <Link to={`/projects/${prev.slug}`}>{prev.title[lang]}</Link> : <span />}
          {next ? <Link to={`/projects/${next.slug}`}>{next.title[lang]}</Link> : <span />}
        </nav>
      </main>
    </SiteFrame>
  );
}
