import { useMemo, useRef, useState } from "react";
import { Box, Button, Heading, Input, Text } from "@chakra-ui/react";
import { ArrowUpRight, BookOpen, Edit3, Plus, Search, Trash2, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const emptyCourse = { title: "", category: "Design", instructor: "", lessons: 10, status: "Draft" };

const Courses = () => {
    const { courses, addCourse, updateCourse, deleteCourse } = useLearning();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All categories");
    const [status, setStatus] = useState("All statuses");
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(emptyCourse);
    const dialog = useRef(null);
    const categories = useMemo(() => ["All categories", ...new Set(courses.map((course) => course.category))], [courses]);
    const filtered = courses.filter((course) => `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(search.toLowerCase()) && (category === "All categories" || course.category === category) && (status === "All statuses" || course.status === status));

    const openCreate = () => { setEditing(null); setForm(emptyCourse); dialog.current?.showModal(); };
    const openEdit = (course) => { setEditing(course); setForm({ title: course.title, category: course.category, instructor: course.instructor, lessons: course.lessons, status: course.status }); dialog.current?.showModal(); };
    const closeDialog = () => dialog.current?.close();
    const submit = (event) => {
        event.preventDefault();
        const payload = { ...form, lessons: Number(form.lessons) || 1 };
        if (editing) updateCourse(editing.id, payload);
        else addCourse({ ...payload, students: 0, completion: 0, color: "#4263eb" });
        closeDialog();
    };
    const remove = (course) => {
        if (window.confirm(`Delete “${course.title}”?`)) deleteCourse(course.id);
    };

    return <section className={styles.page}>
        <div className={styles.heading}><div><Text className={styles.eyebrow}>LEARNING CONTENT</Text><Heading size="xl">Courses</Heading><Text className={styles.subheading}>Create and manage the learning paths in your academy.</Text></div><Button colorPalette="blue" size="sm" onClick={openCreate}><Plus size={16} /> Add course</Button></div>
        <Box className={styles.toolbar}>
            <label className={styles.search}><Search size={17} /><Input type="search" aria-label="Search courses" placeholder="Search courses or instructors" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
            <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>{["All statuses", "Published", "Draft"].map((item) => <option key={item}>{item}</option>)}</select>
        </Box>
        <div className={styles.resultLine}><Text>{filtered.length} {filtered.length === 1 ? "course" : "courses"}</Text><Text>Demo workspace data</Text></div>
        {filtered.length ? <div className={styles.grid}>{filtered.map((course) => <Box key={course.id} className={styles.card}>
            <div className={styles.cardTop}><span className={styles.category}>{course.category}</span><span className={`${styles.status} ${course.status === "Published" ? styles.published : styles.draft}`}>{course.status}</span></div>
            <span className={styles.courseIcon} style={{ "--course-color": course.color || "#4263eb" }}><BookOpen size={19} /></span>
            <Heading size="md" className={styles.courseTitle}>{course.title}</Heading>
            <Text className={styles.instructor}>By {course.instructor || "Instructor to be assigned"}</Text>
            <div className={styles.meta}><span><BookOpen size={14} /> {course.lessons} lessons</span><span><Users size={14} /> {course.students} students</span></div>
            <div className={styles.progressHead}><span>Average completion</span><b>{course.completion}%</b></div>
            <div className={styles.progress}><span style={{ width: `${course.completion}%` }} /></div>
            <div className={styles.cardActions}><NavLink to={`/courses/${course.id}`} className={styles.detailsLink}>Course details <ArrowUpRight size={15} /></NavLink><div><Button variant="ghost" size="xs" aria-label={`Edit ${course.title}`} onClick={() => openEdit(course)}><Edit3 size={15} /></Button><Button variant="ghost" size="xs" colorPalette="red" aria-label={`Delete ${course.title}`} onClick={() => remove(course)}><Trash2 size={15} /></Button></div></div>
        </Box>)}</div> : <Box className={styles.empty}><BookOpen size={28} /><Heading size="md">No courses found</Heading><Text>Try another search or clear the filters.</Text><Button variant="outline" size="sm" onClick={() => { setSearch(""); setCategory("All categories"); setStatus("All statuses"); }}>Clear filters</Button></Box>}

        <dialog ref={dialog} className={styles.dialog} onClose={() => setEditing(null)}>
            <form className={styles.form} onSubmit={submit}>
                <div className={styles.dialogTitle}><div><Heading size="md">{editing ? "Edit course" : "Create course"}</Heading><Text>Course details are saved in this browser.</Text></div><button type="button" className={styles.close} aria-label="Close" onClick={closeDialog}>×</button></div>
                <label>Course title<Input required maxLength={80} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Foundations of UX" /></label>
                <div className={styles.formRow}><label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{["Design", "Development", "Data", "Business", "Marketing"].map((item) => <option key={item}>{item}</option>)}</select></label><label>Lessons<Input type="number" min="1" max="200" required value={form.lessons} onChange={(event) => setForm({ ...form, lessons: event.target.value })} /></label></div>
                <label>Instructor<Input required maxLength={60} value={form.instructor} onChange={(event) => setForm({ ...form, instructor: event.target.value })} placeholder="Instructor name" /></label>
                <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Draft</option><option>Published</option></select></label>
                <div className={styles.formActions}><Button type="button" variant="outline" onClick={closeDialog}>Cancel</Button><Button type="submit" colorPalette="blue">{editing ? "Save changes" : "Create course"}</Button></div>
            </form>
        </dialog>
    </section>;
};

export default Courses;
