import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { projectBySlug, projects } from "../content/projects";
import { ProjectVisual } from "../features/devices/DeviceFrames";
import { useLang } from "../i18n/LanguageProvider";

function Shell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  return (
    <div className="route-page">
      <header className="jack-nav">
        <Link to="/">{lang === "fa" ? "خانه" : "Home"}</Link>
        <Link to="/projects">{lang === "fa" ? "همهٔ پروژه‌ها" : "All projects"}</Link>
        <button type="button" onClick={() => setLang(lang === "fa" ? "en" : "fa")}>
          {lang === "fa" ? "EN" : "FA"}
        </button>
      </header>
      {children}
    </div>
  );
}

export function ProjectsPage() {
  const { lang } = useLang();
  return (
    <Shell>
      <main className="route-main">
        <h1 className={lang === "fa" ? "fa-display" : "grad-text en-display"}>
          {lang === "fa" ? "همهٔ پروژه‌ها" : "All projects"}
        </h1>
        <p className="lede">
          {lang === "fa"
            ? "این‌ها همان فایل‌هایی است که خودت گذاشتی. جایی که تصویر فقط یک اسلاید کوچک است، داخل قاب گوشی یا مانیتور کشیده نمی‌شود."
            : "These are the files you added. A tiny slide thumbnail is not stretched into a phone or a monitor."}
        </p>
        <div className="project-grid">
          {projects.map((item) => (
            <Link key={item.slug} to={`/projects/${item.slug}`} className="project-tile">
              <img src={item.images[0]} alt="" />
              <div>
                <strong>{item.title[lang]}</strong>
                <span>{item.role[lang]}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </Shell>
  );
}

function Block({ title, body }: { title: string; body?: string }) {
  if (!body) return null;
  return (
    <section className="detail-block">
      <h2>{title}</h2>
      <p>{body}</p>
    </section>
  );
}

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const { lang } = useLang();
  const project = projectBySlug(slug);
  if (!project) {
    return (
      <Shell>
        <main className="route-main">
          <p>{lang === "fa" ? "این پروژه پیدا نشد." : "Project not found."}</p>
          <Link to="/projects">{lang === "fa" ? "برگشت به فهرست" : "Back to the list"}</Link>
        </main>
      </Shell>
    );
  }
  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const scroll = project.device !== "thumb";
  return (
    <Shell>
      <main className="route-main">
        <p className="eyebrow">{project.role[lang]}</p>
        <h1 className={lang === "fa" ? "fa-display" : "grad-text en-display"}>{project.title[lang]}</h1>
        <div className="detail-stage">
          <ProjectVisual src={project.images[0]} alt={project.title[lang]} device={project.device} scroll={scroll} />
        </div>
        <Block title={lang === "fa" ? "دربارهٔ کار" : "Overview"} body={project.summary[lang]} />
        <Block title={lang === "fa" ? "زمینه" : "Context"} body={project.context?.[lang]} />
        {project.features && (
          <section className="detail-block">
            <h2>{lang === "fa" ? "آنچه در رزومه آمده" : "From the resume"}</h2>
            <ul>
              {project.features.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          </section>
        )}
        {project.tech && <p className="tech-line">{project.tech.join(" · ")}</p>}
        {project.images.length > 1 && (
          <div className="film">
            {project.images.slice(1).map((src) => (
              <ProjectVisual key={src} src={src} alt="" device={project.device} scroll={scroll} />
            ))}
          </div>
        )}
        <nav className="pager">
          {prev ? <Link to={`/projects/${prev.slug}`}>{prev.title[lang]}</Link> : <span />}
          {next ? <Link to={`/projects/${next.slug}`}>{next.title[lang]}</Link> : <span />}
        </nav>
      </main>
    </Shell>
  );
}
