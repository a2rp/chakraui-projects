import { useMemo, useState } from "react";
import { Badge, Box, Container, Heading, HStack, Input, Progress, SimpleGrid, Spinner, Stack, Table, Text } from "@chakra-ui/react";

const projects = [
    { name: "Design system refresh", owner: "Maya Chen", status: "In progress", progress: 72 },
    { name: "Mobile onboarding", owner: "Jordan Lee", status: "Review", progress: 91 },
    { name: "Analytics workspace", owner: "Priya Shah", status: "Planned", progress: 18 },
    { name: "Billing preferences", owner: "Alex Rivera", status: "In progress", progress: 54 },
    { name: "Help center update", owner: "Sam Patel", status: "Complete", progress: 100 },
];
const statusColors = { "In progress": "blue", Review: "purple", Planned: "orange", Complete: "green" };
const metrics = [["Active projects", "12"], ["Team members", "8"], ["Monthly spend", "$4,280"], ["Health score", "94%"]];

const DataDisplay = () => {
    const [query, setQuery] = useState("");
    const rows = useMemo(() => projects.filter((item) => `${item.name} ${item.owner} ${item.status}`.toLowerCase().includes(query.toLowerCase())), [query]);
    return <Container maxW="1200px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette="blue" mb="3">05 - DATA DISPLAY</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Turn information into useful signals</Heading><Text mt="3" color="fg.muted">Use readable tables, concise status labels, and progress indicators to make a busy workspace easier to understand.</Text></Box>
        <SimpleGrid columns={{ base: 2, lg: 4 }} gap="4">{metrics.map(([label, value]) => <Box key={label} p="5" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Text color="fg.muted" fontSize="sm">{label}</Text><Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" mt="1">{value}</Text></Box>)}</SimpleGrid>
        <Box borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel" overflow="hidden"><Stack p={{ base: 4, md: 6 }} gap="4"><HStack justify="space-between" flexWrap="wrap"><Box><Heading size="lg">Project delivery</Heading><Text color="fg.muted" mt="1" fontSize="sm">Search filters the visible rows instantly.</Text></Box><Input aria-label="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or owners..." maxW={{ base: "full", sm: "280px" }} /></HStack><Box overflowX="auto"><Table.Root size="sm" variant="outline"><Table.Header><Table.Row><Table.ColumnHeader>Project</Table.ColumnHeader><Table.ColumnHeader>Owner</Table.ColumnHeader><Table.ColumnHeader>Status</Table.ColumnHeader><Table.ColumnHeader minW="180px">Progress</Table.ColumnHeader></Table.Row></Table.Header><Table.Body>{rows.map((project) => <Table.Row key={project.name}><Table.Cell fontWeight="medium">{project.name}</Table.Cell><Table.Cell>{project.owner}</Table.Cell><Table.Cell><Badge colorPalette={statusColors[project.status]}>{project.status}</Badge></Table.Cell><Table.Cell><HStack><Progress.Root value={project.progress} size="sm" colorPalette="blue" flex="1"><Progress.Track><Progress.Range /></Progress.Track></Progress.Root><Text fontSize="xs" color="fg.muted" minW="9">{project.progress}%</Text></HStack></Table.Cell></Table.Row>)}</Table.Body></Table.Root>{rows.length === 0 && <Box py="10" textAlign="center"><Text fontWeight="semibold">No matching projects</Text><Text color="fg.muted" fontSize="sm">Try a different search term.</Text></Box>}</Box><HStack justify="space-between" color="fg.muted" fontSize="sm"><Text>Showing {rows.length} of {projects.length} projects</Text><HStack><Spinner size="xs" /><Text>Data refreshed just now</Text></HStack></HStack></Stack></Box>
    </Stack></Container>;
};
export default DataDisplay;
