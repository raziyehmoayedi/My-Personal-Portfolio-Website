import { characterScenes } from "../../content/character";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

const title = {
  en: "Character",
  fa: "کاراکتر",
};

const lead = {
  en: "A coordinated 3D cartoon collection — same face, hair, and outfit across every programming scene.",
  fa: "مجموعهٔ هماهنگ کاراکتر سه‌بعدی کارتونی — چهره، مو و لباس ثابت در همهٔ صحنه‌های برنامه‌نویسی.",
};

export function CharacterStage() {
  const { lang } = useLang();
  return (
    <section className="projects-jack" id="character" style={{ marginTop: 0, borderRadius: "50px 50px 0 0" }}>
      <div className="projects-head">
        <FadeIn y={40}>
          <h2 className="grad-text">{title[lang]}</h2>
        </FadeIn>
        <p className="jack-tag" style={{ maxWidth: 520, margin: "24px auto 0", textAlign: "center" }}>
          {lead[lang]}
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
          maxWidth: 1200,
          margin: "0 auto",
          paddingBottom: 80,
        }}
      >
        {characterScenes.map((scene, i) => (
          <FadeIn key={scene.id} y={24} delay={i * 40}>
            <article
              style={{
                border: "2px solid #d7e2ea",
                borderRadius: 28,
                overflow: "hidden",
                background: "#0c0c0c",
              }}
            >
              <img
                src={scene.image}
                alt={scene.title[lang]}
                loading="lazy"
                style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "14px 16px 18px" }}>
                <div className="stack-cat" style={{ fontSize: "0.95rem" }}>
                  {scene.title[lang]}
                </div>
                <div className="mock-note">{scene.use[lang]}</div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
