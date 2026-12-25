import { useMemo, useRef, useState } from "react";
import { Box, Button, Heading, Input, Text } from "@chakra-ui/react";
import { Plus, Search, Trash2, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const blankStudent = { name: "", email: "", course: "", status: "Active" };

const Students = () => {
    const { students, courses, addStudent, updateStudent, deleteStudent } = useLearning();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(blankStudent);
    const dialog = useRef(null);
    const filtered = useMemo(() => students.filter((student) => `${student.name} ${student.email} ${student.course}`.toLowerCase().includes(search.toLowerCase()) && (status === "All statuses" || student.status === status)), [students, search, status]);
    const openCreate = () => { setEditing(null); setForm({ ...blankStudent, course: courses[0]?.title || "" }); dialog.current?.showModal(); };
    const openEdit = (student) => { setEditing(student); setForm({ name: student.name, email: student.email, course: student.course, status: student.status }); dialog.current?.showModal(); };
    const close = () => dialog.current?.close();
    const save = (event) => {
        event.preventDefault();
        if (editing) updateStudent(editing.id, form);
        else addStudent(form);
        close();
    };
    const remove = (student) => { if (window.confirm(`Remove ${student.name} from the demo workspace?`)) deleteStudent(student.id); };

    return <section className={styles.page}>
        <div className={styles.heading}><div><Text className={styles.eyebrow}>LEARNER DIRECTORY</Text><Heading size="xl">Students</Heading><Text className={styles.subheading}>Manage learners and their course enrollments.</Text></div><Button colorPalette="blue" size="sm" onClick={openCreate}><Plus size={16} /> Add student</Button></div>
        <div className={styles.stats}><Box><span>Total learners</span><strong>{students.length}</strong></Box><Box><span>Active</span><strong>{students.filter((student) => student.status === "Active").length}</strong></Box><Box><span>Completed</span><strong>{students.filter((student) => student.status === "Completed").length}</strong></Box></div>
        <Box className={styles.panel}>
            <div className={styles.toolbar}><label className={styles.search}><Search size={16} /><Input type="search" aria-label="Search students" placeholder="Search name, email, or course" value={search} onChange={(event) => setSearch(event.target.value)} /></label><select aria-label="Filter students by status" value={status} onChange={(event) => setStatus(event.target.value)}>{["All statuses", "Active", "At risk", "Completed"].map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className={styles.tableWrap}><table className={styles.table}><thead><tr><th>Student</th><th>Enrolled course</th><th>Progress</th><th>Status</th><th>Joined</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead><tbody>{filtered.map((student) => <tr key={student.id}>
                <td><div className={styles.person}><span>{student.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</span><div><NavLink to={`/students/${student.id}`}>{student.name}</NavLink><small>{student.email}</small></div></div></td>
                <td>{student.course || "Not enrolled"}</td>
                <td><div className={styles.progressCell}><span>{student.progress}%</span><div><i style={{ width: `${student.progress}%` }} /></div></div></td>
                <td><span className={`${styles.status} ${student.status === "Active" ? styles.active : student.status === "Completed" ? styles.completed : styles.risk}`}>{student.status}</span></td>
                <td>{student.joined}</td><td><div className={styles.actions}><Button variant="ghost" size="xs" aria-label={`Edit ${student.name}`} onClick={() => openEdit(student)}>Edit</Button><Button variant="ghost" size="xs" colorPalette="red" aria-label={`Remove ${student.name}`} onClick={() => remove(student)}><Trash2 size={14} /></Button></div></td>
            </tr>)}</tbody></table></div>
            {filtered.length === 0 && <div className={styles.empty}><Users size={26} /><strong>No students found</strong><span>Try another search or status filter.</span></div>}
            <div className={styles.tableFoot}>Showing {filtered.length} of {students.length} learners</div>
        </Box>
        <dialog ref={dialog} className={styles.dialog} onClose={() => setEditing(null)}><form className={styles.form} onSubmit={save}>
            <div className={styles.dialogHead}><div><Heading size="md">{editing ? "Edit student" : "Add student"}</Heading><Text>Choose the learner’s course enrollment.</Text></div><button className={styles.close} type="button" aria-label="Close" onClick={close}>×</button></div>
            <label>Full name<Input required maxLength={70} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Student name" /></label>
            <label>Email address<Input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="student@example.com" /></label>
            <label>Course enrollment<select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}><option value="">Not enrolled</option>{courses.map((course) => <option key={course.id}>{course.title}</option>)}</select></label>
            {editing && <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Active</option><option>At risk</option><option>Completed</option></select></label>}
            <div className={styles.formActions}><Button type="button" variant="outline" onClick={close}>Cancel</Button><Button type="submit" colorPalette="blue">{editing ? "Save changes" : "Add student"}</Button></div>
        </form></dialog>
    </section>;
};

export default Students;
