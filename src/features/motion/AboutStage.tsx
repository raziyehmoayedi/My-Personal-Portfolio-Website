import { useEffect, useRef } from "react";
import { copy } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

export function AboutStage() {
  const { lang } = useLang();
  const text = `${copy.about.p1[lang]} ${copy.about.p2[lang]}`;
  const box = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const chars = () => box.current?.querySelectorAll<HTMLElement>(".vis") ?? [];
    const onScroll = () => {
      const el = box.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.8;
      const end = viewH * 0.2;
      const totalHeight = rect.height + (start - end);
      const progress = Math.max(0, Math.min(1, (start - rect.top) / totalHeight));
      const list = chars();
      const total = list.length || 1;
      list.forEach((node, i) => {
        const charProgress = i / total;
        const charStart = Math.max(0, charProgress - 0.1);
        const charEnd = Math.min(1, charProgress + 0.05);
        let opacity = 0.2;
        if (progress >= charEnd) opacity = 1;
        else if (progress > charStart) opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
        node.style.opacity = String(opacity);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [text]);

  return (
    <section className="about-jack" id="about">
      <div className="decor d-tl">
        <img src="/images/decor/moon.png" alt="" />
      </div>
      <div className="decor d-bl">
        <img src="/images/decor/orb.png" alt="" />
      </div>
      <div className="decor d-tr">
        <img src="/images/decor/lego.png" alt="" />
      </div>
      <div className="decor d-br">
        <img src="/images/character/renders/06-creative.webp" alt="" style={{ borderRadius: 24 }} />
      </div>
      <FadeIn y={40}>
        <h2 className="grad-text">{copy.aboutTitle[lang]}</h2>
      </FadeIn>
      <FadeIn y={20}>
        <img
          src="/images/character/renders/10-portrait.webp"
          alt=""
          style={{
            width: "min(280px, 55vw)",
            margin: "28px auto 0",
            display: "block",
            borderRadius: 28,
            border: "2px solid rgba(215,226,234,0.25)",
          }}
        />
      </FadeIn>
      <p className="about-copy" ref={box}>
        {text.split("").map((ch, i) => (
          <span className="ch" key={`${lang}-${i}`}>
            <span className="ph">{ch === " " ? "\u00A0" : ch}</span>
            <span className="vis">{ch === " " ? "\u00A0" : ch}</span>
          </span>
        ))}
      </p>
      <FadeIn y={20} delay={200}>
        <a className="cta" href="#contact">
          {copy.contactMe[lang]}
        </a>
      </FadeIn>
    </section>
  );
}
