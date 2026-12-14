import { AnimatePresence, motion } from "motion/react";
import { copy } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";

export function Intro({ show }: { show: boolean }) {
  const { lang } = useLang();
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#07101c]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto mb-6 h-16 w-16 rounded-full border border-teal-300/40"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
            />
            <p className="text-xs tracking-[0.4em] text-teal-200 uppercase">{copy.intro[lang]}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
