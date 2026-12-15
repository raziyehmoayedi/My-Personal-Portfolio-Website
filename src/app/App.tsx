import { LanguageProvider } from "../i18n/LanguageProvider";
import { copy, profile } from "../content/site";
import { useLang } from "../i18n/LanguageProvider";
import { AboutStage } from "../features/motion/AboutStage";
import { CharacterStage } from "../features/motion/CharacterStage";
import { ContactStage } from "../features/motion/ContactStage";
import { HeroStage } from "../features/motion/HeroStage";
import { Marquee } from "../features/motion/Marquee";
import { ProjectsStage } from "../features/motion/ProjectsStage";
import { ServicesStage } from "../features/motion/ServicesStage";

function Shell() {
  const { lang } = useLang();
  return (
    <main style={{ background: "#0C0C0C", overflowX: "clip" }}>
      <HeroStage />
      <Marquee />
      <AboutStage />
      <CharacterStage />
      <ServicesStage />
      <ProjectsStage />
      <ContactStage />
      <footer>
        © {new Date().getFullYear()} {profile.name[lang]} · {copy.footer[lang]}
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}
