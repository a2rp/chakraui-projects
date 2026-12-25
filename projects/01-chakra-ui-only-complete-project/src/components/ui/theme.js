const THEME_KEY = "taskflow-theme";

export function readTheme() {
    try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === "light" || saved === "dark" || saved === "system") return saved;
    } catch {
        // Storage is optional; follow the system preference instead.
    }
    return "system";
}

export function resolveTheme(theme) {
    if (theme === "light" || theme === "dark") return theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function initializeTheme() {
    const resolved = resolveTheme(readTheme());
    document.documentElement.classList.toggle("dark", resolved === "dark");
    document.documentElement.dataset.theme = resolved;
}
