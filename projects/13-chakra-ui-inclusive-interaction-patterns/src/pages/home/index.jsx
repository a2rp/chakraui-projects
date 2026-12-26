import { Badge, Box, Button, Container, Heading, HStack, Icon, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowUpRight, TbCheck, TbForms, TbFocus2, TbMessageCircle } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";

const sections = [
    { path: "/keyboard-focus", icon: TbFocus2, number: "01", title: "Keyboard & focus", description: "Move through tabs and menus without losing your place." },
    { path: "/forms", icon: TbForms, number: "02", title: "Accessible forms", description: "Connect labels, help, validation, and clear next steps." },
    { path: "/feedback", icon: TbMessageCircle, number: "03", title: "Dialogs & feedback", description: "Keep focus contained and announce useful status changes." },
];

const principles = ["A visible focus ring", "Errors explained in text", "Status announced when it changes", "Motion follows your device preference"];

export default function Home() {
    return (
        <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
            <PageIntro eyebrow="CHAKRA UI V3 · INCLUSIVE PATTERNS" title="Make every interaction easier to use." description="Kindline is a small, practical guide to inclusive interface behavior. Try each pattern with a keyboard, screen reader, or pointer and see what the interface communicates." />
            <Box bg="teal.950" color="white" rounded="3xl" p={{ base: "6", md: "9" }} mb="7" overflow="hidden">
                <Stack maxW="3xl" gap="4">
                    <Badge alignSelf="start" colorPalette="teal" variant="solid">Built with Chakra UI v3</Badge>
                    <Heading size={{ base: "xl", md: "2xl" }} letterSpacing="-0.03em">Inclusive by default. Clear in every state.</Heading>
                    <Text color="teal.50" maxW="2xl" lineHeight="1.7">Accessibility works best when it is part of the component, the content, and the interaction together. Explore a few patterns that make that practical.</Text>
                    <Button asChild alignSelf="start" colorPalette="teal" bg="white" color="teal.950" _hover={{ bg: "teal.50" }}>
                        <RouterLink to="/keyboard-focus">Start with keyboard patterns <TbArrowUpRight aria-hidden="true" /></RouterLink>
                    </Button>
                </Stack>
            </Box>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" mb="7">
                {sections.map(({ path, icon, number, title, description }) => (
                    <Box key={path} asChild>
                        <RouterLink to={path}>
                            <Stack h="full" gap="4" p="5" borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" transition="border-color 150ms, transform 150ms" _hover={{ borderColor: "teal.600", transform: "translateY(-2px)" }}>
                                <HStack justify="space-between"><Box p="3" rounded="xl" bg="teal.subtle" color="teal.fg"><Icon as={icon} boxSize="5" /></Box><Text fontSize="sm" fontWeight="700" color="fg.muted">{number}</Text></HStack>
                                <Box><Heading size="md">{title}</Heading><Text mt="2" color="fg.muted" fontSize="sm" lineHeight="1.65">{description}</Text></Box>
                                <HStack mt="auto" color="teal.700" fontWeight="700" fontSize="sm">Open pattern <TbArrowUpRight aria-hidden="true" /></HStack>
                            </Stack>
                        </RouterLink>
                    </Box>
                ))}
            </SimpleGrid>
            <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.subtle" p={{ base: "5", md: "6" }}>
                <HStack align="start" gap="3" mb="4"><Box color="teal.700" pt="1"><TbCheck size={20} aria-hidden="true" /></Box><Box><Heading size="md">What to notice</Heading><Text color="fg.muted" fontSize="sm" mt="1">Use the patterns as a quick inclusive interaction checklist.</Text></Box></HStack>
                <SimpleGrid columns={{ base: 1, sm: 2 }} gap="3">
                    {principles.map((principle) => <HStack key={principle} align="start" gap="2"><TbCheck size={16} aria-hidden="true" /><Text fontSize="sm">{principle}</Text></HStack>)}
                </SimpleGrid>
                <Text mt="5" color="fg.muted" fontSize="xs">Keyboard shortcut: press <Box as="kbd" px="1.5" py="0.5" borderWidth="1px" rounded="sm" fontFamily="mono">Tab</Box> to begin exploring.</Text>
            </Box>
        </Container>
    );
}
