import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { profile, services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { usePortraitParallax } from "./fogHero.biz";

const ease = [0.22, 1, 0.36, 1] as const;

export function FogHero() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const reduce = useReducedMotion();
  const root = usePortraitParallax(reduce);

  const line = fa ? ["سازنده", "محصول"] : ["Digital", "Product"];
  const accent = fa ? "دیجیتال" : "Builder";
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
      <motion.div
        className="fog-copy"
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
        }}
      >
        <motion.p className="eye" variants={rise(reduce)}>
          {fa ? "توسعه‌دهنده وب و" : "Web developer &"}
        </motion.p>
        <h1>
          {line.map((word) => (
            <motion.span className="fog-word" key={word} variants={rise(reduce)}>
              {word}{" "}
            </motion.span>
          ))}
          <motion.span className="fog-accent" variants={rise(reduce)}>
            {accent}
          </motion.span>
        </h1>
        <motion.p className="lockup" variants={rise(reduce)}>
          {profile.heroTitle[lang === "fa" ? "en" : "fa"]}
        </motion.p>
        <motion.p className="lead" variants={rise(reduce)}>
          {profile.heroSentence[lang]}
        </motion.p>
        <motion.div className="hero-actions" variants={rise(reduce)}>
          <Link className="btn solid" to="/projects">
            {fa ? "پروژه‌ها را ببین" : "Explore my projects"}
          </Link>
          <Link className="btn ghost" to="/about">
            {fa ? "درباره من" : "About me"}
          </Link>
        </motion.div>
      </motion.div>
      <a className="fog-scroll" href="#selected-work">
        <span />
        <em>{fa ? "ادامه" : "Scroll"}</em>
      </a>
    </section>
  );
}

function rise(reduce: boolean | null) {
  if (reduce) return { hidden: { opacity: 1 }, show: { opacity: 1 } };
  return {
    hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease } },
  };
}
