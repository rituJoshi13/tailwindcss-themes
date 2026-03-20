export type ThemeMode = "dark" | "light";

export type ThemeSpec = {
  root: string;
  card: string;
  userImage: string;
  spacer: string;
  button: string;
  text: string;
};

export const themes: Record<ThemeMode, ThemeSpec> = {
  dark: {
    root: "bg-[var(--main-bg-dark)]",
    card: "bg-[var(--card-bg-dark)]",
    userImage: "bg-[var(--user-image-bg-dark)]",
    spacer: "bg-[var(--bg-spacer-dark)]",
    button: "bg-[var(--button-bg-dark)] text-[var(--button-text-color-dark)]",
    text: "text-[var(--text-color-dark)]",
  },
  light: {
    root: "bg-[var(--main-bg-light)]",
    card: "bg-[var(--card-bg-light)]",
    userImage: "bg-[var(--user-image-bg-light)]",
    spacer: "bg-[var(--bg-spacer-light)]",
    button: "bg-[var(--button-bg-light)] text-[var(--button-text-color-light)]",
    text: "text-[var(--text-color-light)]",
  },
};
