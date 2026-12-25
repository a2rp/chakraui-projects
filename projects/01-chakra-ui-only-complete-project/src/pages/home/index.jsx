import { Link as RouterLink } from "react-router-dom";
import { Box, Flex, Grid, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { ArrowRight, CheckCircle2, Clock3, FolderKanban, ListTodo, Plus, Sparkles } from "lucide-react";
import { useTaskflow } from "../../state/taskflowContext";
import { members } from "../../data/demoData";

const cardStyle = { borderWidth: "1px", borderColor: "border", borderRadius: "xl", bg: "bg", overflow: "hidden" };

export default function Home() {
    const { projects, issues } = useTaskflow();
    const doneCount = issues.filter((issue) => issue.status === "Done").length;
    const activeProjects = projects.filter((project) => project.status === "Active").length;
    const mine = issues.find((issue) => issue.assigneeId === "usr-ashish" && issue.status !== "Done");
    const progress = issues.length ? Math.round(doneCount / issues.length * 100) : 0;
    const stats = [
        { label: "Open issues", value: issues.filter((issue) => issue.status !== "Done").length, note: "Across all projects", Icon: ListTodo },
        { label: "Active projects", value: activeProjects, note: "Moving work forward", Icon: FolderKanban },
        { label: "Sprint completed", value: `${progress}%`, note: `${doneCount} of ${issues.length} sprint issues done`, Icon: CheckCircle2 },
        { label: "Assigned to you", value: issues.filter((issue) => issue.assigneeId === "usr-ashish" && issue.status !== "Done").length, note: "Issues to keep an eye on", Icon: Clock3 },
    ];
    return <VStack align="stretch" gap="7">
        <Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" direction={{ base: "column", md: "row" }}>
            <Box><Text fontSize="sm" color="fg.muted" mb="2">Workspace / Overview</Text><Text as="h1" fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700" letterSpacing="-.03em">Good morning, Ashish</Text><Text mt="2" color="fg.muted">Here’s what’s moving across Northstar Studio today.</Text></Box>
            <HStack>
                <Link asChild><RouterLink to="/projects"><HStack as="span" px="4" py="2.5" borderWidth="1px" borderColor="border" borderRadius="lg" fontWeight="600" fontSize="sm"><FolderKanban size={16} />View projects</HStack></RouterLink></Link>
                <Link asChild><RouterLink to="/issues"><HStack as="span" px="4" py="2.5" bg="blue.600" color="white" borderRadius="lg" fontWeight="600" fontSize="sm"><Plus size={16} />Create issue</HStack></RouterLink></Link>
            </HStack>
        </Flex>
        <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", xl: "repeat(4, 1fr)" }} gap="4">
            {stats.map(({ label, value, note, Icon }) => <Box key={label} {...cardStyle} p="5"><HStack justify="space-between" color="fg.muted"><Text fontSize="sm">{label}</Text><Icon size={18} /></HStack><Text fontSize="3xl" fontWeight="700" mt="3">{value}</Text><Text fontSize="sm" color="fg.muted" mt="1">{note}</Text></Box>)}
        </Grid>
        <Grid templateColumns={{ base: "1fr", xl: "1.6fr 1fr" }} gap="4">
            <Box {...cardStyle}><Flex px="5" py="4" justify="space-between" borderBottomWidth="1px" borderColor="border"><Text fontWeight="700">Projects</Text><Link asChild color="blue.600" fontSize="sm"><RouterLink to="/projects">All projects <ArrowRight size={15} style={{ display: "inline", verticalAlign: "middle" }} /></RouterLink></Link></Flex>
                <Grid p="4" templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="3">{projects.map((project) => {
                    const projectIssues = issues.filter((issue) => issue.projectId === project.id);
                    const complete = projectIssues.filter((issue) => issue.status === "Done").length;
                    const value = projectIssues.length ? Math.round(complete / projectIssues.length * 100) : 0;
                    return <Link asChild key={project.id} _hover={{ textDecoration: "none" }}><RouterLink to={`/projects/${project.id}`}><Box p="4" borderWidth="1px" borderColor="border" borderRadius="lg" _hover={{ borderColor: "blue.400", shadow: "sm" }}><HStack justify="space-between"><HStack><Box w="9" h="9" display="grid" placeItems="center" borderRadius="lg" bg={`${project.color}.100`} color={`${project.color}.700`} fontWeight="700">{project.key.slice(0, 1)}</Box><Box><Text fontWeight="700">{project.name}</Text><Text fontSize="xs" color="fg.muted">{project.key} · {projectIssues.length} issues</Text></Box></HStack><Text fontSize="xs" color={project.status === "Active" ? "green.600" : "fg.muted"}>{project.status.toLowerCase()}</Text></HStack><Box mt="4" h="1.5" bg="bg.muted" borderRadius="full"><Box h="full" w={`${value}%`} bg="blue.500" borderRadius="full" /></Box></Box></RouterLink></Link>;
                })}</Grid>
            </Box>
            <Box {...cardStyle}><Flex px="5" py="4" justify="space-between" borderBottomWidth="1px" borderColor="border"><Text fontWeight="700">Current sprint</Text><Link asChild color="blue.600" fontSize="sm"><RouterLink to="/projects/prj-northstar/board">Open board</RouterLink></Link></Flex><VStack align="stretch" p="5" gap="4"><Box><Text fontSize="xl" fontWeight="700">Sprint 12</Text><Text mt="1" fontSize="sm" color="fg.muted">Ship a polished issue workflow and project overview.</Text></Box><HStack><Box position="relative" w="20" h="20" borderRadius="full" display="grid" placeItems="center" borderWidth="5px" borderColor="blue.500" borderRightColor="bg.muted" borderBottomColor="bg.muted"><Text fontWeight="700">{progress}%</Text></Box><VStack align="start" gap="1"><Text fontSize="sm" fontWeight="600">Active sprint</Text><Text fontSize="sm" color="fg.muted">Ends Jan 3, 2027</Text></VStack></HStack><HStack color="fg.muted" fontSize="sm"><Sparkles size={16} /><Text>{issues.length - doneCount} items remain in this sprint</Text></HStack></VStack></Box>
        </Grid>
        <Grid templateColumns={{ base: "1fr", xl: "1.3fr 1fr" }} gap="4">
            <Box {...cardStyle}><Flex px="5" py="4" justify="space-between" borderBottomWidth="1px" borderColor="border"><Text fontWeight="700">Assigned to you</Text><Link asChild color="blue.600" fontSize="sm"><RouterLink to="/issues">View all</RouterLink></Link></Flex>{mine ? <Link asChild _hover={{ textDecoration: "none" }}><RouterLink to={`/issues/${mine.id}`}><HStack justify="space-between" p="5"><Box><Text fontSize="xs" color="fg.muted">{mine.id}</Text><Text mt="1" fontWeight="600">{mine.title}</Text></Box><Text px="3" py="1" borderRadius="full" fontSize="xs" color="blue.700" bg="blue.subtle">{mine.status}</Text></HStack></RouterLink></Link> : <Text p="5" color="fg.muted">You’re all caught up.</Text>}</Box>
            <Box {...cardStyle}><Text px="5" py="4" fontWeight="700" borderBottomWidth="1px" borderColor="border">Recent activity</Text>{[
                { member: members[1], text: "reported a dark theme label contrast bug", time: "12 minutes ago" },
                { member: members[2], text: "added a board drag-and-drop task", time: "1 hour ago" },
            ].map(({ member, text, time }) => <HStack key={member.id} p="4" align="start"><Box w="9" h="9" flexShrink="0" borderRadius="full" display="grid" placeItems="center" bg={`${member.color}.100`} color={`${member.color}.700`} fontSize="xs" fontWeight="700">{member.initials}</Box><Box><Text fontSize="sm"><Text as="span" fontWeight="600">{member.name}</Text> {text}</Text><Text fontSize="xs" color="fg.muted" mt="1">{time}</Text></Box></HStack>)}</Box>
        </Grid>
    </VStack>;
}
