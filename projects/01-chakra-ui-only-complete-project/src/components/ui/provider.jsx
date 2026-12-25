import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./system";
import { ColorModeContext } from "./themeContext";
import { readTheme, resolveTheme } from "./theme";

function subscribeSystemTheme(onChange) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function Provider({ children }) {
    const [theme, setThemeState] = useState(readTheme);
    const systemTheme = useSyncExternalStore(subscribeSystemTheme, getSystemTheme, () => "light");
    const resolvedTheme = theme === "system" ? systemTheme : resolveTheme(theme);
    const setTheme = useCallback((nextTheme) => {
        setThemeState(nextTheme);
        try {
            localStorage.setItem("taskflow-theme", nextTheme);
        } catch {
            // Theme still changes for this page session.
        }
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
        document.documentElement.dataset.theme = resolvedTheme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolvedTheme === "dark" ? "#111827" : "#ffffff");
    }, [resolvedTheme]);

    const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);
    return <ColorModeContext.Provider value={value}><ChakraProvider value={system}>{children}</ChakraProvider></ColorModeContext.Provider>;
}
