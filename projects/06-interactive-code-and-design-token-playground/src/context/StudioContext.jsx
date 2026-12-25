import { useEffect, useMemo, useState } from "react";
import { StudioContext } from "./studio-context";
import { normalizeBrandColor } from "../data/tokens";

const STORAGE_KEY = "token-studio-settings";
const initial = { brand: "#635bff", mode: "light", radius: "16px", preset: "violet" };
export const StudioProvider = ({ children }) => {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            return saved ? { ...initial, ...saved, brand: normalizeBrandColor(saved.brand) } : initial;
        } catch { return initial; }
    });

    useEffect(() => {
        document.documentElement.dataset.theme = settings.mode;
        document.documentElement.style.setProperty("--brand", settings.brand);
        document.documentElement.style.setProperty("--brand-soft", `${settings.brand}18`);
        document.documentElement.style.setProperty("--card-radius", settings.radius);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* Browser storage may be disabled. */ }
    }, [settings]);

    const value = useMemo(() => ({
        ...settings,
        setBrand: (brand) => setSettings((current) => ({ ...current, brand: normalizeBrandColor(brand, current.brand), preset: "custom" })),
        setPreset: (preset, brand) => setSettings((current) => ({ ...current, preset, brand: normalizeBrandColor(brand, current.brand) })),
        setRadius: (radius) => setSettings((current) => ({ ...current, radius })),
        toggleMode: () => setSettings((current) => ({ ...current, mode: current.mode === "light" ? "dark" : "light" })),
        reset: () => setSettings(initial),
    }), [settings]);

    return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
};
