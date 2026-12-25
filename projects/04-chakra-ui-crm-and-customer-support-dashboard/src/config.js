export const config = {
    website: {
        name: "Northstar Support",
        description: "Customer and support workspace for Northstar Studio.",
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
        links: { portfolio: "https://www.ashishranjan.net" },
    },
    routes: [
        { path: "/", label: "Overview", load: () => import("./pages/home") },
        { path: "/customers", label: "Customers", load: () => import("./pages/customers") },
        { path: "/customers/:customerId", label: "Customer details", load: () => import("./pages/customerDetails") },
        { path: "/tickets", label: "Support tickets", load: () => import("./pages/tickets") },
        { path: "/tickets/:ticketId", label: "Ticket details", load: () => import("./pages/ticketDetails") },
        { path: "/reports", label: "Reports", load: () => import("./pages/reports") },
        { path: "/settings", label: "Settings", load: () => import("./pages/settings") },
    ],
};
