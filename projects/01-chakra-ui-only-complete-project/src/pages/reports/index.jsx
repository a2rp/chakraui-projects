import { useMemo, useState } from "react";
import { Box, Button, Flex, Grid, HStack, Text, VStack } from "@chakra-ui/react";
import { Download, FileBarChart2, Target, TrendingUp } from "lucide-react";
import { issueStatuses, members, priorities } from "../../data/demoData";
import { useTaskflow } from "../../state/taskflowContext";

const colors = { "To do": "gray.400", "In progress": "blue.500", "In review": "purple.500", Done: "green.500" };
const ReportCard = ({ title, children }) => <Box p="5" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">{title}</Text>{children}</Box>;

export default function Reports() {
    const { issues, projects } = useTaskflow();
    const [projectId, setProjectId] = useState("all");
    const rows = useMemo(() => projectId === "all" ? issues : issues.filter((issue) => issue.projectId === projectId), [issues, projectId]);
    const total = rows.length;
    const done = rows.filter((issue) => issue.status === "Done").length;
    const overdue = rows.filter((issue) => issue.status !== "Done" && issue.dueDate && issue.dueDate < new Date().toISOString().slice(0, 10)).length;
    const estimates = rows.reduce((sum, issue) => sum + (Number(issue.estimate) || 0), 0);
    const byStatus = issueStatuses.map((status) => ({ label: status, count: rows.filter((issue) => issue.status === status).length }));
    const byPriority = priorities.map((priority) => ({ label: priority, count: rows.filter((issue) => issue.priority === priority).length }));
    const workload = members.map((member) => ({ ...member, count: rows.filter((issue) => issue.assigneeId === member.id && issue.status !== "Done").length }));
    const exportCsv = () => {
        const header = ["Issue", "Title", "Project", "Status", "Priority", "Assignee", "Due date", "Estimate"];
        const data = rows.map((issue) => [issue.id, issue.title, projects.find((project) => project.id === issue.projectId)?.name || "", issue.status, issue.priority, members.find((member) => member.id === issue.assigneeId)?.name || "Unassigned", issue.dueDate || "", issue.estimate]);
        const csv = [header, ...data].map((record) => record.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a"); anchor.href = url; anchor.download = "taskflow-report.csv"; anchor.click(); URL.revokeObjectURL(url);
    };
    return <VStack align="stretch" gap="6">
        <Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" direction={{ base: "column", md: "row" }}><Box><Text fontSize="sm" color="fg.muted">Workspace / Reports</Text><Text as="h1" mt="2" fontSize="3xl" fontWeight="700">Reports</Text><Text mt="2" color="fg.muted">Understand delivery progress and team workload.</Text></Box><HStack><Box as="select" aria-label="Filter report by project" value={projectId} onChange={(event) => setProjectId(event.target.value)} h="10" px="3" borderWidth="1px" borderColor="border" borderRadius="lg" bg="bg"><option value="all">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</Box><Button variant="outline" onClick={exportCsv}><Download size={16} />Export CSV</Button></HStack></Flex>
        <Grid templateColumns={{ base: "repeat(2, 1fr)", xl: "repeat(4, 1fr)" }} gap="4">{[["Issues tracked", total, FileBarChart2], ["Completed", done, Target], ["Completion rate", `${total ? Math.round(done / total * 100) : 0}%`, TrendingUp], ["Overdue issues", overdue, FileBarChart2]].map(([label, value, Icon]) => <Box key={label} p="5" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><HStack justify="space-between" color="fg.muted"><Text fontSize="sm">{label}</Text><Icon size={18} /></HStack><Text mt="3" fontSize="3xl" fontWeight="700">{value}</Text></Box>)}</Grid>
        <Grid templateColumns={{ base: "1fr", xl: "1.25fr 1fr" }} gap="4"><ReportCard title="Issue status"><Text mt="1" fontSize="sm" color="fg.muted">Current distribution of work</Text><HStack mt="6" h="3" overflow="hidden" borderRadius="full" gap="0" bg="bg.muted">{byStatus.map(({ label, count }) => count > 0 && <Box key={label} h="full" w={`${count / Math.max(1, total) * 100}%`} bg={colors[label]} title={`${label}: ${count}`} />)}</HStack><VStack mt="5" align="stretch" gap="3">{byStatus.map(({ label, count }) => <HStack key={label} justify="space-between"><HStack><Box w="2.5" h="2.5" borderRadius="full" bg={colors[label]} /><Text fontSize="sm">{label}</Text></HStack><Text fontSize="sm" fontWeight="600">{count} <Text as="span" fontWeight="400" color="fg.muted">({total ? Math.round(count / total * 100) : 0}%)</Text></Text></HStack>)}</VStack></ReportCard>
            <ReportCard title="Priority breakdown"><Text mt="1" fontSize="sm" color="fg.muted">Estimate: {estimates} story points</Text><VStack align="stretch" mt="6" gap="4">{byPriority.map(({ label, count }) => <Box key={label}><HStack justify="space-between" mb="2"><Text fontSize="sm">{label}</Text><Text fontSize="sm" color="fg.muted">{count}</Text></HStack><Box h="2" bg="bg.muted" borderRadius="full"><Box h="full" w={`${total ? count / total * 100 : 0}%`} bg={label === "Urgent" ? "red.500" : label === "High" ? "orange.500" : label === "Medium" ? "blue.500" : "gray.400"} borderRadius="full" /></Box></Box>)}</VStack></ReportCard></Grid>
        <ReportCard title="Open work by assignee"><Text mt="1" fontSize="sm" color="fg.muted">Issues not yet completed</Text><VStack align="stretch" mt="5" gap="4">{workload.map((member) => <HStack key={member.id} gap="3"><Box w="9" h="9" flexShrink="0" display="grid" placeItems="center" borderRadius="full" bg={`${member.color}.subtle`} color={`${member.color}.700`} fontSize="xs" fontWeight="700">{member.initials}</Box><Text flex="1" fontSize="sm" fontWeight="600">{member.name}</Text><Box flex="1" display={{ base: "none", sm: "block" }} h="2" bg="bg.muted" borderRadius="full"><Box h="full" w={`${Math.min(100, member.count / Math.max(1, ...workload.map((person) => person.count)) * 100)}%`} bg="blue.500" borderRadius="full" /></Box><Text minW="8" textAlign="end" fontSize="sm" color="fg.muted">{member.count}</Text></HStack>)}</VStack></ReportCard>
    </VStack>;
}
