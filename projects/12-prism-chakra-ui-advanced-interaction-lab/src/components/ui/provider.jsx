import { createContext, useContext, useEffect, useState } from "react";
import { ChakraProvider, defaultSystem, IconButton } from "@chakra-ui/react";
import { TbMoon, TbSun } from "react-icons/tb";

const ThemeContext = createContext(null);

export function Provider({ children }) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("prism-theme") === "dark" ? "dark" : "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#10121b" : "#f6f7fb");
        try {
            localStorage.setItem("prism-theme", theme);
        } catch {
            // Theme switching remains available for this session.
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
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            variant="outline"
            size="sm"
            onClick={() => context.setTheme(isDark ? "light" : "dark")}
        >
            {isDark ? <TbSun /> : <TbMoon />}
        </IconButton>
    );
}
