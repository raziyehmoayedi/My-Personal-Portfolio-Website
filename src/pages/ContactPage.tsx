import { FormEvent, useState } from "react";
import { profile } from "../content/site";
import { usePageMeta } from "../features/shell/shell.biz";
import { SiteFrame } from "../features/shell/SiteFrame";
import { useLang } from "../i18n/LanguageProvider";

export function ContactPage() {
  const { lang } = useLang();
  const fa = lang === "fa";
  const [error, setError] = useState("");
  usePageMeta(
    fa ? "ارتباط با راضیه مؤیدی" : "Contact Raziyeh Moayedi",
    fa ? "ایمیل، تلفن، لینکدین و گیت‌هاب راضیه مؤیدی." : "Email, phone, LinkedIn, and GitHub for Raziyeh Moayedi.",
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (name.length < 2 || message.length < 8 || !email.includes("@")) {
      setError(fa ? "نام، ایمیل معتبر و یک پیام کوتاه لازم است." : "Add your name, a valid email, and a short message.");
      return;
    }
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <SiteFrame>
      <main className="page contact-page">
        <h1>{fa ? "بیایید روی یک محصول کار کنیم" : "Let’s build a product"}</h1>
        <p>
          {fa
            ? "برای رابط سامانه‌های سازمانی، فرانت‌اند، یا همکاری روی یک محصول دیجیتال بنویسید."
            : "Write if you need enterprise interface work, frontend engineering, or a partner on a digital product."}
        </p>
        <ul className="contact-list">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
        <form onSubmit={submit}>
          <label>
            {fa ? "نام" : "Name"}
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            {fa ? "ایمیل" : "Email"}
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            {fa ? "پیام" : "Message"}
            <textarea name="message" required rows={5} />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="cta" type="submit">{fa ? "باز کردن ایمیل" : "Open email"}</button>
        </form>
      </main>
    </SiteFrame>
  );
}
