import { useContext } from "react";
import { BrandThemeContext } from "./brand-context";

export const useBrandTheme = () => {
    const context = useContext(BrandThemeContext);
    if (!context) throw new Error("useBrandTheme must be used inside BrandThemeProvider");
    return context;
};
