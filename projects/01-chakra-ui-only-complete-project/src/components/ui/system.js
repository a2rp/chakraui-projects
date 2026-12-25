import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const taskflowConfig = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    50: { value: "#eff6ff" },
                    100: { value: "#dbeafe" },
                    200: { value: "#bfdbfe" },
                    300: { value: "#93c5fd" },
                    400: { value: "#60a5fa" },
                    500: { value: "#3b82f6" },
                    600: { value: "#2563eb" },
                    700: { value: "#1d4ed8" },
                    800: { value: "#1e40af" },
                    900: { value: "#1e3a8a" },
                },
            },
            fonts: {
                heading: { value: "Inter, ui-sans-serif, system-ui, sans-serif" },
                body: { value: "Inter, ui-sans-serif, system-ui, sans-serif" },
            },
        },
    },
});

export const system = createSystem(defaultConfig, taskflowConfig);
