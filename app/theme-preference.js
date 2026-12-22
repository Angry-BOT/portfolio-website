export const themeStorageKey = "shailesh-portfolio-theme";
const dayStart = 6;
const nightStart = 18;

export function localTheme(hour = new Date().getHours()) {
  return hour >= dayStart && hour < nightStart ? "light" : "dark";
}

export function readThemePreference() {
  try {
    const saved = window.localStorage.getItem(themeStorageKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export const initializeTheme = `(() => {
  let saved;
  try {
    saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  } catch {}
  const hour = new Date().getHours();
  document.documentElement.dataset.portfolioTheme =
    saved === "light" || saved === "dark"
      ? saved
      : hour >= ${dayStart} && hour < ${nightStart} ? "light" : "dark";
})();`;
