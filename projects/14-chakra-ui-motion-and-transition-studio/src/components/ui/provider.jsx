import { useEffect, useState } from "react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { PreferencesContext } from "./preferences";

export function Provider({ children }) {
    const [theme, setTheme] = useState(() => {
        try { return localStorage.getItem("tempo-theme") === "dark" ? "dark" : "light"; }
        catch { return "light"; }
    });
    const [motionPreference, setMotionPreference] = useState(() => {
        try { return localStorage.getItem("tempo-motion") === "reduced" ? "reduced" : "system"; }
        catch { return "system"; }
    });

    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        root.dataset.theme = theme;
        root.dataset.motion = motionPreference;
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#18181b" : "#ffffff");
        try { localStorage.setItem("tempo-theme", theme); localStorage.setItem("tempo-motion", motionPreference); }
        catch { /* Preferences stay active for this session if storage is unavailable. */ }
    }, [theme, motionPreference]);

    return <PreferencesContext.Provider value={{ theme, setTheme, motionPreference, setMotionPreference }}><ChakraProvider value={defaultSystem}>{children}</ChakraProvider></PreferencesContext.Provider>;
}
