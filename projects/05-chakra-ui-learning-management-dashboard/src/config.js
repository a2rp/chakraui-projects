const navigation = [
    { path: "/", label: "Overview", load: () => import("./pages/home") },
    { path: "/courses", label: "Courses", load: () => import("./pages/courses") },
    { path: "/courses/:courseId", label: "Course details", load: () => import("./pages/courseDetails") },
    { path: "/students", label: "Students", load: () => import("./pages/students") },
    { path: "/students/:studentId", label: "Student profile", load: () => import("./pages/studentDetails") },
    { path: "/reports", label: "Reports", load: () => import("./pages/reports") },
    { path: "/settings", label: "Settings", load: () => import("./pages/settings") },
];

export const config = {
    website: {
        name: "Northstar Academy",
        description: "Learning management dashboard for courses, students, and progress.",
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

        support: {
            page: "https://a2rp-donation-page.netlify.app",
            buyMeACoffee: "https://buymeacoffee.com/a2rp",
            patreon: "https://www.patreon.com/a2rp",
        },
    },

    navigation,
    routes: navigation,

    settings: {
        goTopThreshold: 300,
        headerScrollThreshold: 72,
    },
};
