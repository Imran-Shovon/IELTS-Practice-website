export type Theme = "light" | "dark" | "system";

// Runs before first paint; storage may be unavailable in private browser contexts.
export const THEME_SCRIPT = `(()=>{let t="system";try{t=localStorage.getItem("theme")||"system"}catch{}const d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.querySelector('meta[name="theme-color"]')?.setAttribute("content",d?"#16151d":"#f9f9fc")})()`;

let memoryTheme: Theme | undefined;
const listeners = new Set<() => void>();

export function getTheme(): Theme {
  if (memoryTheme !== undefined) return memoryTheme;
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

export function getServerTheme(): Theme {
  return "system";
}

function applyTheme() {
  const theme = getTheme();
  const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#16151d" : "#f9f9fc");
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key === "theme" || event.key === null) {
    memoryTheme = undefined;
    applyTheme();
  }
}

export function subscribeTheme(listener: () => void) {
  if (listeners.size === 0) {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
    window.addEventListener("storage", onStorage);
  }
  listeners.add(listener);
  applyTheme();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      matchMedia("(prefers-color-scheme: dark)").removeEventListener("change", applyTheme);
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function setTheme(theme: Theme) {
  memoryTheme = theme;
  try {
    if (theme === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", theme);
    memoryTheme = undefined;
  } catch {
    // Keep the selection usable for this session when persistence is blocked.
  }
  applyTheme();
}
