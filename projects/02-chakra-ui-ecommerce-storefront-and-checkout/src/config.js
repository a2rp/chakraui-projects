export const config = {
    website: {
        name: "Northstar Market",
        description: "Thoughtful goods for the everyday.",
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
    navigation: [
        { path: "/", label: "Home" },
        { path: "/shop", label: "Shop" },
        { path: "/wishlist", label: "Wishlist" },
        { path: "/cart", label: "Cart" },
    ],
    routes: [
        { path: "/", label: "Home", load: () => import("./pages/home") },
        { path: "/shop", label: "Shop", load: () => import("./pages/placeholder") },
        { path: "/product/:slug", label: "Product", load: () => import("./pages/placeholder") },
        { path: "/cart", label: "Your bag", load: () => import("./pages/placeholder") },
        { path: "/checkout", label: "Checkout", load: () => import("./pages/placeholder") },
        { path: "/order-confirmation", label: "Order confirmed", load: () => import("./pages/placeholder") },
        { path: "/wishlist", label: "Your wishlist", load: () => import("./pages/placeholder") },
        { path: "/about", label: "Our story", load: () => import("./pages/placeholder") },
        { path: "/help", label: "Help & contact", load: () => import("./pages/placeholder") },
        { path: "/shipping", label: "Shipping & returns", load: () => import("./pages/placeholder") },
        { path: "/privacy", label: "Privacy", load: () => import("./pages/placeholder") },
    ],
    settings: { goTopThreshold: 300 },
};
