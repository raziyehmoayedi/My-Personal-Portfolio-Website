import { useEffect, useRef } from "react";
import { characterScenes } from "../../content/character";
import { projects } from "../../content/site";

export function Marquee() {
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const projectImgs = projects.filter((p) => p.image).map((p) => p.image);
  const characterImgs = characterScenes.map((s) => s.image);
  const imgs = [...characterImgs, ...projectImgs];
  const row1 = [...imgs, ...imgs, ...imgs];
  const row2 = [...imgs.slice().reverse(), ...imgs, ...imgs];

  useEffect(() => {
    const onScroll = () => {
      if (!section.current || !r1.current || !r2.current) return;
      const rect = section.current.getBoundingClientRect();
      const scrolled = window.scrollY - (window.scrollY + rect.top) + window.innerHeight;
      const offset = scrolled * 0.3;
      r1.current.style.transform = `translateX(${offset - 200}px)`;
      r2.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="marquee-section" ref={section}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ overflow: "hidden" }}>
          <div className="marquee-row" ref={r1}>
            {row1.map((src, i) => (
              <div className="marquee-tile" key={`a${i}`}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>
        </div>
        <div style={{ overflow: "hidden" }}>
          <div className="marquee-row" ref={r2}>
            {row2.map((src, i) => (
              <div className="marquee-tile" key={`b${i}`}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
