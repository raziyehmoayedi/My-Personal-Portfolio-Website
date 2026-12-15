import type { Localized } from "./site";

export type CharacterScene = {
  id: string;
  image: string;
  title: Localized;
  use: Localized;
};

/** Approved consistent set — blonde lob + red blazer locked */
export const characterScenes: CharacterScene[] = [
  {
    id: "portrait",
    image: "/images/character/renders/10-portrait.webp",
    title: { en: "Professional portrait", fa: "پرتره حرفه‌ای" },
    use: { en: "About / Hero", fa: "درباره / هیرو" },
  },
  {
    id: "coding-desk",
    image: "/images/character/renders/01-coding-desk.webp",
    title: { en: "Coding at the desk", fa: "کدنویسی پشت میز" },
    use: { en: "Hero / Experience", fa: "هیرو / سوابق" },
  },
  {
    id: "laptop",
    image: "/images/character/renders/02-laptop-workspace.webp",
    title: { en: "Laptop workspace", fa: "فضای لپ‌تاپ" },
    use: { en: "Skills", fa: "مهارت‌ها" },
  },
  {
    id: "thinking",
    image: "/images/character/renders/03-thinking.webp",
    title: { en: "Thinking & problem solving", fa: "تفکر و حل مسئله" },
    use: { en: "Philosophy", fa: "فلسفه" },
  },
  {
    id: "debugging",
    image: "/images/character/renders/04-debugging.webp",
    title: { en: "Debugging", fa: "دیباگ" },
    use: { en: "Experience", fa: "سوابق" },
  },
  {
    id: "frontend",
    image: "/images/character/renders/05-frontend.webp",
    title: { en: "Frontend development", fa: "توسعه فرانت‌اند" },
    use: { en: "Projects", fa: "پروژه‌ها" },
  },
  {
    id: "creative",
    image: "/images/character/renders/06-creative.webp",
    title: { en: "Creative developer", fa: "توسعه‌دهنده خلاق" },
    use: { en: "Projects / Hero", fa: "پروژه‌ها / هیرو" },
  },
  {
    id: "standing",
    image: "/images/character/renders/07-standing-holo.webp",
    title: { en: "Standing holographic UI", fa: "ایستاده کنار UI هولوگرافیک" },
    use: { en: "Featured", fa: "منتخب" },
  },
  {
    id: "coffee",
    image: "/images/character/renders/08-coffee-coding.webp",
    title: { en: "Coffee & coding", fa: "قهوه و کدنویسی" },
    use: { en: "Interests", fa: "علاقه‌مندی" },
  },
  {
    id: "product",
    image: "/images/character/renders/09-product-idea.webp",
    title: { en: "Product idea & innovation", fa: "ایده محصول و نوآوری" },
    use: { en: "Learning / PM", fa: "یادگیری / محصول" },
  },
];
