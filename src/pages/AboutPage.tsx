import { education, experience, learning, profile, skills } from "../content/site";
import { usePageMeta } from "../features/shell/shell.biz";
import { SiteFrame } from "../features/shell/SiteFrame";
import { useLang } from "../i18n/LanguageProvider";

const groups = [
  { key: "core", tone: "specialized" },
  { key: "data", tone: "specialized" },
  { key: "ui", tone: "specialized" },
  { key: "collab", tone: "specialized" },
  { key: "learning", tone: "learning" },
  { key: "ai", tone: "specialized" },
] as const;

export function AboutPage() {
  const { lang } = useLang();
  const fa = lang === "fa";
  usePageMeta(
    fa ? "درباره راضیه مؤیدی" : "About Raziyeh Moayedi",
    fa
      ? "داستان کاری، مهارت‌ها، سوابق، تحصیل و مسیر یادگیری راضیه مؤیدی."
      : "Story, skills, experience, education, and current learning of Raziyeh Moayedi.",
  );

  return (
    <SiteFrame>
      <main className="page">
        <p className="eyebrow">{profile.heroTitle[lang]}</p>
        <h1>{fa ? "درباره من" : "About me"}</h1>
        <div className="about-grid">
          <img src="/images/character/renders/10-portrait.webp" alt={profile.name[lang]} />
          <div>
            <h2>{fa ? "داستان" : "My story"}</h2>
            <p>
              {fa
                ? "قبل از اینکه صفحه بسازم، چهار سال داخل شبکه، پشتیبانی بانک و منابع انسانی بودم. آنجا یاد گرفتم یک فرایند سازمانی چطور واقعاً کار می‌کند و کاربر وقتی گیر می‌کند چه می‌خواهد. از ۱۴۰۳ وارد توسعه رابط شدم. سه سال نرم‌افزار دارم، نه هفت سال. امروز مسئله را تا رابط قابل استفاده جلو می‌برم و دارم سمت سرور و محصول را هم یاد می‌گیرم."
                : "Before I built screens, I spent four years in networks, bank support, and HR. That is where I learned how an organizational process actually moves, and what a person needs when they get stuck. I moved into interface work in 2024. I have three years in software, not seven. I take a problem through to a usable interface, and I am learning the server side and product work alongside it."}
            </p>
          </div>
        </div>

        <h2>{fa ? "چه می‌سازم" : "What I build"}</h2>
        <ul className="build-list">
          <li>{fa ? "وب و رابط سامانه‌های سازمانی با React و TypeScript" : "Web and enterprise interfaces in React and TypeScript"}</li>
          <li>{fa ? "فول‌استک در حال یادگیری: PHP، Laravel، MySQL، API" : "Full-stack in progress: PHP, Laravel, MySQL, APIs"}</li>
          <li>{fa ? "چیدمان، RTL، و تجربه استفاده روی موبایل و دسکتاپ" : "Layout, RTL, and how a product feels on phone and desktop"}</li>
          <li>{fa ? "ساختار صفحه و معنا برای دیده شدن درست در جستجو" : "Page structure and meaning so search can read the product"}</li>
          <li>{fa ? "توسعه با Cursor، Copilot و Claude، با مرور خود کد" : "Building with Cursor, Copilot, and Claude, then reviewing the code"}</li>
        </ul>

        <h2>{fa ? "مهارت‌ها" : "Skills & technologies"}</h2>
        <div className="skill-grid">
          {groups.map((group) => (
            <article key={group.key}>
              <h3>
                {skills[group.key].label[lang]}
                {group.tone === "learning" ? (fa ? " · در حال یادگیری" : " · in progress") : ""}
              </h3>
              <p>{skills[group.key].items}</p>
            </article>
          ))}
        </div>

        <h2>{fa ? "سوابق" : "Experience"}</h2>
        <p className="note">
          {fa
            ? "۷ سال کار: ۳ سال توسعه نرم‌افزار و ۴ سال شبکه، بانکداری و منابع انسانی."
            : "7 years of work: 3 in software development and 4 in networks, banking, and HR."}
        </p>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company.en}>
              <h3>{job.role[lang]}</h3>
              <p>{job.company[lang]}</p>
              <p>{job.dates[lang]} · {job.place[lang]}</p>
              {job.points.map((point) => (
                <p key={point.en}>{point[lang]}</p>
              ))}
            </li>
          ))}
        </ol>

        <h2>{fa ? "تحصیلات" : "Education"}</h2>
        <ul className="plain">
          {education.map((item) => (
            <li key={item.title.en}>
              <strong>{item.title[lang]}</strong>
              <span>{item.meta[lang]}</span>
            </li>
          ))}
        </ul>

        <h2>{fa ? "در حال یادگیری" : "Learning now"}</h2>
        {learning.map((item) => (
          <article key={item.title.en} className="learn">
            <h3>{item.title[lang]}</h3>
            <p>{item.meta[lang]}</p>
            <p>{item.body[lang]}</p>
          </article>
        ))}

        <h2>{fa ? "رزومه" : "Resume"}</h2>
        <div className="hero-actions">
          <a className="cta" href="/resumes/resume-fa.pdf">{fa ? "رزومه فارسی" : "Persian PDF"}</a>
          <a className="ghost-btn" href="/resumes/resume-en.pdf">{fa ? "رزومه انگلیسی" : "English PDF"}</a>
        </div>
      </main>
    </SiteFrame>
  );
}
