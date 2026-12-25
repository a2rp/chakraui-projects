import { NavLink } from "react-router-dom";
import { Badge, Box, Button, Container, Heading, SimpleGrid, Stack, Stat, Text } from "@chakra-ui/react";
import { ArrowRight, Blocks, BookOpenCheck, Layers3 } from "lucide-react";
import { config } from "../../config";

const summaries = {
    "/foundations": "Responsive props, layout primitives, spacing, borders, and tokens.",
    "/typography-icons": "Type scale, labels, icons, keyboard hints, and accessible actions.",
    "/forms-inputs": "Validated fields, selections, switches, sliders, and feedback.",
    "/buttons-actions": "Action hierarchy, variants, loading states, and icon buttons.",
    "/data-display": "Tables, stats, progress, badges, loading, and empty states.",
    "/feedback-overlays": "Alerts, toasts, dialogs, drawers, popovers, and tooltips.",
    "/navigation": "Breadcrumbs, tabs, menus, pagination, and guided steps.",
    "/utilities": "Disclosure, copy actions, visibility, and small helpers.",
    "/theme-studio": "Explore brand colors, tokens, radius, density, and color mode.",
    "/patterns": "Combine primitives into dashboard and product UI patterns.",
};
const stats = [{ label: "Learning routes", value: "11", icon: BookOpenCheck }, { label: "Component areas", value: "10", icon: Blocks }, { label: "UI framework", value: "Chakra v3", icon: Layers3 }];
const Home = () => <Container maxW="1440px" px={{ base: 4, md: 8 }} py={{ base: 10, md: 16 }}><Stack gap={{ base: 10, md: 14 }}><Box maxW="780px"><Badge colorPalette="blue" mb="4">CHAKRA UI LEARNING HUB</Badge><Heading size={{ base: "3xl", md: "5xl" }} lineHeight="1.08" letterSpacing="tight">Learn components by building with them.</Heading><Text mt="5" fontSize={{ base: "md", md: "lg" }} color="fg.muted">A practical, frontend-only guide to Chakra UI. Explore each component in context, try its interactions, and see how the pieces fit together.</Text><Button asChild mt="7" colorPalette="blue" size="lg"><NavLink to="/foundations">Start with foundations <ArrowRight size={18} /></NavLink></Button></Box><SimpleGrid columns={{ base: 1, sm: 3 }} gap="4">{stats.map(({ label, value, icon: Icon }) => <FlexStat key={label} label={label} value={value} Icon={Icon} />)}</SimpleGrid><Box><Stack gap="2" mb="6"><Heading size="xl">Explore the learning paths</Heading><Text color="fg.muted">Each route pairs Chakra concepts with an interactive example.</Text></Stack><SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap="4">{config.navigation.slice(1).map(({ path, label }) => <Box key={path} p={{ base: 5, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel" transition="transform 160ms ease, border-color 160ms ease" _hover={{ transform: "translateY(-2px)", borderColor: "blue.400" }}><Heading size="md">{label}</Heading><Text color="fg.muted" mt="2" minH={{ md: "48px" }}>{summaries[path]}</Text><Button asChild mt="5" variant="outline" colorPalette="blue" size="sm"><NavLink to={path}>Explore route <ArrowRight size={15} /></NavLink></Button></Box>)}</SimpleGrid></Box></Stack></Container>;
const FlexStat = ({ label, value, Icon }) => <Stat p="5" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Stack direction="row" align="center" justify="space-between"><Box><Stat.Label color="fg.muted">{label}</Stat.Label><Stat.ValueText fontSize="2xl" fontWeight="bold">{value}</Stat.ValueText></Box><Box color="blue.500"><Icon size={24} /></Box></Stack></Stat>;
export default Home;
