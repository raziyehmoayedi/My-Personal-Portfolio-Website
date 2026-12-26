import { useEffect, useRef } from "react";
import { projects } from "../../content/projects";

const shots = projects.filter((item) => item.device !== "thumb").map((item) => item.images[0]);

export function Marquee() {
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const row1 = [...shots, ...shots];
  const row2 = [...shots.slice().reverse(), ...shots.slice().reverse()];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!section.current || !r1.current || !r2.current) return;
        const rect = section.current.getBoundingClientRect();
        const offset = (window.innerHeight - rect.top) * 0.25;
        r1.current.style.transform = `translateX(${offset - 160}px)`;
        r2.current.style.transform = `translateX(${-offset}px)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="marquee-section" ref={section} aria-label="Project screenshots">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[row1, row2].map((row, index) => (
          <div key={index} style={{ overflow: "hidden" }}>
            <div className="marquee-row" ref={index === 0 ? r1 : r2}>
              {row.map((src, i) => (
                <div className="marquee-tile" key={`${index}-${i}`}>
                  <img src={src} alt="" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
