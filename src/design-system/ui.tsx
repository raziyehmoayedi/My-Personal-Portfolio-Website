import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Section({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-5 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs tracking-[0.28em] text-teal-300 uppercase">{children}</p>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-8 max-w-3xl font-semibold text-3xl leading-tight text-slate-100 md:text-4xl">{children}</h2>
  );
}

export function Card({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className={`rounded-2xl border border-teal-200/15 bg-[rgba(12,26,46,0.72)] p-5 backdrop-blur-md ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.article>
  );
}

export function Button({
  children,
  href,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const cls =
    "inline-flex items-center justify-center rounded-full border border-teal-300/40 bg-teal-300/10 px-5 py-2.5 text-sm font-medium text-teal-100 transition hover:bg-teal-300/20";
  if (href) {
    return (
      <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}

export function Modal({
  open,
  onClose,
  children,
  closeLabel,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  closeLabel: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl border border-teal-200/20 bg-[#0c1a2e] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button className="mt-6 text-sm text-teal-200 underline" onClick={onClose}>
          {closeLabel}
        </button>
      </div>
    </div>
  );
}
