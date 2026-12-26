import { useEffect, useState } from "react";

function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduce;
}

function Shot({ src, alt, scroll }: { src: string; alt: string; scroll: boolean }) {
  const reduce = useReduceMotion();
  return (
    <div className="device-screen">
      <img src={src} alt={alt} className={scroll && !reduce ? "device-shot is-scroll" : "device-shot"} />
    </div>
  );
}

export function PhoneMockup({ src, alt, scroll }: { src: string; alt: string; scroll: boolean }) {
  return (
    <div className="phone">
      <div className="phone-island" />
      <Shot src={src} alt={alt} scroll={scroll} />
    </div>
  );
}

export function DesktopMockup({ src, alt, scroll }: { src: string; alt: string; scroll: boolean }) {
  return (
    <div className="imac">
      <div className="imac-bezel">
        <Shot src={src} alt={alt} scroll={scroll} />
      </div>
      <div className="imac-chin" />
      <div className="imac-stand" />
    </div>
  );
}

export function ProjectVisual({
  src,
  alt,
  device,
  scroll,
}: {
  src: string;
  alt: string;
  device: "phone" | "desktop" | "thumb";
  scroll: boolean;
}) {
  if (device === "phone") return <PhoneMockup src={src} alt={alt} scroll={scroll} />;
  if (device === "desktop") return <DesktopMockup src={src} alt={alt} scroll={scroll} />;
  return <img className="thumb-plain" src={src} alt={alt} />;
}
