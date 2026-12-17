import { createContext, useContext, useEffect, useState, useMemo, useCallback } from "react";

const ThemeContext = createContext(null);

/*
 * Thème automatique selon l'heure locale du visiteur :
 * sombre de DARK_FROM h à LIGHT_FROM h, clair le reste de la journée.
 * ⚠ Ces valeurs sont aussi utilisées par le petit script de index.html
 *   (qui applique le thème avant l'affichage) : modifiez les deux ensemble.
 */
export const DARK_FROM = 19;
export const LIGHT_FROM = 7;

// Choix manuel du visiteur : { theme, until } — valable jusqu'au prochain changement automatique.
const OVERRIDE_KEY = "portfolio-theme-override";
const LEGACY_KEY = "portfolio-theme"; // ancien choix permanent, abandonné

function themeForHour(hour) {
  return hour >= DARK_FROM || hour < LIGHT_FROM ? "dark" : "light";
}

/** Date du prochain basculement automatique (7 h ou 19 h). */
function nextSwitch(now = new Date()) {
  const next = new Date(now);
  next.setMinutes(0, 0, 0);
  const hour = now.getHours();
  if (hour < LIGHT_FROM) next.setHours(LIGHT_FROM);
  else if (hour < DARK_FROM) next.setHours(DARK_FROM);
  else {
    next.setDate(next.getDate() + 1);
    next.setHours(LIGHT_FROM);
  }
  return next;
}

function readOverride() {
  try {
    const override = JSON.parse(window.localStorage.getItem(OVERRIDE_KEY) ?? "null");
    if (override && override.until > Date.now() && (override.theme === "light" || override.theme === "dark")) {
      return override.theme;
    }
  } catch {
    // valeur illisible : on l'ignore
  }
  return null;
}

/** Thème à afficher maintenant : choix manuel encore valable, sinon l'heure. */
function resolveTheme() {
  if (typeof window === "undefined") return "dark";
  return readOverride() ?? themeForHour(new Date().getHours());
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(resolveTheme);

  // Applique la classe `.dark` sur <html> à chaque changement.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  // Revérifie chaque minute : la page bascule seule à 19 h et 7 h,
  // et un choix manuel expiré laisse la main au mode automatique.
  useEffect(() => {
    window.localStorage.removeItem(LEGACY_KEY);
    const timer = setInterval(() => setTheme(resolveTheme()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      window.localStorage.setItem(OVERRIDE_KEY, JSON.stringify({ theme: next, until: nextSwitch().getTime() }));
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, isDark: theme === "dark", toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Hook d'accès au thème courant. Doit être utilisé à l'intérieur de <ThemeProvider>.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme() doit être utilisé à l'intérieur d'un <ThemeProvider>.");
  }
  return context;
}
