import { createContext, useContext, useEffect, useState } from "react";
import { ChakraProvider, defaultSystem, IconButton } from "@chakra-ui/react";
import { TbMoon, TbSun } from "react-icons/tb";

const ThemeContext = createContext(null);

export function Provider({ children }) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("kindline-theme") === "dark" ? "dark" : "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#142622" : "#f8faf9");
        try {
            localStorage.setItem("kindline-theme", theme);
        } catch {
            // The current theme still works when storage is unavailable.
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>
        </ThemeContext.Provider>
    );
}

export function ThemeToggle() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("ThemeToggle must be used inside Provider");
    const isDark = context.theme === "dark";
    return (
        <IconButton
            variant="outline"
            colorPalette="teal"
            size="sm"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => context.setTheme(isDark ? "light" : "dark")}
        >
            {isDark ? <TbSun aria-hidden="true" /> : <TbMoon aria-hidden="true" />}
        </IconButton>
    );
}
