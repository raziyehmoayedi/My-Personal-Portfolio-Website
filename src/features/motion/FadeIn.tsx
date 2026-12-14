import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function FadeIn({
  children,
  delay = 0,
  x = 0,
  y = 30,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("is-in");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        window.setTimeout(show, delay);
        io.disconnect();
      },
      { rootMargin: "80px", threshold: 0.01 }
    );
    io.observe(el);
    const t = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) window.setTimeout(show, delay);
    }, 50);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`fade-in ${className}`}
      style={{ "--fx": `${x}px`, "--fy": `${y}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
