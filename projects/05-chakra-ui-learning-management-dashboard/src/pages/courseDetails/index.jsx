import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, PlayCircle, Users } from "lucide-react";
import { NavLink, useParams } from "react-router-dom";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const lessonGroups = [
    { title: "Getting started", lessons: ["Welcome and course map", "Tools you’ll need", "Your first learning checkpoint"] },
    { title: "Core concepts", lessons: ["Principles and foundations", "A practical walkthrough", "Common mistakes to avoid"] },
    { title: "Apply your skills", lessons: ["Guided project brief", "Review and improve your work", "Final knowledge check"] },
];

const CourseDetails = () => {
    const { courseId } = useParams();
    const { courses } = useLearning();
    const course = courses.find((item) => item.id === courseId);

    if (!course) return <Box className={styles.notFound}><BookOpen size={30} /><Heading size="md">Course not found</Heading><Text>This course may have been removed.</Text><Button asChild variant="outline" size="sm"><NavLink to="/courses">Back to courses</NavLink></Button></Box>;

    return <section className={styles.page}>
        <NavLink to="/courses" className={styles.back}><ArrowLeft size={16} /> All courses</NavLink>
        <Box className={styles.hero}>
            <div className={styles.heroCopy}>
                <span className={styles.category}>{course.category}</span>
                <Heading size="xl">{course.title}</Heading>
                <Text>Learn with {course.instructor || "your instructor"} through practical lessons and a guided final project.</Text>
                <div className={styles.stats}><span><BookOpen size={15} /> {course.lessons} lessons</span><span><Users size={15} /> {course.students} learners</span><span><Clock3 size={15} /> Self-paced</span></div>
                <Button asChild colorPalette="blue" size="sm"><NavLink to="/students">View enrolled learners <ArrowRight size={15} /></NavLink></Button>
            </div>
            <div className={styles.heroArt} style={{ "--course-color": course.color || "#4263eb" }}><BookOpen size={50} /><span>COURSE<br />PREVIEW</span></div>
        </Box>
        <div className={styles.bodyGrid}>
            <Box className={styles.panel}>
                <Heading size="md">Course curriculum</Heading><Text className={styles.panelSub}>A preview of the lessons included in this learning path.</Text>
                <div className={styles.moduleList}>{lessonGroups.map((group, index) => <section className={styles.module} key={group.title}>
                    <div className={styles.moduleHeading}><span>MODULE {String(index + 1).padStart(2, "0")}</span><strong>{group.title}</strong><small>{group.lessons.length} lessons</small></div>
                    {group.lessons.map((lesson, lessonIndex) => <div className={styles.lesson} key={lesson}><PlayCircle size={16} /><span>{lesson}</span><small>{6 + ((index + lessonIndex) % 5) * 2} min</small></div>)}
                </section>)}</div>
            </Box>
            <Box className={styles.panel}>
                <Heading size="md">Learning outcomes</Heading><Text className={styles.panelSub}>Learners will be able to:</Text>
                <ul className={styles.outcomes}><li><CheckCircle2 size={16} />Explain the core ideas with confidence</li><li><CheckCircle2 size={16} />Apply the methods to a realistic scenario</li><li><CheckCircle2 size={16} />Review their results and identify next steps</li></ul>
                <div className={styles.courseStatus}><span>Course status</span><b>{course.status}</b></div>
                <div className={styles.courseStatus}><span>Average learner completion</span><b>{course.completion}%</b></div>
            </Box>
        </div>
    </section>;
};

export default CourseDetails;
