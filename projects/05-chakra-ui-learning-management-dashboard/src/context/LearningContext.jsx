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
        updateCourse: (id, updates) => {
            const existing = courses.find((item) => item.id === id);
            setCourses((items) => items.map((item) => item.id === id ? { ...item, ...updates, updated: "Just now" } : item));
            if (existing && updates.title && updates.title !== existing.title) {
                setStudents((items) => items.map((student) => student.course === existing.title ? { ...student, course: updates.title } : student));
            }
        },
        deleteCourse: (id) => setCourses((items) => items.filter((item) => item.id !== id)),
        addStudent: (student) => {
            setStudents((items) => [{ ...student, id: makeId("student"), progress: 0, status: "Active", joined: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) }, ...items]);
            if (student.course) setCourses((items) => items.map((course) => course.title === student.course ? { ...course, students: course.students + 1 } : course));
        },
        updateStudent: (id, updates) => {
            const existing = students.find((item) => item.id === id);
            const nextStudents = students.map((item) => item.id === id ? { ...item, ...updates } : item);
            setStudents(nextStudents);
            if (existing && existing.course !== updates.course) {
                setCourses((items) => items.map((course) => course.title === existing.course ? { ...course, students: Math.max(0, course.students - 1) } : course.title === updates.course ? { ...course, students: course.students + 1 } : course));
            }
            if (existing && updates.progress !== undefined) {
                const touchedCourses = new Set([existing.course, updates.course]);
                setCourses((items) => items.map((course) => {
                    if (!touchedCourses.has(course.title)) return course;
                    const enrolled = nextStudents.filter((student) => student.course === course.title);
                    if (enrolled.length === 0) return course;
                    const completion = Math.round(enrolled.reduce((total, student) => total + student.progress, 0) / enrolled.length);
                    return { ...course, completion };
                }));
            }
        },
        deleteStudent: (id) => {
            const existing = students.find((item) => item.id === id);
            setStudents((items) => items.filter((item) => item.id !== id));
            if (existing?.course) setCourses((items) => items.map((course) => course.title === existing.course ? { ...course, students: Math.max(0, course.students - 1) } : course));
        },
        resetData: () => { setCourses(seedCourses); setStudents(seedStudents); },
    }), [courses, students]);

    return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};
