// Small, dependency-free color helpers for the dynamic background feature.
// Everything the theme needs boils down to one question: given a background
// hex, is it "light" or "dark"? From that single, WCAG-based judgement we
// derive a full, readable palette — no per-color hardcoding required.

import { colors as brand } from "../styles/theme";

/** "#7c3aed" -> { r, g, b } */
export function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;

  const int = parseInt(full, 16);

  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function srgbChannelToLinear(channel255) {
  const c = channel255 / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** WCAG relative luminance, 0 (black) - 1 (white). */
export function relativeLuminance({ r, g, b }) {
  const R = srgbChannelToLinear(r);
  const G = srgbChannelToLinear(g);
  const B = srgbChannelToLinear(b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/** WCAG contrast ratio between two relative luminances. */
function contrastRatio(l1, l2) {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Is this background "light"? Rather than a fixed luminance cutoff, we pick
 * whichever of pure black / pure white text would actually contrast better
 * against it — a direct, contrast-based decision instead of a guessed
 * threshold.
 */
export function isLightColor(hex) {
  const bgLuminance = relativeLuminance(hexToRgb(hex));
  const contrastWithWhite = contrastRatio(bgLuminance, 1);
  const contrastWithBlack = contrastRatio(bgLuminance, 0);
  return contrastWithBlack > contrastWithWhite;
}

/**
 * Builds the full set of theme tokens from a single chosen background color.
 * Only two neutral palettes ever get used (light-on-dark / dark-on-light) —
 * picked by isLightColor — so this stays a handful of tokens, not a table of
 * hardcoded background/foreground combinations.
 */
export function buildTheme(bgHex) {
  const { r, g, b } = hexToRgb(bgHex);
  const light = isLightColor(bgHex);
  const bgRgb = `${r}, ${g}, ${b}`;

  return {
    isLight: light,
    bg: bgHex,
    bgRgb,

    // Card / panel "glass" surfaces — kept translucent (not flattened to an
    // opaque color) so the aurora + starfield backdrop still shows through,
    // exactly like the original bg-white/5 glass look.
    surface: light ? "rgba(15, 23, 42, 0.045)" : "rgba(255, 255, 255, 0.05)",
    // A more opaque version for things sitting directly over scrolling
    // content (mobile menu, scrolled navbar) — tinted toward the exact
    // chosen background color so it blends naturally.
    surfaceStrong: `rgba(${bgRgb}, ${light ? 0.85 : 0.75})`,

    border: light ? "rgba(15, 23, 42, 0.12)" : "rgba(255, 255, 255, 0.10)",

    text: light ? "#0f172a" : brand.text,
    textSecondary: light ? "#334155" : "#d1d5db",
    muted: light ? "#64748b" : brand.muted,

    star: light ? "rgba(71, 85, 105, 0.5)" : "rgba(255, 255, 255, 0.85)",

    // Brand cyan / violet, re-tuned per theme so they stay legible as text
    // (eyebrows, active nav link, link hovers) instead of just decoration.
    accentCyan: light ? "#0e7490" : brand.accent,
    accentViolet: light ? "#6d28d9" : "#c4b5fd",
  };
}

/** Applies a theme's tokens as CSS custom properties on the document root. */
export function applyTheme(theme) {
  const root = document.documentElement.style;
  root.setProperty("--color-bg", theme.bg);
  root.setProperty("--color-bg-rgb", theme.bgRgb);
  root.setProperty("--color-surface", theme.surface);
  root.setProperty("--color-surface-strong", theme.surfaceStrong);
  root.setProperty("--color-border", theme.border);
  root.setProperty("--color-text", theme.text);
  root.setProperty("--color-text-secondary", theme.textSecondary);
  root.setProperty("--color-muted", theme.muted);
  root.setProperty("--color-star", theme.star);
  root.setProperty("--color-accent-cyan", theme.accentCyan);
  root.setProperty("--color-accent-violet", theme.accentViolet);
}