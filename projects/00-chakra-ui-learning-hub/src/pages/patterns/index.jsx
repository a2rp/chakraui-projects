import { useMemo, useState } from "react";
import { Badge, Box, Button, Container, Heading, HStack, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { ArrowRight, CircleCheck, CircleDashed, CircleDot, Plus } from "lucide-react";

const initial = [
    { id: "UI-104", title: "Add keyboard shortcuts to command menu", owner: "MC", status: "In progress", priority: "High" },
    { id: "UI-108", title: "Review empty states on mobile", owner: "JL", status: "Todo", priority: "Medium" },
    { id: "UI-112", title: "Document theme token usage", owner: "PS", status: "Done", priority: "Low" },
    { id: "UI-117", title: "Polish project overview cards", owner: "AR", status: "In progress", priority: "Medium" },
];
const columns = [{ name: "Todo", Icon: CircleDashed, color: "gray" }, { name: "In progress", Icon: CircleDot, color: "blue" }, { name: "Done", Icon: CircleCheck, color: "green" }];

const Patterns = () => {
    const [issues, setIssues] = useState(initial);
    const [title, setTitle] = useState("");
    const [filter, setFilter] = useState("All");
    const visible = useMemo(() => issues.filter((issue) => filter === "All" || issue.status === filter), [issues, filter]);
    const addIssue = (event) => { event.preventDefault(); if (!title.trim()) return; setIssues((items) => [{ id: `UI-${120 + items.length}`, title: title.trim(), owner: "AR", status: "Todo", priority: "Medium" }, ...items]); setTitle(""); };
    const advance = (id) => setIssues((items) => items.map((issue) => issue.id === id ? { ...issue, status: issue.status === "Todo" ? "In progress" : "Done" } : issue));
    return <Container maxW="1400px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="8">
        <Box maxW="800px"><Badge colorPalette="blue" mb="3">10 · PATTERN PLAYGROUND</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Compose a useful team workspace</Heading><Text mt="3" color="fg.muted">A small issue board brings navigation, filters, badges, forms, and cards together in a realistic frontend-only pattern.</Text></Box>
        <SimpleGrid columns={{ base: 2, lg: 4 }} gap="4">{[["Open issues", issues.filter((issue) => issue.status !== "Done").length], ["In progress", issues.filter((issue) => issue.status === "In progress").length], ["Completed", issues.filter((issue) => issue.status === "Done").length], ["Team members", "4"]].map(([label, value]) => <Box key={label} p="4" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Text fontSize="sm" color="fg.muted">{label}</Text><Text fontSize="2xl" fontWeight="bold" mt="1">{value}</Text></Box>)}</SimpleGrid>
        <Box as="form" onSubmit={addIssue} p="4" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><HStack gap="3" flexWrap="wrap"><Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Describe a new issue…" aria-label="New issue title" flex="1" minW="220px" /><Button type="submit" colorPalette="blue"><Plus size={16} /> Create issue</Button></HStack></Box>
        <HStack gap="2" flexWrap="wrap" aria-label="Filter issues">{["All", ...columns.map(({ name }) => name)].map((name) => <Button key={name} size="sm" variant={filter === name ? "solid" : "outline"} colorPalette={filter === name ? "blue" : "gray"} onClick={() => setFilter(name)}>{name}</Button>)}</HStack>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" alignItems="start">{columns.map(({ name, Icon, color }) => <Box key={name} p="4" rounded="xl" bg="bg.subtle" borderWidth="1px" borderColor="border"><HStack justify="space-between" mb="4"><HStack><Icon size={17} /><Heading size="sm">{name}</Heading></HStack><Badge colorPalette={color}>{visible.filter((issue) => issue.status === name).length}</Badge></HStack><Stack gap="3">{visible.filter((issue) => issue.status === name).map((issue) => <Box key={issue.id} p="4" rounded="lg" borderWidth="1px" borderColor="border" bg="bg.panel"><HStack justify="space-between"><Text fontSize="xs" color="fg.muted">{issue.id}</Text><Badge colorPalette={issue.priority === "High" ? "red" : issue.priority === "Low" ? "green" : "orange"}>{issue.priority}</Badge></HStack><Text mt="3" fontWeight="semibold">{issue.title}</Text><HStack justify="space-between" mt="4"><Badge variant="subtle">{issue.owner}</Badge><Button size="xs" variant="ghost" colorPalette="blue" onClick={() => advance(issue.id)} disabled={issue.status === "Done"}>{issue.status === "Todo" ? "Start" : issue.status === "Done" ? "Complete" : "Complete"} <ArrowRight size={13} /></Button></HStack></Box>)}</Stack></Box>)}</SimpleGrid>
        <Text color="fg.muted" fontSize="sm">Changes stay in memory for this session. Refreshing resets the example board.</Text>
    </Stack></Container>;
};
export default Patterns;
