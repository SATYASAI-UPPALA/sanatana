export type ThemeId =
  | "tala-patra"
  | "chola-bronze"
  | "kailasa-vibhuti"
  | "kashi-sandstone";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  bg: string;
  surface: string;
  text: string;
  accent: string;
  accentSecondary: string;
  isDark: boolean;
}

export const DEFAULT_THEME: ThemeId = "tala-patra";

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "tala-patra",
    name: "Tala Patra",
    bg: "#F5EBD6",
    surface: "#EFE1C4",
    text: "#2B1D14",
    accent: "#A8241C",
    accentSecondary: "#B08438",
    isDark: false,
  },
  {
    id: "chola-bronze",
    name: "Chola Bronze",
    bg: "#121514",
    surface: "#1B2220",
    text: "#ECE5D5",
    accent: "#C89B54",
    accentSecondary: "#2E8B78",
    isDark: true,
  },
  {
    id: "kailasa-vibhuti",
    name: "Kailasa Vibhuti",
    bg: "#0E1324",
    surface: "#171F38",
    text: "#EDF1F7",
    accent: "#C9D3E0",
    accentSecondary: "#7FB3D5",
    isDark: true,
  },
  {
    id: "kashi-sandstone",
    name: "Kashi Sandstone",
    bg: "#F6EFE6",
    surface: "#EDE0D0",
    text: "#2A1F1B",
    accent: "#C2412D",
    accentSecondary: "#1B6B6B",
    isDark: false,
  },
];

export function isValidTheme(value: unknown): value is ThemeId {
  return THEME_OPTIONS.some((t) => t.id === value);
}

export function getThemeOption(id: ThemeId): ThemeOption {
  return THEME_OPTIONS.find((t) => t.id === id) ?? THEME_OPTIONS[0];
}
