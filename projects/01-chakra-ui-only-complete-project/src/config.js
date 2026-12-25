const navigation = [
    { path: "/", label: "Overview", icon: "overview" },
    { path: "/projects", label: "Projects", icon: "projects" },
    { path: "/projects/prj-northstar/board", label: "Sprint board", icon: "board" },
    { path: "/issues", label: "Issues", icon: "issues" },
    { path: "/reports", label: "Reports", icon: "reports" },
    { path: "/team", label: "Team", icon: "team" },
    { path: "/settings", label: "Settings", icon: "settings" },
];

export const config = {
    website: {
        name: "Taskflow",
        description: "A calm workspace for planning projects and moving team work forward.",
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
    routes: [
        { path: "/", label: "Overview", load: () => import("./pages/home") },
        { path: "/projects", label: "Projects", load: () => import("./pages/projects") },
        { path: "/projects/:projectId", label: "Project details", load: () => import("./pages/projectDetails") },
        { path: "/projects/:projectId/board", label: "Sprint board", load: () => import("./pages/board") },
        { path: "/issues", label: "Issues", load: () => import("./pages/issues") },
        { path: "/issues/:issueId", label: "Issue details", load: () => import("./pages/issueDetails") },
        { path: "/reports", label: "Reports", load: () => import("./pages/reports") },
        { path: "/team", label: "Team", load: () => import("./pages/team") },
        { path: "/settings", label: "Settings", load: () => import("./pages/settings") },
    ],
};
