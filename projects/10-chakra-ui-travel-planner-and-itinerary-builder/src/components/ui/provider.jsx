import { createContext, useContext, useEffect, useState } from "react";
import { ChakraProvider, defaultSystem, IconButton } from "@chakra-ui/react";
import { TbMoon, TbSun } from "react-icons/tb";

const ThemeContext = createContext(null);

export function Provider({ children }) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("northstar-atlas-theme") === "dark" ? "dark" : "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem("northstar-atlas-theme", theme);
        } catch {
            // The theme still works for this page when storage is unavailable.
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
            variant="ghost"
            size="sm"
            onClick={() => context.setTheme(isDark ? "light" : "dark")}
        >
            {isDark ? <TbSun /> : <TbMoon />}
        </IconButton>
    );
}
