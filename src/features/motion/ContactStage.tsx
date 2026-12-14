import { copy, learning, profile } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

export function ContactStage() {
  const { lang } = useLang();
  return (
    <section className="contact-jack" id="contact">
      <FadeIn y={40}>
        <h2 className="grad-text" style={{ fontSize: "clamp(3rem, 10vw, 120px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.85 }}>
          {copy.contactTitle[lang]}
        </h2>
      </FadeIn>
      <p className="jack-tag" style={{ maxWidth: 420, margin: "28px auto 0", textAlign: "center" }}>
        {copy.contactLead[lang]}
      </p>
      <div className="links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={lang === "fa" ? "/resumes/resume-fa.pdf" : "/resumes/resume-en.pdf"}>{copy.resume[lang]}</a>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(fd.get("name") || ""))}&body=${encodeURIComponent(String(fd.get("message") || ""))}`;
        }}
      >
        <input name="name" required placeholder={copy.formName[lang]} />
        <textarea name="message" required rows={4} placeholder={copy.formMsg[lang]} />
        <button className="cta" type="submit">
          {copy.formSend[lang]}
        </button>
      </form>
      <p className="service-desc" style={{ color: "#d7e2ea", margin: "40px auto 0", maxWidth: 560, textAlign: "center" }}>
        {learning.map((item) => item.meta[lang]).join(" · ")}
      </p>
    </section>
  );
}
