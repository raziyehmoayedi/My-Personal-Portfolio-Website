import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { publicProjects } from "../../content/projects";
import { services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FogHero } from "./FogHero";
import "./atelier.css";

const shots = publicProjects.filter((item) => item.device !== "thumb" && item.images[0]);
const tools: { name: string; icon: string; mark: string }[] = [
  { name: "HTML", icon: "/icons/html5.svg", mark: "#E34F26" },
  { name: "CSS", icon: "/icons/css3.svg", mark: "#1572B6" },
  { name: "JavaScript", icon: "/icons/javascript.svg", mark: "#F7DF1E" },
  { name: "React", icon: "/icons/react.svg", mark: "#61DAFB" },
  { name: "TypeScript", icon: "/icons/typescript.svg", mark: "#3178C6" },
  { name: "Tailwind", icon: "/icons/tailwindcss.svg", mark: "#06B6D4" },
  { name: "Redux", icon: "/icons/redux.svg", mark: "#764ABC" },
  { name: "Sass", icon: "/icons/sass.svg", mark: "#CC6699" },
  { name: "Git", icon: "/icons/git.svg", mark: "#F05032" },
  { name: "GitHub", icon: "/icons/github.svg", mark: "var(--fg)" },
  { name: "GitLab", icon: "/icons/gitlab.svg", mark: "#FC6D26" },
  { name: "PHP", icon: "/icons/php.svg", mark: "#777BB4" },
  { name: "Laravel", icon: "/icons/laravel.svg", mark: "#FF2D20" },
  { name: "MySQL", icon: "/icons/mysql.svg", mark: "#4479A1" },
  { name: "Figma", icon: "/icons/figma.svg", mark: "#F24E1E" },
];

const story = {
  en: "I have seven years of work, not seven years of programming. Four were networks, banking, and human resources. For three years I have been building product interfaces. I turn ideas and complex requirements into meaningful digital experiences.",
  fa: "هفت سال کار دارم، نه هفت سال برنامه‌نویسی. چهار سالش شبکه، بانک و منابع انسانی بود. سه سال است رابط محصول می‌سازم. ایده‌ها و نیازهای پیچیده را به تجربه‌های دیجیتال معنادار تبدیل می‌کنم.",
};

const volumes = {
  en: [
    { value: "4", label: "Networks, banking, human resources", depth: "far" },
    { value: "3", label: "Product interfaces", depth: "near" },
  ],
  fa: [
    { value: "۴", label: "شبکه، بانک و منابع انسانی", depth: "far" },
    { value: "۳", label: "رابط محصول", depth: "near" },
  ],
};

export function AtelierHome() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const stack = shots.slice(0, 3);

  return (
    <div className="atelier">
      <FogHero />

      <ScrollMarquee tools={tools} label={fa ? "ابزارها" : "Tools"} />

      <AboutStage lang={lang} fa={fa} />

      <section className="jack-sheet">
        <h2>{fa ? "چه می‌سازم" : "What I build"}</h2>
        <ol>
          {services.map((item) => (
            <li key={item.number}>
              <span>{item.number}</span>
              <div>
                <strong>{item.name[lang]}</strong>
                <p>{item.description[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="jack-projects">
        <h2 className="giant">{fa ? "پروژه" : "Project"}</h2>
        {stack.map((item, index) => (
          <StackCard key={item.slug} index={index} total={stack.length}>
            <div className="stack-top">
              <b>0{index + 1}</b>
              <div>
                <small>{item.role[lang]}</small>
                <strong>{item.title[lang]}</strong>
              </div>
              <Link to={`/projects/${item.slug}`}>{fa ? "مطالعه" : "Case study"}</Link>
            </div>
            <div className={`stack-shots${item.device === "phone" ? " is-phone" : ""}`}>
              <div>
                <img src={item.images[1] ?? item.images[0]} alt="" />
                <img src={item.images[2] ?? item.images[0]} alt="" />
              </div>
              <img src={item.images[0]} alt={item.title[lang]} />
            </div>
          </StackCard>
        ))}
      </section>
    </div>
  );
}

function ToolChip({ tool }: { tool: (typeof tools)[number] }) {
  const style = { "--icon": `url(${tool.icon})`, "--mark": tool.mark } as CSSProperties;
  return (
    <span className="tool-chip">
      <i style={style} />
      {tool.name}
    </span>
  );
}

function ScrollMarquee({ tools, label }: { tools: { name: string; icon: string; mark: string }[]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const rowA = useRef<HTMLDivElement>(null);
  const rowB = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = ref.current;
    const a = rowA.current;
    const b = rowB.current;
    if (!section || !a || !b) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const onScroll = () => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - top + window.innerHeight) * 0.3;
      a.style.transform = `translate3d(${offset - 200}px,0,0)`;
      b.style.transform = `translate3d(${-(offset - 200)}px,0,0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const first = [...tools, ...tools];
  const second = [...tools.slice(7), ...tools.slice(0, 7), ...tools.slice(7), ...tools.slice(0, 7)];
  return (
    <section className="jack-mq" id="selected-work" ref={ref} aria-label={label}>
      <div ref={rowA}>
        {first.map((tool, i) => (
          <ToolChip tool={tool} key={`a${tool.name}${i}`} />
        ))}
      </div>
      <div ref={rowB}>
        {second.map((tool, i) => (
          <ToolChip tool={tool} key={`b${tool.name}${i}`} />
        ))}
      </div>
    </section>
  );
}

function AboutStage({ lang, fa }: { lang: "en" | "fa"; fa: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      px = ((event.clientX - box.left) / box.width - 0.5) * 2;
      py = ((event.clientY - box.top) / box.height - 0.5) * 2;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", px.toFixed(3));
        el.style.setProperty("--py", py.toFixed(3));
        frame = 0;
      });
    };
    const onLeave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const reveal = reduce ? false : { opacity: 0, filter: "blur(10px)" };
  return (
    <section className="about-stage" id="about" ref={ref} aria-labelledby="about-title">
      <div className="about-space">
        <div className="about-figures" aria-hidden="true">
          <p className="about-numeral">{fa ? "۷" : "7"}</p>
          <i className="about-beam" />
          {volumes[lang].map((item, index) => (
            <motion.article
              key={item.depth}
              className={`about-slab ${item.depth}`}
              initial={reveal}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </motion.article>
          ))}
        </div>
        <div className="about-copy">
          <motion.h2
            id="about-title"
            className="about-title"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0, filter: "blur(8px)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {fa ? "درباره من" : "About me"}
          </motion.h2>
          <RevealLine text={story[lang]} />
          <MagneticLink to="/contact">{fa ? "ارتباط با من" : "Contact me"}</MagneticLink>
        </div>
      </div>
    </section>
  );
}

function MagneticLink({ to, children }: { to: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const link = ref.current;
    if (!link || reduce) return;
    const box = link.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) * 0.28;
    const y = (event.clientY - (box.top + box.height / 2)) * 0.4;
    link.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <Link className="about-cta" to={to} ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </Link>
  );
}

function RevealLine({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const parts = text.split(/(\s+)/);
  return (
    <p className="reveal" ref={ref}>
      {parts.map((part, index) => (
        <Bit key={`${part}-${index}`} part={part} index={index} total={parts.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

function Bit({ part, index, total, progress }: { part: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0.2, 1]);
  return <motion.span style={{ opacity }}>{part}</motion.span>;
}

function StackCard({ index, total, children }: { index: number; total: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const target = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, target]);
  return (
    <div className="stack-hold" ref={ref}>
      <motion.article className="stack-card" style={{ scale, top: 96 + index * 28 }}>
        {children}
      </motion.article>
    </div>
  );
}
