import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { profile, services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { usePortraitParallax } from "./fogHero.biz";

export function FogHero() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const reduce = useReducedMotion();
  const root = usePortraitParallax(reduce);

  const line = fa ? "سازنده محصول" : "Digital Product";
  const accent = fa ? "دیجیتال" : "Builder";
  const role = fa ? "توسعه‌دهنده وب و" : "Web developer &";
  const projects = fa ? "پروژه‌ها را ببین" : "Explore my projects";
  const about = fa ? "درباره من" : "About me";
  const notes = ["React", "TypeScript", services[0].name[lang]];

  return (
    <section className="fog-hero" ref={root}>
      <img className="fog-photo" src="/images/character/renders/08-coffee-coding.webp" alt="" />
      <div className="fog-grid" aria-hidden="true" />
      <div className="fog-light" aria-hidden="true" />
      <div className="fog-sparks" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className="fog-wash" />
      <ul className="fog-notes">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <div className="fog-copy">
        <div className={reduce ? "fog-type is-static" : "fog-type"}>
          <p className="eye">{role}</p>
          <h1>
            <span className="fog-word">{line} </span>
            <span className="fog-accent">{accent}</span>
          </h1>
          <p className="lockup">{profile.heroTitle[lang === "fa" ? "en" : "fa"]}</p>
          <p className="lead">{profile.heroSentence[lang]}</p>
          <div className="hero-actions">
            <Link className="btn solid" to="/projects">{projects}</Link>
            <Link className="btn ghost" to="/about">{about}</Link>
          </div>
        </div>
        {!reduce && (
          <HtmlEditor
            role={role}
            line={line}
            accent={accent}
            title={profile.heroTitle[lang === "fa" ? "en" : "fa"]}
            sentence={profile.heroSentence[lang]}
            projects={projects}
            about={about}
          />
        )}
      </div>
      <a className="fog-scroll" href="#selected-work">
        <span />
        <em>{fa ? "ادامه" : "Scroll"}</em>
      </a>
    </section>
  );
}

function HtmlEditor({
  role,
  line,
  accent,
  title,
  sentence,
  projects,
  about,
}: {
  role: string;
  line: string;
  accent: string;
  title: string;
  sentence: string;
  projects: string;
  about: string;
}) {
  const rows: ReactNode[] = [
    <Tag key="s" name="section" attrs={[["class", "hero"]]} />,
    <span key="p1">{"  "}<Tag name="p" attrs={[["class", "role"]]} /></span>,
    <span key="role">{"    "}<bdi className="tok-x">{role}</bdi></span>,
    <span key="p1c">{"  "}<Tag name="p" close /></span>,
    <span key="h">{"  "}<Tag name="h1" /></span>,
    <span key="line">{"    "}<bdi className="tok-x">{line}</bdi></span>,
    <span key="em">{"    "}<Tag name="em" />{<bdi className="tok-x">{accent}</bdi>}<Tag name="em" close /></span>,
    <span key="hc">{"  "}<Tag name="h1" close /></span>,
    <span key="t">{"  "}<Tag name="p" attrs={[["class", "title"]]} /></span>,
    <span key="title">{"    "}<bdi className="tok-x">{title}</bdi></span>,
    <span key="tc">{"  "}<Tag name="p" close /></span>,
    <span key="lead">{"  "}<Tag name="p" attrs={[["class", "lead"]]} /> <bdi className="tok-x">{sentence}</bdi> <Tag name="p" close /></span>,
    <span key="a1">{"  "}<Tag name="a" attrs={[["href", "/projects"]]} /> <bdi className="tok-x">{projects}</bdi> <Tag name="a" close /></span>,
    <span key="a2">{"  "}<Tag name="a" attrs={[["href", "/about"]]} /> <bdi className="tok-x">{about}</bdi> <Tag name="a" close /></span>,
    <Tag key="sc" name="section" close />,
  ];

  return (
    <div className="vscode" aria-hidden="true">
      <div className="vscode__bar">
        <span className="vscode__dots"><i /><i /><i /></span>
        <span className="vscode__file">hero.html</span>
      </div>
      <div className="vscode__body">
        <ol>
          {rows.map((row, index) => (
            <li key={index}>{row}</li>
          ))}
        </ol>
        <span className="vscode__scan" />
      </div>
    </div>
  );
}

function Tag({ name, close, attrs }: { name: string; close?: boolean; attrs?: [string, string][] }) {
  return (
    <>
      <span className="tok-p">&lt;{close ? "/" : ""}</span>
      <span className="tok-t">{name}</span>
      {attrs?.map(([key, value]) => (
        <span key={key}>
          {" "}
          <span className="tok-a">{key}</span>
          <span className="tok-p">=</span>
          <span className="tok-s">&quot;{value}&quot;</span>
        </span>
      ))}
      <span className="tok-p">&gt;</span>
    </>
  );
}
