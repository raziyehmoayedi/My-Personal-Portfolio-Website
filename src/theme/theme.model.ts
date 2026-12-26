export const THEME_MODES = ["dark", "light"] as const;

export type ThemeMode = (typeof THEME_MODES)[number];

export const THEME_STORAGE_KEY = "theme";

export const DEFAULT_THEME: ThemeMode = "dark";

export const THEME_COLOR: Record<ThemeMode, string> = {
  dark: "#091426",
  light: "#F7F3EE",
};

export const themeName: Record<ThemeMode, { fa: string; en: string }> = {
  dark: { fa: "تیره", en: "Dark" },
  light: { fa: "روشن", en: "Light" },
};
