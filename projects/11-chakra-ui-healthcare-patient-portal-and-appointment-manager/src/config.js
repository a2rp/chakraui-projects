export const config = {
    website: {
        name: "Harbor Health",
        description: "Your care, clearly organized.",
    },

    assets: {
        logo: `${import.meta.env.BASE_URL}logo.png`,
    },

    developer: {
        name: "Ashish Ranjan",
        links: {
            portfolio: "https://www.ashishranjan.net",
        },
    },

    navigation: [
        { path: "/", label: "Overview", load: () => import("./pages/home") },
        { path: "/appointments", label: "Appointments", load: () => import("./pages/appointments") },
        { path: "/records", label: "Health records", load: () => import("./pages/records") },
        { path: "/prescriptions", label: "Prescriptions", load: () => import("./pages/prescriptions") },
    ],
};
