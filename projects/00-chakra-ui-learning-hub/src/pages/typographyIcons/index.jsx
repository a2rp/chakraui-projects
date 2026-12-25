import { useState } from "react";
import { Badge, Box, Button, Container, Heading, HStack, IconButton, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Bell, Check, Copy, Heart, Search, Settings, Star } from "lucide-react";

const examples = [
    { token: "Display", size: "5xl", note: "Use once for the page’s main message." },
    { token: "Heading 1", size: "4xl", note: "Introduce a major section or screen." },
    { token: "Heading 2", size: "2xl", note: "Separate related content groups." },
    { token: "Body", size: "md", note: "Comfortable reading for most interface text." },
    { token: "Caption", size: "sm", note: "Supporting labels and secondary metadata." },
];

const TypographyIcons = () => {
    const [copied, setCopied] = useState(false);
    const copyName = async () => {
        try { await navigator.clipboard.writeText("lucide-react: Search"); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); }
    };
    return <Container maxW="1200px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette="blue" mb="3">02 · TYPOGRAPHY & ICONS</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Make content easy to scan</Heading><Text mt="3" color="fg.muted">A clear type hierarchy gives every message a role. Icons add quick visual cues when their meaning is familiar and their controls have accessible names.</Text></Box>
        <Box p={{ base: 4, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="lg" mb="5">Type scale</Heading><Stack gap="5">{examples.map(({ token, size, note }) => <HStack key={token} align="baseline" justify="space-between" gap="5" borderBottomWidth="1px" borderColor="border" pb="4" flexWrap="wrap"><Box minW="140px"><Text fontWeight="semibold">{token}</Text><Text fontSize="xs" color="fg.muted">{size}</Text></Box><Heading size={size} flex="1" minW="220px" lineHeight="1.2">The quick brown fox</Heading><Text display={{ base: "none", lg: "block" }} maxW="240px" color="fg.muted" fontSize="sm">{note}</Text></HStack>)}</Stack></Box>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Icon actions</Heading><Text color="fg.muted" fontSize="sm" mb="5">Give icon-only buttons a visible tooltip or an accessible label.</Text><HStack gap="3" flexWrap="wrap"><IconButton aria-label="Search" variant="outline"><Search /></IconButton><IconButton aria-label="Notifications" variant="outline"><Bell /></IconButton><IconButton aria-label="Settings" variant="outline"><Settings /></IconButton><IconButton aria-label="Add to favorites" colorPalette="pink"><Heart /></IconButton><Button onClick={copyName} variant="outline" size="sm"><Copy size={16} /> {copied ? "Copied" : "Copy icon name"}</Button></HStack></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Labels and field text</Heading><Text color="fg.muted" fontSize="sm" mb="5">Pair controls with clear visible labels and a short hint when context helps.</Text><Stack gap="2"><Text as="label" htmlFor="icon-search" fontWeight="medium">Search components</Text><HStack><Search size={17} /><Input id="icon-search" placeholder="Try ‘button’ or ‘dialog’" /></HStack><Text fontSize="sm" color="fg.muted">Search by component name or the task you want to solve.</Text></Stack></Box>
        </SimpleGrid>
        <Box p="5" rounded="xl" bg="blue.subtle" borderWidth="1px" borderColor="blue.muted"><HStack><Star size={20} /><Text fontWeight="semibold">Accessibility reminder</Text></HStack><Text mt="2" color="fg.muted" fontSize="sm">Decorative icons can be hidden from assistive technology. For icon-only controls, provide an aria-label that describes the action, such as “Open search”.</Text><HStack mt="4" fontSize="sm" color="fg.muted"><Check size={16} /> Text labels stay visible at every screen size.</HStack></Box>
    </Stack></Container>;
};

export default TypographyIcons;
