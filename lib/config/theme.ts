export type ThemeMode = "light" | "dark";

type ThemeTokens = {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
};

type ThemeConfig = {
  radius: string;
  colors: Record<ThemeMode, ThemeTokens>;
};

export const BABBU_THEME: ThemeConfig = {
  radius: "0.75rem",
  colors: {
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.18 0.02 280)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.18 0.02 280)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.18 0.02 280)",
      primary: "#FF6BD2",
      primaryForeground: "oklch(0.98 0.01 320)",
      secondary: "oklch(0.95 0.02 300)",
      secondaryForeground: "oklch(0.2 0.02 280)",
      muted: "oklch(0.96 0.02 270)",
      mutedForeground: "oklch(0.55 0.02 280)",
      accent: "oklch(0.92 0.08 70)",
      accentForeground: "oklch(0.2 0.02 280)",
      destructive: "oklch(0.62 0.22 27)",
      border: "oklch(0.9 0.02 280)",
      input: "oklch(0.92 0.02 280)",
      ring: "oklch(0.74 0.19 320)",
    },
    dark: {
      background: "oklch(0.16 0.02 280)",
      foreground: "oklch(0.96 0.02 280)",
      card: "oklch(0.2 0.03 280)",
      cardForeground: "oklch(0.96 0.02 280)",
      popover: "oklch(0.2 0.03 280)",
      popoverForeground: "oklch(0.96 0.02 280)",
      primary: "#FF6BD2",
      primaryForeground: "oklch(0.2 0.02 280)",
      secondary: "oklch(0.28 0.03 280)",
      secondaryForeground: "oklch(0.96 0.02 280)",
      muted: "oklch(0.28 0.03 280)",
      mutedForeground: "oklch(0.7 0.02 280)",
      accent: "oklch(0.78 0.18 70)",
      accentForeground: "oklch(0.2 0.02 280)",
      destructive: "oklch(0.72 0.2 25)",
      border: "oklch(1 0 0 / 10%)",
      input: "oklch(1 0 0 / 15%)",
      ring: "oklch(0.76 0.2 320)",
    },
  },
};

export const THEME_STORAGE_KEY = "babbu-theme";

export function getThemeCssVars(mode: ThemeMode) {
  const tokens = BABBU_THEME.colors[mode];
  return {
    "--radius": BABBU_THEME.radius,
    "--background": tokens.background,
    "--foreground": tokens.foreground,
    "--card": tokens.card,
    "--card-foreground": tokens.cardForeground,
    "--popover": tokens.popover,
    "--popover-foreground": tokens.popoverForeground,
    "--primary": tokens.primary,
    "--primary-foreground": tokens.primaryForeground,
    "--secondary": tokens.secondary,
    "--secondary-foreground": tokens.secondaryForeground,
    "--muted": tokens.muted,
    "--muted-foreground": tokens.mutedForeground,
    "--accent": tokens.accent,
    "--accent-foreground": tokens.accentForeground,
    "--destructive": tokens.destructive,
    "--border": tokens.border,
    "--input": tokens.input,
    "--ring": tokens.ring,
  } as const;
}

export function getThemeScript() {
  const lightVars = getThemeCssVars("light");
  const darkVars = getThemeCssVars("dark");
  return `(() => {
  const storageKey = ${JSON.stringify(THEME_STORAGE_KEY)};
  const root = document.documentElement;
  const applyVars = (vars) => {
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  };
  const getMode = () => {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };
  const mode = getMode();
  root.classList.toggle("dark", mode === "dark");
  applyVars(mode === "dark" ? ${JSON.stringify(darkVars)} : ${JSON.stringify(lightVars)});
})();`;
}
