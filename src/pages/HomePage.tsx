import { profile } from "../content/site";
import { AtelierHome } from "../features/show/AtelierHome";
import { usePageMeta } from "../features/shell/shell.biz";
import { SiteFrame } from "../features/shell/SiteFrame";
import { useLang } from "../i18n/LanguageProvider";

export function HomePage() {
  const { lang } = useLang();
  const fa = lang === "fa";
  usePageMeta(
    fa ? "راضیه مؤیدی — توسعه‌دهنده وب" : "Raziyeh Moayedi — Web Developer & Digital Product Builder",
    fa
      ? "راضیه مؤیدی، توسعه‌دهنده وب و سازنده محصولات دیجیتال."
      : "Raziyeh Moayedi, web developer and digital product builder.",
  );
  return (
    <SiteFrame>
      <main>
        <AtelierHome />
        <p className="sr-only">{profile.name[lang]}</p>
      </main>
    </SiteFrame>
  );
}
