const mix = (color, target, amount) => {
    const from = color.slice(1);
    const to = target.slice(1);
    return `#${[0, 2, 4].map((index) => {
        const start = Number.parseInt(from.slice(index, index + 2), 16);
        const end = Number.parseInt(to.slice(index, index + 2), 16);
        return Math.round(start + (end - start) * amount).toString(16).padStart(2, "0");
    }).join("")}`;
};

export const createScale = (color) => ({
    50: mix(color, "#ffffff", 0.94),
    100: mix(color, "#ffffff", 0.86),
    200: mix(color, "#ffffff", 0.7),
    300: mix(color, "#ffffff", 0.5),
    400: mix(color, "#ffffff", 0.27),
    500: color,
    600: mix(color, "#000000", 0.12),
    700: mix(color, "#000000", 0.25),
    800: mix(color, "#000000", 0.4),
    900: mix(color, "#000000", 0.56),
});

export const brands = [
    { id: "indigo", name: "Indigo", color: "#5146e5", description: "Productivity" },
    { id: "teal", name: "Teal", color: "#0e8176", description: "Wellness" },
    { id: "coral", name: "Coral", color: "#d55340", description: "Commerce" },
];
