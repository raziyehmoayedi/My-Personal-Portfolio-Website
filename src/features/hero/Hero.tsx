import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { copy, profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { Button } from "../../design-system/ui";

const HeroScene = lazy(() => import("./HeroScene").then((m) => ({ default: m.HeroScene })));

export function Hero() {
  const { lang } = useLang();
  const mouse = useRef({ x: 0, y: 0 });
  const [fallback, setFallback] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 768px)");
    const update = () => setFallback(reduced.matches || mobile.matches);
    update();
    reduced.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => {
      reduced.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate min-h-[100svh] overflow-hidden"
      onMouseMove={(e) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        mouse.current = { x, y };
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.12),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(16,44,74,0.9),transparent_45%),#07101c]" />
      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-5 py-28 md:grid-cols-2 md:px-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="mb-4 text-xs tracking-[0.35em] text-teal-300 uppercase">Raziyeh Moayedi</p>
          <h1 className="text-3xl font-semibold leading-snug text-slate-50 md:text-5xl">{profile.name[lang]}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">{profile.heroTitle[lang]}</p>
          <p className="mt-4 text-sm text-slate-400">{profile.location[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">{copy.nav.projects[lang]}</Button>
            <Button href={lang === "fa" ? "/resumes/resume-fa.pdf" : "/resumes/resume-en.pdf"}>
              {copy.resume[lang]}
            </Button>
          </div>
        </motion.div>
        <div className="relative h-[52vh] min-h-[320px] overflow-hidden rounded-[2rem] border border-teal-200/15 bg-[#0c1a2e] shadow-[0_0_80px_rgba(94,234,212,0.08)]">
          {fallback ? (
            <img
              src="/images/portraits/razi-picture.jpg"
              alt={profile.name[lang]}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <Suspense
              fallback={
                <img
                  src="/images/portraits/razi-picture.jpg"
                  alt=""
                  className="h-full w-full object-cover object-top opacity-80"
                />
              }
            >
              <HeroScene mouse={mouse} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
