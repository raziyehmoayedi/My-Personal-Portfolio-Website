import { useEffect } from "react";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => void;
};

export function revealTheme(x: number, y: number, update: () => void) {
  const root = document.documentElement;
  root.style.setProperty("--theme-x", `${x}px`);
  root.style.setProperty("--theme-y", `${y}px`);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = (document as ViewTransitionDocument).startViewTransition;
  if (!reduce && start) {
    start.call(document, update);
    return;
  }
  update();
}

export function useGlassLighting() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let frame = 0;
    let target: HTMLElement | null = null;
    let gx = 0;
    let gy = 0;

    const paint = () => {
      frame = 0;
      if (!target) return;
      target.style.setProperty("--gx", gx.toFixed(3));
      target.style.setProperty("--gy", gy.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      const next = (event.target as Element | null)?.closest?.(".glass-tilt") as HTMLElement | null;
      if (target && target !== next) {
        target.style.setProperty("--gx", "0");
        target.style.setProperty("--gy", "0");
      }
      target = next;
      if (!target) return;
      const box = target.getBoundingClientRect();
      gx = (event.clientX - box.left) / box.width - 0.5;
      gy = (event.clientY - box.top) / box.height - 0.5;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
