export const config = {
    name: "Kindline",
    description: "Inclusive Chakra UI interaction patterns",
    author: "Ashish Ranjan",
    portfolio: "https://www.ashishranjan.net",
    navigation: [
        { path: "/", label: "Overview", load: () => import("./pages/home") },
        { path: "/keyboard-focus", label: "Keyboard & focus", load: () => import("./pages/keyboardFocus") },
        { path: "/forms", label: "Accessible forms", load: () => import("./pages/forms") },
        { path: "/feedback", label: "Dialogs & feedback", load: () => import("./pages/feedback") },
    ],
};

export const routes = config.navigation;
