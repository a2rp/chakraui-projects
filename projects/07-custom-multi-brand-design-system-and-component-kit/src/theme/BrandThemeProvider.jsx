import { useEffect, useMemo, useState } from "react";
import { brands, createScale } from "./palette";
import { BrandThemeContext } from "./brand-context";
const STORAGE_KEY = "brand-system-settings";

export const BrandThemeProvider = ({ children }) => {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            return {
                brand: brands.some((item) => item.id === saved?.brand) ? saved.brand : "indigo",
                mode: saved?.mode === "dark" ? "dark" : "light",
            };
        } catch {
            return { brand: "indigo", mode: "light" };
        }
    });

    useEffect(() => {
        const activeBrand = brands.find((item) => item.id === settings.brand) ?? brands[0];
        const root = document.documentElement;
        root.dataset.theme = settings.mode;
        root.dataset.brand = activeBrand.id;
        const scale = createScale(activeBrand.color);
        Object.entries(scale).forEach(([step, color]) => {
            root.style.setProperty(`--chakra-colors-brand-${step}`, color);
        });
        const semanticColors = settings.mode === "dark"
            ? { canvas: "#11121a", panel: "#191a24", "panel-subtle": "#20212d", fg: "#f4f3fa", "fg-muted": "#a5a4b7", line: "#30313e", "brand-solid": scale[400], "brand-emphasized": scale[300], "brand-contrast": "#11121a", "brand-soft": scale[900] }
            : { canvas: "#f8f8fb", panel: "#ffffff", "panel-subtle": "#f5f5f9", fg: "#20202d", "fg-muted": "#767689", line: "#e7e7ee", "brand-solid": scale[600], "brand-emphasized": scale[700], "brand-contrast": "#ffffff", "brand-soft": scale[50] };
        Object.entries(semanticColors).forEach(([token, color]) => {
            root.style.setProperty(`--chakra-colors-${token}`, color);
        });
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch {
            // Keep the theme interactive when browser storage is unavailable.
        }
    }, [settings]);

    const value = useMemo(() => ({
        ...settings,
        activeBrand: brands.find((item) => item.id === settings.brand) ?? brands[0],
        brands,
        setBrand: (brand) => setSettings((current) => ({ ...current, brand })),
        toggleMode: () => setSettings((current) => ({ ...current, mode: current.mode === "light" ? "dark" : "light" })),
    }), [settings]);

    return <BrandThemeContext.Provider value={value}>{children}</BrandThemeContext.Provider>;
};
