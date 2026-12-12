import type { AccentPreset } from "@/config/types";

interface AccentTokens {
  light: string;
  dark: string;
}

const ACCENT_PRESETS: Record<AccentPreset, AccentTokens> = {
  emerald: { light: "#059669", dark: "#34d399" },
  blue: { light: "#2563eb", dark: "#60a5fa" },
  violet: { light: "#7c3aed", dark: "#a78bfa" },
  amber: { light: "#d97706", dark: "#fbbf24" },
  rose: { light: "#e11d48", dark: "#fb7185" },
};

/** Resolve light/dark accent hex values from the portfolio theme config. */
export function resolveAccentTokens(
  accent: AccentPreset,
  customAccent?: { light: string; dark: string }
): AccentTokens {
  if (customAccent?.light && customAccent?.dark) {
    return customAccent;
  }
  return ACCENT_PRESETS[accent] ?? ACCENT_PRESETS.emerald;
}
