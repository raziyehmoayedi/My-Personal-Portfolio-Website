import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { publicProjects } from "../../content/projects";
import { profile, services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import "./atelier.css";

const shots = publicProjects.filter((item) => item.device !== "thumb" && item.images[0]);
const marquee = [
  ...shots.map((item) => item.images[0]),
  "/images/character/renders/10-portrait.webp",
  "/images/character/renders/05-frontend.webp",
  "/images/character/renders/01-coding-desk.webp",
];

const story = {
  en: "I have seven years of work, not seven years of programming. Four were networks, banking, and human resources. For three years I have been building product interfaces. I turn ideas and complex requirements into meaningful digital experiences.",
  fa: "هفت سال کار دارم، نه هفت سال برنامه‌نویسی. چهار سالش شبکه، بانک و منابع انسانی بود. سه سال است رابط محصول می‌سازم. ایده‌ها و نیازهای پیچیده را به تجربه‌های دیجیتال معنادار تبدیل می‌کنم.",
};

export function AtelierHome() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const stack = shots.slice(0, 3);

  return (
    <div className="atelier">
      <section className="fog-hero">
        <img className="fog-photo" src="/images/character/renders/08-coffee-coding.webp" alt="" />
        <div className="fog-wash" />
        <div className="fog-copy">
          <p className="eye">{fa ? "توسعه‌دهنده وب و" : "Web developer &"}</p>
          <h1>
            {fa ? (
              <>
                سازنده محصول
                <span> دیجیتال</span>
              </>
            ) : (
              <>
                Digital Product
                <span> Builder</span>
              </>
            )}
          </h1>
          <p className="lockup">{fa ? "Web Developer & Digital Product Builder" : "توسعه‌دهنده وب و سازنده محصولات دیجیتال"}</p>
          <p className="lead">{profile.heroSentence[lang]}</p>
          <div className="hero-actions">
            <Link className="btn solid" to="/projects">
              {fa ? "پروژه‌ها را ببین" : "Explore my projects"}
            </Link>
            <Link className="btn ghost" to="/about">
              {fa ? "درباره من" : "About me"}
            </Link>
          </div>
        </div>
      </section>

      <ScrollMarquee shots={marquee} label={fa ? "نمای کارها" : "Selected visuals"} />

      <section className="jack-about">
        <img className="corner a" src="/images/character/renders/03-thinking.webp" alt="" />
        <img className="corner b" src="/images/character/renders/05-frontend.webp" alt="" />
        <img className="corner c" src="/images/character/renders/01-coding-desk.webp" alt="" />
        <img className="corner d" src="/images/character/renders/06-creative.webp" alt="" />
        <h2 className="giant">{fa ? "درباره من" : "About me"}</h2>
        <RevealLine text={story[lang]} />
        <Link className="btn solid" to="/contact">
          {fa ? "ارتباط با من" : "Contact me"}
        </Link>
      </section>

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

function ScrollMarquee({ shots, label }: { shots: string[]; label: string }) {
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
  const first = [...shots.slice(0, 6), ...shots.slice(0, 6), ...shots.slice(0, 6)];
  const second = [...shots.slice(3), ...shots.slice(3), ...shots.slice(3)];
  return (
    <section className="jack-mq" ref={ref} aria-label={label}>
      <div ref={rowA}>
        {first.map((src, i) => (
          <img key={`a${i}`} src={src} alt="" loading="lazy" />
        ))}
      </div>
      <div ref={rowB}>
        {second.map((src, i) => (
          <img key={`b${i}`} src={src} alt="" loading="lazy" />
        ))}
      </div>
    </section>
  );
}

function RevealLine({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const persian = /[\u0600-\u06FF]/.test(text);
  const parts = persian ? text.split(/(\s+)/) : [...text];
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
