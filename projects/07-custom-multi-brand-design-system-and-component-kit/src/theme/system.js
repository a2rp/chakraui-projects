import {
    createSystem,
    defaultConfig,
    defineConfig,
    defineRecipe,
    defineSemanticTokens,
    defineSlotRecipe,
    defineTokens,
} from "@chakra-ui/react";
import { createScale } from "./palette";

const defaultScale = createScale("#5146e5");

const tokens = defineTokens({
    colors: {
        brand: Object.fromEntries(Object.entries(defaultScale).map(([step, value]) => [step, { value }])),
        neutral: {
            50: { value: "#f8f8fb" }, 100: { value: "#eeeef3" }, 200: { value: "#dedee7" },
            300: { value: "#c4c4d2" }, 400: { value: "#a4a4b8" }, 500: { value: "#85859b" },
            600: { value: "#68687d" }, 700: { value: "#505064" }, 800: { value: "#39394b" }, 900: { value: "#252535" },
        },
        success: { 500: { value: "#16835d" } },
        warning: { 500: { value: "#b36b12" } },
        danger: { 500: { value: "#c54552" } },
    },
    fonts: {
        heading: { value: "Inter, ui-sans-serif, system-ui, sans-serif" },
        body: { value: "Inter, ui-sans-serif, system-ui, sans-serif" },
        mono: { value: "ui-monospace, SFMono-Regular, Menlo, monospace" },
    },
    fontSizes: {
        xs: { value: "0.75rem" }, sm: { value: "0.875rem" }, md: { value: "1rem" },
        lg: { value: "1.125rem" }, xl: { value: "1.25rem" }, "2xl": { value: "1.5rem" },
        "3xl": { value: "1.875rem" }, "4xl": { value: "2.25rem" },
    },
    spacing: {
        1: { value: "0.25rem" }, 2: { value: "0.5rem" }, 3: { value: "0.75rem" },
        4: { value: "1rem" }, 5: { value: "1.25rem" }, 6: { value: "1.5rem" },
        8: { value: "2rem" }, 10: { value: "2.5rem" }, 12: { value: "3rem" }, 16: { value: "4rem" },
    },
    radii: { sm: { value: "0.5rem" }, md: { value: "0.75rem" }, lg: { value: "1rem" }, xl: { value: "1.25rem" }, full: { value: "9999px" } },
    shadows: { soft: { value: "0 16px 48px rgba(27, 28, 49, 0.08)" }, ring: { value: "0 0 0 3px rgba(81, 70, 229, 0.16)" } },
    durations: { fast: { value: "140ms" }, normal: { value: "220ms" } },
});

const semanticTokens = defineSemanticTokens({
    colors: {
        "canvas": { value: { _light: "{colors.neutral.50}", _dark: "#11121a" } },
        "panel": { value: { _light: "#ffffff", _dark: "#191a24" } },
        "panel.subtle": { value: { _light: "#f5f5f9", _dark: "#20212d" } },
        "fg": { value: { _light: "#20202d", _dark: "#f4f3fa" } },
        "fg.muted": { value: { _light: "#767689", _dark: "#a5a4b7" } },
        "line": { value: { _light: "#e7e7ee", _dark: "#30313e" } },
        "brand.solid": { value: { _light: "{colors.brand.600}", _dark: "{colors.brand.400}" } },
        "brand.emphasized": { value: { _light: "{colors.brand.700}", _dark: "{colors.brand.300}" } },
        "brand.contrast": { value: "#ffffff" },
        "brand.soft": { value: { _light: "{colors.brand.50}", _dark: "{colors.brand.900}" } },
        "state.success": { value: "{colors.success.500}" },
        "state.warning": { value: "{colors.warning.500}" },
        "state.danger": { value: "{colors.danger.500}" },
    },
});

const buttonRecipe = defineRecipe({
    base: { fontWeight: "600", borderRadius: "md", transitionDuration: "fast", _focusVisible: { outline: "2px solid", outlineColor: "brand.solid", outlineOffset: "2px" } },
    variants: {
        variant: {
            solid: { bg: "brand.solid", color: "brand.contrast", _hover: { bg: "brand.emphasized" } },
            subtle: { bg: "brand.soft", color: "brand.solid", _hover: { filter: "brightness(0.97)" } },
            outline: { bg: "transparent", color: "fg", borderWidth: "1px", borderColor: "line", _hover: { borderColor: "brand.solid", color: "brand.solid" } },
            ghost: { bg: "transparent", color: "fg.muted", _hover: { bg: "panel.subtle", color: "brand.solid" } },
        },
        size: {
            sm: { h: "9", px: "3", fontSize: "sm" },
            md: { h: "10", px: "4", fontSize: "sm" },
            lg: { h: "12", px: "5", fontSize: "md" },
        },
    },
    defaultVariants: { variant: "solid", size: "md" },
});

const badgeRecipe = defineRecipe({
    base: { borderRadius: "full", fontWeight: "600", px: "2.5", py: "1", fontSize: "xs" },
    variants: {
        tone: {
            brand: { bg: "brand.soft", color: "brand.solid" },
            success: { bg: "#e8f5ee", color: "state.success" },
            warning: { bg: "#fff2df", color: "state.warning" },
            danger: { bg: "#fbe9ec", color: "state.danger" },
        },
    },
    defaultVariants: { tone: "brand" },
});

const inputRecipe = defineRecipe({
    base: { bg: "panel", borderColor: "line", color: "fg", borderRadius: "md", _placeholder: { color: "fg.muted" }, _focusVisible: { borderColor: "brand.solid", boxShadow: "ring" } },
});

const cardSlotRecipe = defineSlotRecipe({
    slots: ["root", "header", "body", "footer"],
    base: {
        root: { bg: "panel", borderColor: "line", borderWidth: "1px", borderRadius: "lg", overflow: "hidden" },
        header: { px: "5", pt: "5", pb: "0" },
        body: { px: "5", py: "4" },
        footer: { px: "5", pb: "5", pt: "0", color: "fg.muted" },
    },
});

const config = defineConfig({
    theme: {
        tokens,
        semanticTokens,
        recipes: { button: buttonRecipe, badge: badgeRecipe, input: inputRecipe },
        slotRecipes: { card: cardSlotRecipe },
    },
});

export const system = createSystem(defaultConfig, config);
export { buttonRecipe, badgeRecipe, cardSlotRecipe };
