import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import { NavLink, useParams } from "react-router-dom";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const StudentDetails = () => {
    const { studentId } = useParams();
    const { students, courses, updateStudent } = useLearning();
    const student = students.find((item) => item.id === studentId);
    const course = courses.find((item) => item.title === student?.course);

    if (!student) return <Box className={styles.notFound}><GraduationCap size={30} /><Heading size="md">Student not found</Heading><Text>This learner may have been removed.</Text><Button asChild variant="outline" size="sm"><NavLink to="/students">Back to students</NavLink></Button></Box>;

    const initials = student.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const setProgress = (nextProgress) => updateStudent(student.id, {
        progress: nextProgress,
        status: nextProgress === 100 ? "Completed" : student.status === "Completed" ? "Active" : student.status,
    });
    return <section className={styles.page}>
        <NavLink className={styles.back} to="/students"><ArrowLeft size={16} /> All students</NavLink>
        <Box className={styles.profile}>
            <span className={styles.avatar}>{initials}</span>
            <div className={styles.identity}><Heading size="xl">{student.name}</Heading><Text>{student.email}</Text><span className={`${styles.status} ${student.status === "Active" ? styles.active : student.status === "Completed" ? styles.completed : styles.risk}`}>{student.status}</span></div>
            <div className={styles.joined}><span>Joined workspace</span><strong>{student.joined}</strong></div>
        </Box>
        <div className={styles.grid}>
            <Box className={styles.panel}>
                <div className={styles.panelHead}><div><Heading size="md">Current enrollment</Heading><Text>Course and learning progress</Text></div><BookOpen size={19} /></div>
                {course ? <div className={styles.courseCard}>
                    <span className={styles.courseIcon} style={{ "--course-color": course.color || "#4263eb" }}><BookOpen size={20} /></span>
                    <div><span className={styles.category}>{course.category}</span><Heading size="md">{course.title}</Heading><Text>Instructor: {course.instructor}</Text></div>
                    <div className={styles.progressLabel}><strong>{student.progress}%</strong><span>complete</span></div>
                    <div className={styles.progress}><span style={{ width: `${student.progress}%` }} /></div>
                    <div className={styles.progressActions}>
                        <span>Update demo progress</span>
                        <div><Button size="xs" variant="outline" onClick={() => setProgress(Math.max(0, student.progress - 10))}>−10%</Button><Button size="xs" variant="outline" onClick={() => setProgress(Math.min(100, student.progress + 10))}>+10%</Button><Button size="xs" colorPalette="blue" onClick={() => setProgress(100)}>Complete</Button></div>
                    </div>
                    <NavLink className={styles.courseLink} to={`/courses/${course.id}`}>Open course <ArrowUpRight size={15} /></NavLink>
                </div> : <div className={styles.noCourse}><BookOpen size={22} /><Text>This student is not enrolled in an available course.</Text><NavLink to="/students">Manage enrollment</NavLink></div>}
            </Box>
            <Box className={styles.panel}>
                <div className={styles.panelHead}><div><Heading size="md">Learning summary</Heading><Text>Activity overview for this learner</Text></div><GraduationCap size={19} /></div>
                <div className={styles.summary}><div><CheckCircle2 size={17} /><span>Lessons completed</span><strong>{Math.round((student.progress / 100) * (course?.lessons || 0))}</strong></div><div><Clock3 size={17} /><span>Course progress</span><strong>{student.progress}%</strong></div><div><BookOpen size={17} /><span>Enrolled course</span><strong>{course ? "1" : "0"}</strong></div></div>
            </Box>
        </div>
    </section>;
};

export default StudentDetails;
