import { flushSync } from "react-dom";
import { useLang } from "../i18n/LanguageProvider";
import { revealTheme } from "./glass.biz";
import { themeActionLabel, useTheme } from "./theme.biz";

export function ThemeToggle() {
  const { lang } = useLang();
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="glass-switch"
      data-mode={theme}
      aria-label={themeActionLabel(theme, lang)}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        revealTheme(box.left + box.width / 2, box.top + box.height / 2, () => {
          flushSync(() => toggleTheme());
        });
      }}
    >
      <span className="glass-switch__knob" aria-hidden="true">
        <svg className="glass-switch__sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" />
        </svg>
        <svg className="glass-switch__moon" viewBox="0 0 24 24">
          <path d="M15.5 3.2a7.6 7.6 0 1 0 5.3 12.6A8.4 8.4 0 0 1 15.5 3.2z" />
          <path d="M17.2 4.2l.35 1.05 1.05.35-1.05.35-.35 1.05-.35-1.05-1.05-.35 1.05-.35zM19.6 7.4l.22.66.66.22-.66.22-.22.66-.22-.66-.66-.22.66-.22z" />
        </svg>
      </span>
    </button>
  );
}
