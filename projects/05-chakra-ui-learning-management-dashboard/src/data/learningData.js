export const seedCourses = [
    { id: "course-01", title: "Product Design Essentials", category: "Design", instructor: "Maya Patel", students: 128, lessons: 18, completion: 72, color: "#7664e8", status: "Published", updated: "Today" },
    { id: "course-02", title: "Modern React Development", category: "Development", instructor: "Ethan Brooks", students: 96, lessons: 24, completion: 58, color: "#3186d8", status: "Published", updated: "Yesterday" },
    { id: "course-03", title: "Data Storytelling with SQL", category: "Data", instructor: "Nina Gomez", students: 74, lessons: 16, completion: 81, color: "#e58c48", status: "Published", updated: "2 days ago" },
    { id: "course-04", title: "Leading Remote Teams", category: "Business", instructor: "Omar Reed", students: 53, lessons: 12, completion: 44, color: "#31a78e", status: "Draft", updated: "3 days ago" },
];

export const seedStudents = [
    { id: "student-01", name: "Ava Thompson", email: "ava.thompson@example.com", course: "Product Design Essentials", progress: 86, joined: "Dec 18, 2026", status: "Active" },
    { id: "student-02", name: "Noah Williams", email: "noah.williams@example.com", course: "Modern React Development", progress: 64, joined: "Dec 16, 2026", status: "Active" },
    { id: "student-03", name: "Mia Chen", email: "mia.chen@example.com", course: "Data Storytelling with SQL", progress: 92, joined: "Dec 14, 2026", status: "Active" },
    { id: "student-04", name: "Liam Johnson", email: "liam.johnson@example.com", course: "Product Design Essentials", progress: 28, joined: "Dec 12, 2026", status: "At risk" },
    { id: "student-05", name: "Sophia Martinez", email: "sophia.martinez@example.com", course: "Modern React Development", progress: 47, joined: "Dec 10, 2026", status: "Active" },
    { id: "student-06", name: "Lucas Brown", email: "lucas.brown@example.com", course: "Data Storytelling with SQL", progress: 100, joined: "Dec 8, 2026", status: "Completed" },
];

export const seedSessions = [
    { time: "10:30 AM", title: "Design critique: mobile flows", host: "Maya Patel", type: "Live class", color: "purple" },
    { time: "1:00 PM", title: "React state patterns Q&A", host: "Ethan Brooks", type: "Office hours", color: "blue" },
    { time: "3:30 PM", title: "SQL lab: window functions", host: "Nina Gomez", type: "Workshop", color: "orange" },
];

export const seedActivity = [
    { name: "Ava Thompson", action: "completed a lesson", subject: "Design systems foundations", time: "12 min ago", initials: "AT", tone: "lavender" },
    { name: "Ethan Brooks", action: "published a new lesson", subject: "React Server Components", time: "48 min ago", initials: "EB", tone: "blue" },
    { name: "Mia Chen", action: "earned a certificate", subject: "SQL for Analysts", time: "2 hours ago", initials: "MC", tone: "green" },
];
