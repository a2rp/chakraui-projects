import { useEffect, useMemo, useState } from "react";
import { seedCourses, seedStudents } from "../data/learningData";
import { LearningContext } from "./learningContext";
const COURSES_KEY = "northstar-academy-courses";
const STUDENTS_KEY = "northstar-academy-students";

const readStorage = (key, fallback) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
};

const makeId = (prefix) => `${prefix}-${globalThis.crypto?.randomUUID?.() || Date.now()}`;

export const LearningProvider = ({ children }) => {
    const [courses, setCourses] = useState(() => readStorage(COURSES_KEY, seedCourses));
    const [students, setStudents] = useState(() => readStorage(STUDENTS_KEY, seedStudents));

    useEffect(() => {
        try { localStorage.setItem(COURSES_KEY, JSON.stringify(courses)); } catch { /* storage may be unavailable */ }
    }, [courses]);
    useEffect(() => {
        try { localStorage.setItem(STUDENTS_KEY, JSON.stringify(students)); } catch { /* storage may be unavailable */ }
    }, [students]);

    const value = useMemo(() => ({
        courses,
        students,
        addCourse: (course) => setCourses((items) => [{ ...course, id: makeId("course"), students: 0, completion: 0, updated: "Just now" }, ...items]),
        updateCourse: (id, updates) => setCourses((items) => items.map((item) => item.id === id ? { ...item, ...updates, updated: "Just now" } : item)),
        deleteCourse: (id) => setCourses((items) => items.filter((item) => item.id !== id)),
        addStudent: (student) => setStudents((items) => [{ ...student, id: makeId("student"), progress: 0, status: "Active", joined: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) }, ...items]),
        updateStudent: (id, updates) => setStudents((items) => items.map((item) => item.id === id ? { ...item, ...updates } : item)),
        deleteStudent: (id) => setStudents((items) => items.filter((item) => item.id !== id)),
        resetData: () => { setCourses(seedCourses); setStudents(seedStudents); },
    }), [courses, students]);

    return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};
