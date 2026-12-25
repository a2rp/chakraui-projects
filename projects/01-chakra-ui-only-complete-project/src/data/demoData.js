export const members = [
    { id: "usr-ashish", name: "Ashish Ranjan", initials: "AR", role: "Product lead", color: "blue" },
    { id: "usr-priya", name: "Priya Shah", initials: "PS", role: "Frontend developer", color: "purple" },
    { id: "usr-jordan", name: "Jordan Lee", initials: "JL", role: "Designer", color: "green" },
    { id: "usr-morgan", name: "Morgan Chen", initials: "MC", role: "QA engineer", color: "orange" },
];

export const projects = [
    { id: "prj-northstar", key: "TASK", name: "Taskflow Web", description: "Ship a polished issue workflow and project overview.", status: "Active", color: "blue", leadId: "usr-ashish", dueDate: "2027-01-16" },
    { id: "prj-marketing", key: "SITE", name: "Marketing Website", description: "Refresh the product story and launch pages.", status: "Active", color: "teal", leadId: "usr-jordan", dueDate: "2027-01-22" },
    { id: "prj-mobile", key: "MOB", name: "Mobile Companion", description: "Plan a focused mobile experience for the team.", status: "Planned", color: "purple", leadId: "usr-priya", dueDate: "2027-02-08" },
];

export const initialIssues = [
    { id: "TASK-101", projectId: "prj-northstar", title: "Add sprint progress summary to overview", description: "Give the team a quick view of completed work and remaining capacity.", status: "In progress", priority: "High", assigneeId: "usr-ashish", labels: ["dashboard", "sprint"], dueDate: "2026-12-29", estimate: 5, sprint: "Sprint 12", createdAt: "2026-12-18" },
    { id: "TASK-102", projectId: "prj-northstar", title: "Polish issue detail panel", description: "Improve the hierarchy of metadata, activity, and comments.", status: "In review", priority: "Medium", assigneeId: "usr-priya", labels: ["issues", "ux"], dueDate: "2026-12-30", estimate: 3, sprint: "Sprint 12", createdAt: "2026-12-19" },
    { id: "TASK-103", projectId: "prj-northstar", title: "Add keyboard shortcuts to board", description: "Document and implement the most useful board shortcuts.", status: "To do", priority: "Low", assigneeId: "usr-morgan", labels: ["accessibility"], dueDate: "2027-01-05", estimate: 2, sprint: "Sprint 12", createdAt: "2026-12-20" },
    { id: "TASK-104", projectId: "prj-northstar", title: "Fix dark theme chart labels", description: "Raise contrast for axis labels and legends in dark mode.", status: "Done", priority: "High", assigneeId: "usr-priya", labels: ["bug", "reports"], dueDate: "2026-12-23", estimate: 2, sprint: "Sprint 12", createdAt: "2026-12-16" },
    { id: "SITE-201", projectId: "prj-marketing", title: "Review homepage messaging", description: "Align the top-level story with the latest positioning.", status: "In progress", priority: "Medium", assigneeId: "usr-jordan", labels: ["content"], dueDate: "2027-01-04", estimate: 3, sprint: "Sprint 3", createdAt: "2026-12-21" },
    { id: "SITE-202", projectId: "prj-marketing", title: "Prepare launch page visuals", description: "Create a visual set for the upcoming product launch.", status: "To do", priority: "Low", assigneeId: "usr-jordan", labels: ["design"], dueDate: "2027-01-12", estimate: 5, sprint: "Sprint 3", createdAt: "2026-12-22" },
];

export const issueStatuses = ["To do", "In progress", "In review", "Done"];
export const priorities = ["Low", "Medium", "High", "Urgent"];
export const defaultSprint = { id: "spr-12", name: "Sprint 12", goal: "Ship a polished issue workflow and project overview.", startsAt: "2026-12-21", endsAt: "2027-01-03", state: "Active" };
