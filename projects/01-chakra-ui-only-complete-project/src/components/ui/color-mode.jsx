import { useContext } from "react";
import { ColorModeContext } from "./themeContext";

export function useColorMode() {
    const context = useContext(ColorModeContext);
    if (!context) throw new Error("useColorMode must be used inside Provider");
    return {
        colorMode: context.resolvedTheme,
        theme: context.theme,
        setColorMode: context.setTheme,
        toggleColorMode: () => context.setTheme(context.resolvedTheme === "dark" ? "light" : "dark"),
    };
}
