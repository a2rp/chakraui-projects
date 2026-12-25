import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Download, FileBarChart2, GraduationCap, TrendingUp } from "lucide-react";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const csvCell = (value) => {
    let text = String(value ?? "");
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
};

const downloadCsv = (filename, headers, rows) => {
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
};

const Reports = () => {
    const { courses, students } = useLearning();
    const average = students.length ? Math.round(students.reduce((sum, student) => sum + student.progress, 0) / students.length) : 0;
    const completed = students.filter((student) => student.status === "Completed").length;
    const active = students.filter((student) => student.status === "Active").length;
    const atRisk = students.filter((student) => student.status === "At risk").length;
    const groups = [
        { label: "On track · 70-100%", count: students.filter((student) => student.progress >= 70).length, tone: "green" },
        { label: "In progress · 30-69%", count: students.filter((student) => student.progress >= 30 && student.progress < 70).length, tone: "blue" },
        { label: "Needs support · 0-29%", count: students.filter((student) => student.progress < 30).length, tone: "orange" },
    ];
    const exportStudents = () => downloadCsv("northstar-learner-progress.csv", ["Name", "Email", "Course", "Progress", "Status", "Joined"], students.map((student) => [student.name, student.email, student.course, `${student.progress}%`, student.status, student.joined]));
    const exportCourses = () => downloadCsv("northstar-course-performance.csv", ["Course", "Category", "Instructor", "Students", "Lessons", "Completion", "Status"], courses.map((course) => [course.title, course.category, course.instructor, course.students, course.lessons, `${course.completion}%`, course.status]));

    return <section className={styles.page}>
        <div className={styles.heading}><div><Text className={styles.eyebrow}>INSIGHTS</Text><Heading size="xl">Reports</Heading><Text className={styles.subheading}>Review course performance and learner progress.</Text></div><div className={styles.actions}><Button variant="outline" size="sm" onClick={exportCourses}><Download size={15} /> Courses CSV</Button><Button colorPalette="blue" size="sm" onClick={exportStudents}><Download size={15} /> Learners CSV</Button></div></div>
        <div className={styles.metrics}><Box><span className={styles.icon}><GraduationCap size={18} /></span><span className={styles.metricLabel}>Learner records</span><strong>{students.length}</strong><small>in this demo workspace</small></Box><Box><span className={styles.icon}><TrendingUp size={18} /></span><span className={styles.metricLabel}>Average progress</span><strong>{average}%</strong><small>across all learner records</small></Box><Box><span className={styles.icon}><FileBarChart2 size={18} /></span><span className={styles.metricLabel}>Completed learners</span><strong>{completed}</strong><small>{students.length ? Math.round(completed / students.length * 100) : 0}% of the sample</small></Box></div>
        <div className={styles.grid}>
            <Box className={styles.panel}><div className={styles.panelHead}><div><Heading size="md">Learner progress distribution</Heading><Text>Records grouped by their current progress</Text></div></div>
                <div className={styles.distribution}>{groups.map((group) => <div className={styles.group} key={group.label}><div><span>{group.label}</span><strong>{group.count}</strong></div><div className={styles.track}><i className={styles[group.tone]} style={{ width: students.length ? `${group.count / students.length * 100}%` : "0%" }} /></div></div>)}</div>
                <div className={styles.statusSummary}><span><b>{active}</b> active</span><span><b>{completed}</b> completed</span><span><b>{atRisk}</b> at risk</span></div>
            </Box>
            <Box className={styles.panel}><div className={styles.panelHead}><div><Heading size="md">Course performance</Heading><Text>Average learner completion by course</Text></div></div>
                <div className={styles.courseBars}>{courses.map((course) => <div className={styles.courseBar} key={course.id}><div><span>{course.title}</span><strong>{course.completion}%</strong></div><div className={styles.track}><i style={{ width: `${course.completion}%`, background: course.color || "var(--accent)" }} /></div><small>{course.students} enrolled · {course.status}</small></div>)}</div>
            </Box>
        </div>
        <Box className={styles.note}><FileBarChart2 size={18} /><Text>Reports use local demo data stored in this browser. CSV exports include the current learner and course records.</Text></Box>
    </section>;
};

export default Reports;
