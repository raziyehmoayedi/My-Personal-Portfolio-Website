import { copy } from "../../content/site";
import { useLang } from "../../i18n/LanguageProvider";
import { FadeIn } from "./FadeIn";

const story = {
  fa: "کار را از صورت مسئله شروع می‌کنم، نه از کامپوننت. سه سال است رابط سامانه‌های سازمانی و پرتال شهروندی را با React جلو می‌برم؛ چهار سال قبل از آن شبکه، بانک و منابع انسانی بود. آن سال‌ها برنامه‌نویسی نبود، ولی یادم داد یک فرایند شلوغ را قبل از ساختن صفحه بفهمم. الان مسیرم سمت فول‌استک و فکر محصول است؛ هنوز عنوان شغلی‌ام فرانت‌اند است و همان را می‌گویم.",
  en: "I start from the problem, not the component. For three years I have been building enterprise and citizen interfaces in React. The four years before that were networks, banking, and HR — not programming — and they taught me to understand a messy process before drawing a screen. I am growing toward full-stack work and product thinking. My job is still frontend, and that is the claim I make.",
};

export function AboutStage() {
  const { lang } = useLang();
  return (
    <section className="about-jack" id="about">
      <FadeIn y={40}>
        <h2 className="grad-text">{copy.aboutTitle[lang]}</h2>
      </FadeIn>
      <div className="about-compose">
        <FadeIn y={20}>
          <img src="/images/character/renders/01-coding-desk.webp" alt="" />
        </FadeIn>
        <div>
          <p className="about-copy">{story[lang]}</p>
          <img src="/images/decor/laptop.jpg" alt="" style={{ marginTop: 20, maxHeight: 280, objectFit: "cover" }} />
        </div>
      </div>
      <FadeIn y={20} delay={200}>
        <a className="cta" href="#contact">
          {copy.contactMe[lang]}
        </a>
      </FadeIn>
    </section>
  );
}
