import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Button, Flex, Grid, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { ArrowLeft, CalendarDays, Circle, Clock3, Plus, Sparkles } from "lucide-react";
import { issueStatuses, members } from "../../data/demoData";
import { useTaskflow } from "../../state/taskflowContext";

const statusIcon = { "To do": Circle, "In progress": Clock3, "In review": Clock3, Done: Circle };

export default function Board() {
    const { projectId = "prj-northstar" } = useParams();
    const { projects, issues, updateIssue } = useTaskflow();
    const project = projects.find((item) => item.id === projectId);
    const projectIssues = issues.filter((issue) => issue.projectId === projectId);
    const [dragging, setDragging] = useState(null);
    if (!project) return <Box py="12" textAlign="center"><Text fontSize="2xl" fontWeight="700">Project not found</Text><Link asChild color="blue.600"><RouterLink to="/projects">Back to projects</RouterLink></Link></Box>;
    const move = (issueId, status) => updateIssue(issueId, { status });
    return <VStack align="stretch" gap="6">
        <HStack><Link asChild color="fg.muted" fontSize="sm"><RouterLink to={`/projects/${project.id}`}><ArrowLeft size={15} style={{ display: "inline", verticalAlign: "middle" }} /> {project.name}</RouterLink></Link><Text color="fg.muted">/</Text><Text fontSize="sm">Sprint board</Text></HStack>
        <Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" direction={{ base: "column", md: "row" }}><Box><Text as="h1" fontSize="3xl" fontWeight="700">Sprint board</Text><Text mt="2" color="fg.muted">{project.name} · Sprint 12 · Drag issues to move work forward.</Text></Box><Button colorPalette="blue" asChild><RouterLink to="/issues"><Plus size={16} />Create issue</RouterLink></Button></Flex>
        <HStack gap="5" p="4" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg" flexWrap="wrap"><HStack><Sparkles size={18} color="#2563eb" /><Text fontWeight="700">Sprint 12</Text></HStack><HStack color="fg.muted" fontSize="sm"><CalendarDays size={16} /><Text>Dec 21 - Jan 3</Text></HStack><Text color="fg.muted" fontSize="sm">{projectIssues.filter((issue) => issue.status === "Done").length} of {projectIssues.length} issues complete</Text></HStack>
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, minmax(0, 1fr))", xl: "repeat(4, minmax(0, 1fr))" }} gap="4" alignItems="start">{issueStatuses.map((status) => {
            const columnIssues = projectIssues.filter((issue) => issue.status === status);
            return <Box key={status} minH="260px" p="3" borderWidth="1px" borderColor={dragging ? "blue.300" : "border"} borderRadius="xl" bg="bg.muted" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); if (dragging) move(dragging, status); setDragging(null); }} aria-label={`${status} column`}><HStack px="1" pb="3" justify="space-between"><HStack><Box w="2" h="2" borderRadius="full" bg={status === "Done" ? "green.500" : status === "In progress" ? "blue.500" : "gray.400"} /><Text fontSize="sm" fontWeight="700">{status}</Text></HStack><Text fontSize="xs" color="fg.muted">{columnIssues.length}</Text></HStack><VStack align="stretch" gap="3">{columnIssues.map((issue) => { const Icon = statusIcon[status]; const assignee = members.find((member) => member.id === issue.assigneeId); return <Box key={issue.id} draggable onDragStart={(event) => { setDragging(issue.id); event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", issue.id); }} onDragEnd={() => setDragging(null)} p="4" borderWidth="1px" borderColor="border" borderRadius="lg" bg="bg" shadow="xs" opacity={dragging === issue.id ? 0.5 : 1} cursor="grab"><HStack justify="space-between"><Text fontSize="xs" color="fg.muted">{issue.id}</Text><Text px="2" py=".5" borderRadius="full" bg={issue.priority === "High" || issue.priority === "Urgent" ? "red.subtle" : "bg.muted"} fontSize="xs">{issue.priority}</Text></HStack><Link asChild _hover={{ textDecoration: "none", color: "blue.600" }}><RouterLink to={`/issues/${issue.id}`}><Text mt="3" fontSize="sm" fontWeight="600">{issue.title}</Text></RouterLink></Link><HStack justify="space-between" mt="4"><HStack gap="2"><Box w="7" h="7" display="grid" placeItems="center" borderRadius="full" bg={`${assignee?.color || "gray"}.subtle`} color={`${assignee?.color || "gray"}.700`} fontSize="10px" fontWeight="700">{assignee?.initials || "?"}</Box><Text fontSize="xs" color="fg.muted">{assignee?.name || "Unassigned"}</Text></HStack><Text fontSize="xs" color="fg.muted">{issue.estimate} pts</Text></HStack><HStack as="label" mt="3" fontSize="xs" color="fg.muted"><Icon size={13} /><select aria-label={`Change status for ${issue.id}`} value={issue.status} onChange={(event) => move(issue.id, event.target.value)} style={{ background: "transparent", border: 0, fontSize: "12px" }}>{issueStatuses.map((item) => <option key={item}>{item}</option>)}</select></HStack></Box>; })}{columnIssues.length === 0 && <Text py="8" textAlign="center" fontSize="sm" color="fg.muted">Drop an issue here</Text>}</VStack></Box>;
        })}</Grid>
    </VStack>;
}
