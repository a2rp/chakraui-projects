const navigation = [
    { path: "/", label: "Overview", load: () => import("./pages/home") },
    { path: "/foundations", label: "Foundations", load: () => import("./pages/foundations") },
    { path: "/typography-icons", label: "Typography & Icons", load: () => import("./pages/typographyIcons") },
    { path: "/forms-inputs", label: "Forms & Inputs", load: () => import("./pages/formsInputs") },
    { path: "/buttons-actions", label: "Buttons & Actions", load: () => import("./pages/buttonsActions") },
    { path: "/data-display", label: "Data Display", load: () => import("./pages/dataDisplay") },
    { path: "/feedback-overlays", label: "Feedback & Overlays", load: () => import("./pages/feedbackOverlays") },
    { path: "/navigation", label: "Navigation", load: () => import("./pages/navigation") },
    { path: "/utilities", label: "Utilities", load: () => import("./pages/utilities") },
    { path: "/theme-studio", label: "Theme Studio", load: () => import("./pages/themeStudio") },
    { path: "/patterns", label: "Pattern Playground", load: () => import("./pages/patterns") },
    { path: "/component-catalog", label: "Component Catalog", load: () => import("./pages/componentCatalog") },
    { path: "/styling-platform", label: "Styling & Platform", load: () => import("./pages/stylingPlatform") },
];
const flattenRoutes = (items) => items.flatMap(({ children = [], ...item }) => [
    ...(item.path && item.load ? [item] : []),
    ...flattenRoutes(children),
]);
export const config = {
    website: {
        name: "Chakra UI Learning Hub",
        description: "Learn Chakra UI through practical, responsive component examples.",
    },
    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },
    developer: {
        name: "Ashish Ranjan",
        username: "a2rp",
        email: "ash.ranjan09@gmail.com",
        links: {
            portfolio: "https://www.ashishranjan.net",
            github: "https://github.com/a2rp",
            repositories: "https://github.com/a2rp?tab=repositories",
            linkedin: "https://www.linkedin.com/in/aashishranjan",
            facebook: "https://www.facebook.com/theash.ashish",
            youtube: "https://www.youtube.com/@ashishranjan-ashz",
            codepen: "https://codepen.io/ash1198",
        },
    },
    navigation,
    routes: flattenRoutes(navigation),
    settings: { goTopThreshold: 300, headerScrollThreshold: 72 },
};
