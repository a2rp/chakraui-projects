import { Box, Button, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, GraduationCap, TrendingUp } from "lucide-react";
import { NavLink } from "react-router-dom";
import { seedActivity, seedSessions } from "../../data/learningData";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const Home = () => {
    const { courses, students } = useLearning();
    const published = courses.filter((course) => course.status === "Published").length;
    const completion = students.length ? Math.round(students.reduce((total, student) => total + student.progress, 0) / students.length) : 0;
    const completedLessons = students.reduce((total, student) => {
        const course = courses.find((item) => item.title === student.course);
        return total + Math.round((student.progress / 100) * (course?.lessons || 0));
    }, 0);
    const onTrack = students.filter((student) => student.progress >= 70).length;
    const inProgress = students.filter((student) => student.progress >= 30 && student.progress < 70).length;
    const needsSupport = students.filter((student) => student.progress < 30).length;
    const percent = (count) => students.length ? `${Math.round((count / students.length) * 100)}%` : "0%";
    const metrics = [
        { label: "Student records", value: students.length.toLocaleString(), change: "Live", icon: GraduationCap, tone: "blue", note: "in this demo workspace" },
        { label: "Published courses", value: String(published), change: `${courses.length} total`, icon: BookOpen, tone: "purple", note: "available learning paths" },
        { label: "Avg. completion", value: `${completion}%`, change: "Live", icon: CheckCircle2, tone: "green", note: "across demo learners" },
        { label: "Lessons completed", value: String(completedLessons), change: "Live", icon: TrendingUp, tone: "orange", note: "estimated from progress" },
    ];
    return (
    <section className={styles.page}>
        <div className={styles.pageHeading}>
            <div><Text className={styles.eyebrow}>Today · December 26, 2026</Text><Heading size="xl" className={styles.title}>Good morning, Ashish</Heading><Text className={styles.subtitle}>Here’s what’s happening across your learning workspace.</Text></div>
            <Button asChild colorPalette="blue" size="sm"><NavLink to="/courses">Browse courses <ArrowRight size={16} /></NavLink></Button>
        </div>
        <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={4} className={styles.metricGrid}>
            {metrics.map(({ label, value, change, icon: Icon, tone, note }) => (
                <Box key={label} className={styles.metricCard}>
                    <div className={`${styles.metricIcon} ${styles[tone]}`}><Icon size={19} /></div>
                    <Text className={styles.metricLabel}>{label}</Text>
                    <div className={styles.metricValueRow}><strong>{value}</strong><span className={styles.metricChange}>{change}</span></div>
                    <Text className={styles.metricNote}>{note}</Text>
                </Box>
            ))}
        </SimpleGrid>
        <div className={styles.contentGrid}>
            <Box className={styles.panel}>
                <div className={styles.panelHeading}><div><Heading size="md">Course performance</Heading><Text>Enrollment and learner progress at a glance</Text></div><NavLink to="/courses" className={styles.textLink}>All courses <ArrowRight size={15} /></NavLink></div>
                <div className={styles.courseList}>
                    {courses.slice(0, 3).map((course) => <div className={styles.courseRow} key={course.id}>
                        <span className={styles.courseMark} style={{ "--course-color": course.color }}><BookOpen size={17} /></span>
                        <div className={styles.courseInfo}><strong>{course.title}</strong><span>{course.instructor} · {course.students} students</span></div>
                        <div className={styles.courseProgress}><div><span>Completion</span><strong>{course.completion}%</strong></div><div className={styles.progressTrack}><span style={{ width: `${course.completion}%`, background: course.color }} /></div></div>
                    </div>)}
                </div>
            </Box>
            <Box className={styles.panel}>
                <div className={styles.panelHeading}><div><Heading size="md">Today’s sessions</Heading><Text>Upcoming live learning</Text></div><CalendarDays size={19} className={styles.headingIcon} /></div>
                <div className={styles.sessionList}>{seedSessions.map((session) => <div className={styles.session} key={session.title}>
                    <time>{session.time}</time><span className={`${styles.sessionDot} ${styles[session.color]}`} /><div><strong>{session.title}</strong><span>{session.type} · {session.host}</span></div>
                </div>)}</div>
            </Box>
        </div>
        <div className={styles.lowerGrid}>
            <Box className={styles.panel}>
                <div className={styles.panelHeading}><div><Heading size="md">Recent activity</Heading><Text>Latest updates from your learners and instructors</Text></div></div>
                <div className={styles.activityList}>{seedActivity.map((item) => <div className={styles.activity} key={item.name}>
                    <span className={`${styles.activityAvatar} ${styles[item.tone]}`}>{item.initials}</span><p><strong>{item.name}</strong> {item.action}<br /><span>{item.subject}</span></p><time>{item.time}</time>
                </div>)}</div>
            </Box>
            <Box className={`${styles.panel} ${styles.enrollmentPanel}`}>
                <div className={styles.panelHeading}><div><Heading size="md">Learner snapshot</Heading><Text>Current enrollment health</Text></div></div>
                <div className={styles.snapshot}><strong>{students.length}</strong><span>demo learners</span></div>
                <div className={styles.snapshotBars}><span style={{ width: percent(onTrack) }} /><span style={{ width: percent(inProgress) }} /><span style={{ width: percent(needsSupport) }} /></div>
                <div className={styles.snapshotLegend}><span>On track <b>{percent(onTrack)}</b></span><span>In progress <b>{percent(inProgress)}</b></span><span>Needs support <b>{percent(needsSupport)}</b></span></div>
                <NavLink to="/students" className={styles.manageLink}>View students <ArrowRight size={15} /></NavLink>
            </Box>
        </div>
    </section>
    );
};

export default Home;
