import { useState } from "react";
import {
  copy,
  education,
  experience,
  learning,
  profile,
  projects,
  skills,
  stats,
  type Localized,
} from "../../content/site";
import { Button, Card, Eyebrow, Modal, Section, Title } from "../../design-system/ui";
import { useLang } from "../../i18n/LanguageProvider";

function T({ v }: { v: Localized }) {
  const { lang } = useLang();
  return <>{v[lang]}</>;
}

export function About() {
  const { lang } = useLang();
  return (
    <Section id="about">
      <Eyebrow>01</Eyebrow>
      <Title>
        <T v={copy.aboutTitle} />
      </Title>
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-slate-300 leading-relaxed">
          <p>{copy.about.p1[lang]}</p>
          <p>{copy.about.p2[lang]}</p>
          <p>{copy.about.p3[lang]}</p>
        </div>
        <img
          src="/images/portraits/razi-picture.jpg"
          alt={profile.name[lang]}
          className="h-72 w-full rounded-2xl object-cover object-top"
        />
      </div>
    </Section>
  );
}

export function Experience() {
  const { lang } = useLang();
  return (
    <Section id="experience">
      <Eyebrow>02</Eyebrow>
      <Title>
        <T v={copy.expTitle} />
      </Title>
      <p className="mb-8 max-w-3xl text-sm text-teal-200/80">{copy.expNote[lang]}</p>
      <div className="space-y-6">
        {experience.map((job) => (
          <Card key={job.company.en}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-slate-100">{job.company[lang]}</h3>
              <span className="text-sm text-slate-400">{job.dates[lang]}</span>
            </div>
            <p className="mt-1 text-sm italic text-teal-200/80">
              {job.role[lang]} · {job.place[lang]}
            </p>
            {job.link && (
              <a className="mt-2 inline-block text-xs text-teal-300 underline" href={job.link} target="_blank" rel="noreferrer">
                {job.link}
              </a>
            )}
            <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-slate-300">
              {job.points.map((p) => (
                <li key={p.en}>{p[lang]}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  const { lang } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const current = projects.find((p) => p.id === open);

  return (
    <>
      <Section id="projects">
        <Eyebrow>03</Eyebrow>
        <Title>
          <T v={copy.featuredTitle} />
        </Title>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p) => (
            <Card key={p.id} className="cursor-pointer overflow-hidden p-0" onClick={() => setOpen(p.id)}>
              <img src={p.image} alt="" className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="mb-2 text-[10px] tracking-widest text-amber-200/80 uppercase">{copy.mockLabel[lang]}</p>
                <h3 className="text-lg font-semibold">{p.title[lang]}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-300">{p.overview[lang]}</p>
              </div>
            </Card>
          ))}
        </div>
        <h3 className="mt-14 mb-5 text-xl font-semibold">
          <T v={copy.allTitle} />
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {rest.map((p) => (
            <Card key={p.id} className="cursor-pointer" onClick={() => setOpen(p.id)}>
              <h3 className="font-semibold">{p.title[lang]}</h3>
              <p className="mt-2 text-sm text-slate-300">{p.overview[lang]}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Modal open={Boolean(current)} onClose={() => setOpen(null)} closeLabel={copy.close[lang]}>
        {current && (
          <>
            <img src={current.image} alt="" className="mb-4 h-48 w-full rounded-xl object-cover" />
            <p className="mb-2 text-[10px] tracking-widest text-amber-200/80 uppercase">{copy.mockLabel[lang]}</p>
            <h3 className="text-2xl font-semibold">{current.title[lang]}</h3>
            <p className="mt-2 text-sm text-teal-200">{current.role[lang]}</p>
            <p className="mt-4 text-slate-300">{current.overview[lang]}</p>
            <p className="mt-4 text-sm text-slate-400">{copy.notListed[lang]}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {current.tech.map((t) => (
                <span key={t} className="rounded-full border border-teal-200/20 px-3 py-1 text-xs text-teal-100">
                  {t}
                </span>
              ))}
            </div>
          </>
        )}
      </Modal>
    </>
  );
}

export function Skills() {
  const { lang } = useLang();
  const groups = Object.values(skills);
  return (
    <Section id="skills">
      <Eyebrow>04</Eyebrow>
      <Title>
        <T v={copy.skillsTitle} />
      </Title>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.label.en}>
            <h3 className="mb-2 text-sm font-semibold text-teal-200">{g.label[lang]}</h3>
            <p className="text-sm leading-relaxed text-slate-300">{g.items}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Learning() {
  const { lang } = useLang();
  return (
    <Section id="learning">
      <Eyebrow>05</Eyebrow>
      <Title>
        <T v={copy.learningTitle} />
      </Title>
      <ol className="space-y-6 border-s border-teal-200/20 ps-6">
        {learning.map((item) => (
          <li key={item.title.en}>
            <h3 className="text-lg font-semibold">{item.title[lang]}</h3>
            <p className="text-sm text-teal-200/80">{item.meta[lang]}</p>
            <p className="mt-2 text-sm text-slate-300">{item.body[lang]}</p>
          </li>
        ))}
        {education.map((ed) => (
          <li key={ed.title.en}>
            <h3 className="text-lg font-semibold">{ed.title[lang]}</h3>
            <p className="text-sm text-slate-400">{ed.meta[lang]}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Philosophy() {
  const { lang } = useLang();
  return (
    <Section id="philosophy">
      <Eyebrow>06</Eyebrow>
      <Title>
        <T v={copy.philosophyTitle} />
      </Title>
      <p className="max-w-3xl text-lg leading-relaxed text-slate-300">{copy.philosophy[lang]}</p>
    </Section>
  );
}

export function Stats() {
  const { lang } = useLang();
  return (
    <Section id="stats">
      <Eyebrow>07</Eyebrow>
      <Title>
        <T v={copy.statsTitle} />
      </Title>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.en}>
            <p className="text-3xl font-semibold text-teal-200">{s.n}</p>
            <p className="mt-2 text-sm text-slate-300">{lang === "fa" ? s.fa : s.en}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Interests() {
  const { lang } = useLang();
  return (
    <Section id="interests">
      <Eyebrow>08</Eyebrow>
      <Title>
        <T v={copy.interestsTitle} />
      </Title>
      <p className="max-w-3xl text-slate-300 leading-relaxed">{copy.interests[lang]}</p>
    </Section>
  );
}

export function Contact() {
  const { lang } = useLang();
  return (
    <Section id="contact">
      <Eyebrow>09</Eyebrow>
      <Title>
        <T v={copy.contactTitle} />
      </Title>
      <p className="mb-8 text-slate-300">{copy.contactLead[lang]}</p>
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-3 text-sm text-slate-200">
          <li>
            Email: <a className="text-teal-200 underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>Phone: {profile.phone}</li>
          <li>
            LinkedIn:{" "}
            <a className="text-teal-200 underline" href={profile.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/raziyeh-moayedi
            </a>
          </li>
          <li>
            GitHub:{" "}
            <a className="text-teal-200 underline" href={profile.github} target="_blank" rel="noreferrer">
              github.com/raziyehmoayedi
            </a>
          </li>
          <li>{profile.location[lang]}</li>
        </ul>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const name = String(fd.get("name") || "");
            const message = String(fd.get("message") || "");
            window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
          }}
        >
          <label className="block text-sm">
            {copy.formName[lang]}
            <input name="name" required className="mt-1 w-full rounded-xl border border-teal-200/20 bg-black/20 px-3 py-2" />
          </label>
          <label className="block text-sm">
            {copy.formMsg[lang]}
            <textarea name="message" required rows={4} className="mt-1 w-full rounded-xl border border-teal-200/20 bg-black/20 px-3 py-2" />
          </label>
          <Button type="submit">{copy.formSend[lang]}</Button>
        </form>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/resumes/resume-en.pdf">EN PDF</Button>
        <Button href="/resumes/resume-fa.pdf">FA PDF</Button>
      </div>
    </Section>
  );
}

export function Footer() {
  const { lang } = useLang();
  return (
    <footer className="border-t border-white/5 px-5 py-10 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} {profile.name[lang]} · {copy.footer[lang]}
    </footer>
  );
}
