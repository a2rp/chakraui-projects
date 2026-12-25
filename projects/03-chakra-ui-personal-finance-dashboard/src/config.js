const navigation = [
    { path: "/", label: "Overview" },
    { path: "/transactions", label: "Transactions" },
    { path: "/budgets", label: "Budgets" },
    { path: "/accounts", label: "Accounts" },
    { path: "/reports", label: "Reports" },
    { path: "/settings", label: "Settings" },
];

export const config = {
    website: {
        name: "Northstar Finance",
        description: "A clear, thoughtful personal finance dashboard demo.",
    },
    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },
    developer: {
        name: "Ashish Ranjan",
        links: { portfolio: "https://www.ashishranjan.net" },
    },
    navigation,
    routes: navigation.map(({ path, label }) => ({
        path,
        label,
        load: path === "/" ? () => import("./pages/overview") : path === "/transactions" ? () => import("./pages/transactions") : path === "/budgets" ? () => import("./pages/budgets") : path === "/accounts" ? () => import("./pages/accounts") : path === "/reports" ? () => import("./pages/reports") : path === "/settings" ? () => import("./pages/settings") : () => import("./pages/placeholder"),
    })),
    settings: { goTopThreshold: 480 },
};
