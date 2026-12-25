import { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Flex, Grid, HStack, Input, Link, Text, VStack } from "@chakra-ui/react";
import { ArrowUpRight, FolderKanban, Plus, Search, Trash2 } from "lucide-react";
import { useTaskflow } from "../../state/taskflowContext";
import { useToast } from "../../state/toastContext";

export default function Projects() {
    const { projects, issues, addProject, deleteProject } = useTaskflow();
    const { notify } = useToast();
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [creating, setCreating] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const filtered = useMemo(() => projects.filter((project) => {
        const text = `${project.name} ${project.key} ${project.description}`.toLowerCase();
        return text.includes(query.toLowerCase()) && (status === "All statuses" || project.status === status);
    }), [projects, query, status]);
    const submit = (event) => {
        event.preventDefault();
        const cleanName = name.trim();
        if (!cleanName) return setError("Enter a project name to continue.");
        const key = cleanName.replace(/[^a-z0-9 ]/gi, "").split(/\s+/).map((part) => part[0]).join("").slice(0, 4).toUpperCase() || "NEW";
        addProject({ id: `prj-${Date.now()}`, key, name: cleanName, description: description.trim() || "A new project workspace.", status: "Planned", color: "blue", leadId: "usr-ashish", dueDate: "2027-02-01" });
        notify(`${cleanName} project created.`);
        setName(""); setDescription(""); setError(""); setCreating(false);
    };
    return <VStack align="stretch" gap="6">
        <Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" direction={{ base: "column", md: "row" }}><Box><Text fontSize="sm" color="fg.muted">Workspace / Projects</Text><Text as="h1" mt="2" fontSize="3xl" fontWeight="700">Projects</Text><Text mt="2" color="fg.muted">Track project health, owners, and work in progress.</Text></Box><Button colorPalette="blue" onClick={() => setCreating(true)}><Plus size={17} />New project</Button></Flex>
        <HStack p="4" borderWidth="1px" borderColor="border" bg="bg" borderRadius="xl" gap="3" flexWrap="wrap"><HStack flex="1" minW="220px" borderWidth="1px" borderColor="border" borderRadius="lg" px="3"><Search size={17} color="gray" /><Input aria-label="Search projects" placeholder="Search projects or keys" value={query} onChange={(event) => setQuery(event.target.value)} border="0" outline="0" _focusVisible={{ boxShadow: "none" }} /></HStack><Box as="select" aria-label="Filter projects by status" value={status} onChange={(event) => setStatus(event.target.value)} borderWidth="1px" borderColor="border" borderRadius="lg" px="3" h="10" bg="bg"><option>All statuses</option><option>Active</option><option>Planned</option><option>Completed</option></Box></HStack>
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }} gap="4">{filtered.map((project) => {
            const projectIssues = issues.filter((issue) => issue.projectId === project.id);
            const done = projectIssues.filter((issue) => issue.status === "Done").length;
            const percent = projectIssues.length ? Math.round(done / projectIssues.length * 100) : 0;
            return <Box key={project.id} p="5" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Flex align="start" justify="space-between"><HStack align="start"><Box w="11" h="11" flexShrink="0" display="grid" placeItems="center" borderRadius="lg" bg="blue.subtle" color="blue.700"><FolderKanban size={20} /></Box><Box><Text fontWeight="700">{project.name}</Text><Text fontSize="xs" mt="1" color="fg.muted">{project.key} · {projectIssues.length} issues</Text></Box></HStack><Text px="2.5" py="1" borderRadius="full" bg={project.status === "Active" ? "green.subtle" : "bg.muted"} fontSize="xs" fontWeight="600">{project.status}</Text></Flex><Text mt="4" color="fg.muted" fontSize="sm" minH="10">{project.description}</Text><HStack mt="4" justify="space-between" fontSize="xs" color="fg.muted"><Text>Progress</Text><Text>{percent}%</Text></HStack><Box mt="2" h="2" bg="bg.muted" borderRadius="full"><Box h="full" w={`${percent}%`} bg="blue.500" borderRadius="full" /></Box><Flex mt="5" justify="space-between" align="center"><Link asChild color="blue.600" fontSize="sm" fontWeight="600"><RouterLink to={`/projects/${project.id}`}>Open project <ArrowUpRight size={15} style={{ display: "inline", verticalAlign: "middle" }} /></RouterLink></Link><Button aria-label={`Delete ${project.name}`} variant="ghost" size="sm" colorPalette="red" onClick={() => { if (window.confirm(`Delete ${project.name} and its issues?`)) { deleteProject(project.id); notify(`${project.name} project deleted.`); } }}><Trash2 size={16} /></Button></Flex></Box>;
        })}</Grid>
        {filtered.length === 0 && <Box p="10" textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl"><Text fontWeight="600">No projects match these filters</Text><Text mt="1" color="fg.muted" fontSize="sm">Try another search or status.</Text></Box>}
        {creating && <Box position="fixed" inset="0" zIndex="20" display="grid" placeItems="center" p="4"><Box position="absolute" inset="0" bg="blackAlpha.600" onClick={() => setCreating(false)} /><Box as="form" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="create-project-title" position="relative" w="full" maxW="lg" p="6" borderRadius="xl" bg="bg" shadow="2xl"><Text id="create-project-title" fontSize="xl" fontWeight="700">Create project</Text><VStack align="stretch" mt="5" gap="4"><Box><Text as="label" htmlFor="project-name" fontSize="sm" fontWeight="600">Project name</Text><Input id="project-name" mt="1" autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Customer portal" /></Box><Box><Text as="label" htmlFor="project-description" fontSize="sm" fontWeight="600">Description</Text><Input id="project-description" mt="1" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What is this project about?" /></Box>{error && <Text color="red.600" fontSize="sm" role="alert">{error}</Text>}<HStack justify="end"><Button variant="outline" type="button" onClick={() => setCreating(false)}>Cancel</Button><Button type="submit" colorPalette="blue"><Plus size={16} />Create project</Button></HStack></VStack></Box></Box>}
    </VStack>;
}
