export const presets = [
    { id: "violet", name: "Studio violet", color: "#635bff" },
    { id: "ocean", name: "Ocean blue", color: "#1677ff" },
    { id: "forest", name: "Forest green", color: "#168a67" },
    { id: "sunset", name: "Sunset coral", color: "#e35d78" },
];

export const normalizeBrandColor = (value, fallback = "#635bff") => {
    if (typeof value !== "string") return fallback;
    const color = value.trim();
    if (/^#[\da-f]{6}$/i.test(color)) return color.toLowerCase();
    if (/^#[\da-f]{3}$/i.test(color)) {
        return `#${[...color.slice(1)].map((channel) => `${channel}${channel}`).join("")}`.toLowerCase();
    }

    const rgb = color.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*[\d.]+)?\s*\)$/i);
    if (!rgb) return fallback;
    const channels = rgb.slice(1, 4).map((channel) => {
        const number = Number(channel);
        return Number.isFinite(number) ? Math.min(255, Math.max(0, Math.round(number))) : 0;
    });
    return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
};

export const mixColor = (source, target, amount) => {
    const from = normalizeBrandColor(source).slice(1);
    const to = normalizeBrandColor(target).slice(1);
    const channels = [0, 2, 4].map((index) => {
        const start = Number.parseInt(from.slice(index, index + 2), 16);
        const end = Number.parseInt(to.slice(index, index + 2), 16);
        return Math.round(start + (end - start) * amount).toString(16).padStart(2, "0");
    });
    return `#${channels.join("")}`;
};

export const createPalette = (brand) => ({
    50: mixColor(brand, "#ffffff", .94),
    100: mixColor(brand, "#ffffff", .86),
    200: mixColor(brand, "#ffffff", .7),
    300: mixColor(brand, "#ffffff", .5),
    400: mixColor(brand, "#ffffff", .27),
    500: normalizeBrandColor(brand),
    600: mixColor(brand, "#000000", .12),
    700: mixColor(brand, "#000000", .25),
    800: mixColor(brand, "#000000", .4),
    900: mixColor(brand, "#000000", .56),
});

export const buildThemeCode = (brand, radius) => {
    const palette = createPalette(brand);
    return `import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";\n\nconst config = defineConfig({\n  theme: {\n    tokens: {\n      colors: {\n        brand: {\n${Object.entries(palette).map(([step, color]) => `          ${step}: { value: "${color}" },`).join("\n")}\n        },\n      },\n      radii: { card: { value: "${radius}" } },\n    },\n  },\n});\n\nexport const system = createSystem(defaultConfig, config);`;
};
