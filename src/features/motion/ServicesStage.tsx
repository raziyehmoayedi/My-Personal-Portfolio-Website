import { copy, experience, services } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

export function ServicesStage() {
  const { lang } = useLang();
  return (
    <>
      <section className="services-jack" id="focus">
        <FadeIn y={40}>
          <h2>{copy.servicesTitle[lang]}</h2>
        </FadeIn>
        <div style={{ marginTop: 64 }}>
          {services.map((s, i) => (
            <FadeIn key={s.number} y={30} delay={i * 80}>
              <div className="service-row">
                <span className="service-num">{s.number}</span>
                <div>
                  <div className="service-name">{s.name[lang]}</div>
                  <p className="service-desc">{s.description[lang]}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="services-jack exp-jack" id="experience" style={{ borderRadius: 0, paddingTop: 40 }}>
        <FadeIn y={40}>
          <h2>{copy.expTitle[lang]}</h2>
        </FadeIn>
        <p className="service-desc" style={{ textAlign: "start", margin: "24px auto 40px", maxWidth: 680, lineHeight: 1.9 }}>
          {lang === "fa"
            ? "خط کار از پشتیبانی و منابع انسانی شروع شد، بعد به رابط کاربری رسید. عدد هفت را نصف کنید: سه سال نرم‌افزار، چهار سال شبکه و بانک و منابع انسانی."
            : "The line starts in support and HR, then turns into interface work. Split the seven years: three in software, four in networks, banking, and HR."}
        </p>
        <p className="service-desc" style={{ textAlign: "center", margin: "-24px auto 40px", maxWidth: 640 }}>
          {copy.expNote[lang]}
        </p>
        {experience.map((job, i) => (
          <FadeIn key={job.company.en} y={24} delay={i * 60}>
            <div className="service-row">
              <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="service-name">{job.role[lang]}</div>
                <p className="service-desc">
                  {job.company[lang]} · {job.dates[lang]} · {job.place[lang]}
                </p>
                {job.points.map((p) => (
                  <p className="service-desc" key={p.en}>
                    {p[lang]}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </section>
    </>
  );
}
