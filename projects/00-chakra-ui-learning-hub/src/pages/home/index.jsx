import { NavLink } from "react-router-dom";
import { Badge, Box, Button, Container, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";
import { config } from "../../config";

const summaries = {
    "/foundations": "Responsive props, layout primitives, spacing, borders, and tokens.",
    "/typography-icons": "Type scale, labels, icons, keyboard hints, and accessible actions.",
    "/forms-inputs": "Validated fields, selections, switches, and input feedback.",
    "/buttons-actions": "Action hierarchy, variants, loading states, and icon buttons.",
    "/data-display": "Tables, stats, progress, badges, and empty states.",
    "/feedback-overlays": "Alerts, dialogs, drawers, popovers, and tooltips.",
    "/navigation": "Breadcrumbs, tabs, menus, and pagination.",
    "/utilities": "Disclosure, copy actions, visibility, and small helpers.",
    "/theme-studio": "Explore brand colors, radius, density, and color mode.",
    "/patterns": "Combine primitives into a working issue board pattern.",
    "/component-catalog": "Carousel, Clipboard, internationalized formatting, and snippet compositions.",
    "/styling-platform": "Responsive conditions, custom properties, motion, theme typing, server boundaries, and tests.",
};
const stats = [["Learning routes", "13"], ["Component areas", "12"], ["UI framework", "Chakra UI v3"]];

const Home = () => <Container maxW="1440px" px={{ base: 4, md: 8 }} py={{ base: 10, md: 16 }}><Stack gap={{ base: 10, md: 14 }}>
    <Box maxW="780px"><Badge colorPalette="blue" mb="4">CHAKRA UI LEARNING HUB</Badge><Heading size={{ base: "3xl", md: "5xl" }} lineHeight="1.08" letterSpacing="tight">Learn components by building with them.</Heading><Text mt="5" fontSize={{ base: "md", md: "lg" }} color="fg.muted">A practical, frontend-only guide to Chakra UI. Explore each component in context, try its interactions, and see how the pieces fit together.</Text><Button asChild mt="7" colorPalette="blue" size="lg"><NavLink to="/foundations">Start with foundations <ArrowRight size={18} /></NavLink></Button></Box>
    <SimpleGrid columns={{ base: 1, sm: 3 }} gap="4">{stats.map(([label, value]) => <Box key={label} p="5" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Text color="fg.muted" fontSize="sm">{label}</Text><Text fontSize="2xl" fontWeight="bold" mt="1">{value}</Text></Box>)}</SimpleGrid>
    <Box><Stack gap="2" mb="6"><Heading size="xl">Explore the learning paths</Heading><Text color="fg.muted">Each route pairs Chakra concepts with an interactive example.</Text></Stack><SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap="4">{config.navigation.slice(1).map(({ path, label }) => <Box key={path} p={{ base: 5, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel" transition="transform 160ms ease, border-color 160ms ease" _hover={{ transform: "translateY(-2px)", borderColor: "blue.400" }}><Heading size="md">{label}</Heading><Text color="fg.muted" mt="2" minH={{ md: "48px" }}>{summaries[path]}</Text><Button asChild mt="5" variant="outline" colorPalette="blue" size="sm"><NavLink to={path}>Explore route <ArrowRight size={15} /></NavLink></Button></Box>)}</SimpleGrid></Box>
</Stack></Container>;
export default Home;
