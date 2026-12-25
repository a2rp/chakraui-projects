import { useTheme } from "next-themes";

export const useColorMode = () => {
    const { resolvedTheme, setTheme } = useTheme();
    const colorMode = resolvedTheme === "dark" ? "dark" : "light";
    return {
        colorMode,
        toggleColorMode: () => setTheme(colorMode === "dark" ? "light" : "dark"),
    };
};
