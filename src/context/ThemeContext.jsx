import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useState,
} from "react";

import { colors as brand } from "../styles/theme";
import { buildTheme, applyTheme } from "../utils/color";

const STORAGE_KEY = "portfolio:bg-color";
const DEFAULT_BG = brand.background;
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

function readStoredColor() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && HEX_PATTERN.test(stored) ? stored : DEFAULT_BG;
  } catch {
    // localStorage can throw in private-browsing / locked-down contexts —
    // fall back to the original default identity color.
    return DEFAULT_BG;
  }
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Lazy initializer: resolves synchronously on first render (from
  // localStorage if present), so there's no extra setState-in-effect
  // render pass just to correct the color after mount.
  const [bgColor, setBgColorState] = useState(readStoredColor);

  // The effect's only job is syncing React state to the DOM (CSS custom
  // properties) — an external system — which is exactly what effects are
  // for; it never calls setState itself.
  useLayoutEffect(() => {
    applyTheme(buildTheme(bgColor));
  }, [bgColor]);

  const setBgColor = useCallback((hex) => {
    if (!HEX_PATTERN.test(hex)) return;

    setBgColorState(hex);

    try {
      window.localStorage.setItem(STORAGE_KEY, hex);
    } catch {
      // Persistence is a nice-to-have; the color still applies this visit.
    }
  }, []);

  const theme = buildTheme(bgColor);

  return (
    <ThemeContext.Provider
      value={{
        bgColor,
        setBgColor,
        isLight: theme.isLight,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- idiomatic to co-locate a context's hook with its Provider
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}