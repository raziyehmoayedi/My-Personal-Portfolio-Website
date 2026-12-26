import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { publicProjects } from "../../content/projects";
import { profile, services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import "./cinema.css";

function useReduced() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return reduced;
}

function useTypewriter(text: string, speed = 28) {
  const reduced = useReduced();
  const [shown, setShown] = useState(reduced ? text : "");
  useEffect(() => {
    if (reduced) {
      setShown(text);
      return;
    }
    setShown("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed, reduced]);
  return { shown, done: shown.length >= text.length };
}

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    const move = (event: MouseEvent) => {
      const box = node.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const near = Math.abs(dx) < box.width / 2 + 160 && Math.abs(dy) < box.height / 2 + 160;
      node.style.transition = near ? "transform .3s ease-out" : "transform .6s ease-in-out";
      node.style.transform = near ? `translate3d(${dx / 8}px, ${dy / 10}px, 0)` : "translate3d(0,0,0)";
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [reduced]);
  return (
    <div className="magnet" ref={ref}>
      {children}
    </div>
  );
}

function RevealLine({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const persian = /[\u0600-\u06FF]/.test(text);
  const parts = persian ? text.split(/(\s+)/) : [...text];
  return (
    <p className="reveal-line" ref={ref}>
      {parts.map((part, index) => (
        <RevealBit key={`${part}-${index}`} part={part} index={index} total={parts.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

function RevealBit({
  part,
  index,
  total,
  progress,
}: {
  part: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return <motion.span style={{ opacity }}>{part}</motion.span>;
}

const richShots = publicProjects.filter((item) => item.device !== "thumb" && item.images[0]);

export function CinemaHome() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const typed = useTypewriter(profile.heroSentence[lang], fa ? 34 : 26);
  const marquee = [
    ...richShots.map((item) => item.images[0]),
    "/images/character/renders/10-portrait.webp",
    "/images/character/renders/01-coding-desk.webp",
    "/images/character/renders/05-frontend.webp",
  ];
  const stack = richShots.slice(0, 3);
  const arc = richShots.map((item) => ({
    src: item.images[0],
    title: item.title[lang],
    to: `/projects/${item.slug}`,
  }));

  return (
    <div className="cinema">
      <section className="cine-hero">
        <motion.h1
          className={fa ? "cine-title fa" : "cine-title hero-heading"}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {fa ? (
            <>
              <span>سلام،</span>
              <span>من راضیه</span>
            </>
          ) : (
            <>
              Hi, i&apos;m <span className="razi">Razi</span>
            </>
          )}
        </motion.h1>
        <p className="type-line" aria-live="polite">
          {typed.shown}
          {typed.done ? "" : <i className="caret" />}
        </p>
        <div className="cine-pills">
          <Link to="/projects">{fa ? "پروژه‌ها" : "See the work"}</Link>
          <Link to="/about">{fa ? "داستان کاری" : "Read the story"}</Link>
          <Link to="/contact">{fa ? "شروع همکاری" : "Start a conversation"}</Link>
        </div>
        <Magnet>
          <img src="/images/character/renders/07-standing-holo.webp" alt={profile.name[lang]} />
        </Magnet>
        <div className="cine-bottom">
          <p>{profile.heroTitle[lang]}</p>
          <Link className="pill" to="/contact">
            {fa ? "ارتباط با من" : "Contact me"}
          </Link>
        </div>
      </section>

      <ScrollMarquee shots={marquee} label={fa ? "نمای کارها" : "Selected work"} />

      <section className="cine-about">
        <img className="float a" src="/images/character/renders/03-thinking.webp" alt="" />
        <img className="float b" src="/images/character/renders/05-frontend.webp" alt="" />
        <img className="float c" src="/images/character/renders/01-coding-desk.webp" alt="" />
        <img className="float d" src="/images/character/renders/08-coffee-coding.webp" alt="" />
        <p className="chapter">{fa ? "درباره" : "About"}</p>
        <h2 className="hero-heading">{fa ? "مسیر من" : "About me"}</h2>
        <RevealLine
          text={
            fa
              ? "هفت سال کار دارم، نه هفت سال برنامه‌نویسی. چهار سال شبکه، بانک و منابع انسانی به من یاد داد فرایند و آدم‌ها چطور گیر می‌کنند. سه سال است رابط محصول می‌سازم. ایده‌ها و نیازهای پیچیده را به تجربه‌های دیجیتال معنادار تبدیل می‌کنم."
              : "I have seven years of work, not seven years of programming. Four of them were networks, banking, and HR. Three years I have been building product interfaces. I turn ideas and complex requirements into meaningful digital experiences."
          }
        />
        <Link className="pill" to="/about">
          {fa ? "صفحه درباره من" : "Open about"}
        </Link>
      </section>

      <section className="cine-sheet">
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
        <Link className="pill dark" to="/about">
          {fa ? "مهارت‌ها و سوابق" : "Skills and experience"}
        </Link>
      </section>

      <section className="cine-stack">
        <p className="chapter">{fa ? "پروژه‌ها" : "Projects"}</p>
        <h2 className="hero-heading">{fa ? "کار شاخص" : "Project"}</h2>
        {stack.map((item, index) => (
          <StackCard key={item.slug}>
            <div className="stack-top">
              <b>0{index + 1}</b>
              <div>
                <small>{item.role[lang]}</small>
                <strong>{item.title[lang]}</strong>
              </div>
              <Link to={`/projects/${item.slug}`}>{fa ? "مطالعه" : "Case study"}</Link>
            </div>
            <div className={`stack-shots${item.device === "phone" ? " is-phone" : ""}`}>
              {item.device === "phone" ? (
                <img src={item.images[0]} alt={item.title[lang]} />
              ) : (
                <>
                  <div>
                    <img src={item.images[1] ?? item.images[0]} alt="" />
                    <img src={item.images[2] ?? item.images[0]} alt="" />
                  </div>
                  <img src={item.images[0]} alt={item.title[lang]} />
                </>
              )}
            </div>
          </StackCard>
        ))}
        <Link className="pill" to="/projects">
          {fa ? "همه پروژه‌ها" : "All projects"}
        </Link>
      </section>

      <ArcRow items={arc} label={fa ? "ردیف کارها را بکش" : "Drag the reel"} />
      <ScanBelt fa={fa} />

      <section className="cine-end">
        <h2 className="hero-heading">{fa ? "حرف بزنیم" : "Contact"}</h2>
        <p>{profile.heroSentence[lang]}</p>
        <div className="cine-pills">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Link to="/contact">{fa ? "فرم پیام" : "Message form"}</Link>
        </div>
      </section>
    </div>
  );
}

function ScrollMarquee({ shots, label }: { shots: string[]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const rowA = useRef<HTMLDivElement>(null);
  const rowB = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = ref.current;
    const a = rowA.current;
    const b = rowB.current;
    if (!section || !a || !b || reduced) return;
    const onScroll = () => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - top + window.innerHeight) * 0.28;
      a.style.transform = `translate3d(${offset - 180}px,0,0)`;
      b.style.transform = `translate3d(${-(offset - 180)}px,0,0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);
  const loopA = [...shots, ...shots, ...shots];
  const loopB = [...shots.slice(3), ...shots, ...shots, ...shots.slice(0, 3)];
  return (
    <section className="cine-mq" ref={ref} aria-label={label}>
      <div ref={rowA}>
        {loopA.map((src, i) => (
          <img key={`a${i}`} src={src} alt="" />
        ))}
      </div>
      <div ref={rowB}>
        {loopB.map((src, i) => (
          <img key={`b${i}`} src={src} alt="" />
        ))}
      </div>
    </section>
  );
}

function StackCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  return (
    <div className="stack-hold" ref={ref}>
      <motion.article className="stack-card" style={{ scale, top: 84 }}>
        {children}
      </motion.article>
    </div>
  );
}

function ArcRow({ items, label }: { items: { src: string; title: string; to: string }[]; label: string }) {
  const reduced = useReduced();
  const stage = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const vel = useRef(-70);
  const drag = useRef<{ id: number; last: number; at: number } | null>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root || items.length === 0) return;
    const nodes = [...root.querySelectorAll<HTMLElement>(".arc-card")];
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (!drag.current && !reduced) {
        const target = -78;
        vel.current += (target - vel.current) * (1 - Math.exp(-2 * dt));
        x.current += vel.current * dt;
      }
      const pitch = Math.min(220, window.innerWidth * 0.22);
      const period = pitch * nodes.length;
      const mid = root.clientWidth / 2;
      nodes.forEach((node, index) => {
        let pos = x.current + index * pitch;
        pos = ((pos % period) + period) % period;
        if (pos > period / 2) pos -= period;
        const d = Math.min(1.15, Math.abs(pos) / (mid * 0.92));
        const h = (reduced ? 280 : 250 + 120 * d ** 2) * (window.innerWidth < 800 ? 0.72 : 1);
        node.style.height = `${h}px`;
        node.style.transform = `translate3d(${mid + pos - 85}px, ${18 + d * 10}px, 0) rotateY(${reduced ? 0 : pos / -22}deg)`;
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [items.length, reduced]);

  const pointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { id: event.pointerId, last: event.clientX, at: performance.now() };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    const now = performance.now();
    const dx = event.clientX - drag.current.last;
    x.current += dx;
    vel.current = (dx / Math.max(8, now - drag.current.at)) * 1000;
    drag.current.last = event.clientX;
    drag.current.at = now;
  };
  const pointerUp = () => {
    drag.current = null;
  };

  return (
    <section className="cine-arc">
      <p>{label}</p>
      <div
        className="arc-stage"
        ref={stage}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
      >
        {items.map((item) => (
          <Link key={item.to} to={item.to} className="arc-card">
            <img src={item.src} alt={item.title} />
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ScanBelt({ fa }: { fa: boolean }) {
  const { lang } = useLang();
  const shots = richShots.slice(0, 4);
  const belt = useRef<HTMLDivElement>(null);
  const reduced = useReduced();

  useEffect(() => {
    const root = belt.current;
    if (!root || shots.length === 0) return;
    const cards = [...root.querySelectorAll<HTMLElement>(".scan-card")];
    const codes = [...root.querySelectorAll<HTMLElement>(".scan-code")];
    let off = 80;
    let vel = 0;
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      const target = reduced ? 0 : -90;
      vel += (target - vel) * (1 - Math.exp(-2 * dt));
      off += vel * dt;
      const cw = Math.min(560, root.clientWidth * 0.42);
      const gap = 72;
      const span = cw + gap;
      const period = span * cards.length;
      const line = root.clientWidth / 2;
      cards.forEach((card, index) => {
        card.style.width = `${cw}px`;
        let x = ((off + index * span) % period + period) % period - span;
        const cut = Math.max(0, Math.min(cw, line - x));
        card.style.transform = `translate3d(${x}px,0,0)`;
        card.style.clipPath = cut > 0 ? `inset(0 0 0 ${cut}px)` : "none";
        const code = codes[index];
        code.style.width = `${cw}px`;
        code.style.transform = `translate3d(${x}px,0,0)`;
        code.style.clipPath = `inset(0 ${Math.max(0, cw - cut)}px 0 0)`;
        code.style.visibility = cut > 2 ? "visible" : "hidden";
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [reduced, shots.length]);

  return (
    <section className="cine-scan" aria-label={fa ? "از رابط تا کار پشت آن" : "From interface to the work"}>
      <div className="scan-copy">
        <h2 className="hero-heading">{fa ? "رابط، و کار پشت آن" : "The interface, and the work behind it."}</h2>
        <p>
          {fa
            ? "سمت روشن، صفحهٔ واقعی محصول است. خط اسکن که رد می‌شود، نقش من و فناوری همان پروژه دیده می‌شود. عدد ساختگی این وسط نیست."
            : "The bright side is a real product screen. Past the scan line you see my role and the stack for that project. No invented numbers."}
        </p>
      </div>
      <div className="scan-belt" ref={belt}>
        {shots.map((item) => (
          <article key={item.slug} className="scan-card">
            <img src={item.images[0]} alt="" />
          </article>
        ))}
        {shots.map((item) => (
          <div key={`${item.slug}-code`} className="scan-code">
            <p>
              <strong>{item.title[lang]}</strong>
              {item.role[lang]}
              <em>{(item.tech ?? ["React"]).join(" · ")}</em>
            </p>
          </div>
        ))}
        <i className="scan-line" />
      </div>
    </section>
  );
}
