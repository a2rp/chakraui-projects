import { Badge, Box, Button, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowUpRight, TbCalendarEvent, TbColorSwatch, TbListTree, TbAdjustments } from "react-icons/tb";
import { DemoPage } from "../../components/DemoShell";

const labs = [
    { path: "/inputs", icon: TbCalendarEvent, number: "01", title: "Advanced inputs", description: "Date ranges, color selection, tags, and local file selection." },
    { path: "/collections", icon: TbListTree, number: "02", title: "Collections", description: "Searchable options, multi-select lists, and hierarchical data." },
    { path: "/controls", icon: TbAdjustments, number: "03", title: "Interactive controls", description: "Ratings, segmented choices, one-time codes, and numeric controls." },
];

export default function Home() {
    return (
        <DemoPage eyebrow="CHAKRA UI V3 | INTERACTIVE LAB" title="Explore the components behind richer interfaces." description="Prism is a practical component lab for advanced Chakra UI controls. Change values, open menus, select files, and explore how each pattern behaves.">
            <Box p={{ base: "5", md: "8" }} rounded="3xl" bg="purple.950" color="white" overflow="hidden" position="relative">
                <Box position="absolute" w="260px" h="260px" rounded="full" bg="purple.500" opacity="0.25" filter="blur(60px)" right="-70px" top="-110px" />
                <Stack position="relative" maxW="650px" gap="4">
                    <Badge alignSelf="start" colorPalette="purple" variant="solid">Built with Chakra UI v3</Badge>
                    <Heading size={{ base: "xl", md: "2xl" }} letterSpacing="-0.03em">Try the component. See the state. Learn the pattern.</Heading>
                    <Text color="purple.100">A focused, frontend-only showcase of component composition, keyboard-friendly interactions, and useful states.</Text>
                    <Button asChild alignSelf="start" colorPalette="purple" variant="solid" bg="white" color="purple.950" _hover={{ bg: "purple.100" }}>
                        <RouterLink to="/inputs">Explore the labs <TbArrowUpRight /></RouterLink>
                    </Button>
                </Stack>
            </Box>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
                {labs.map(({ path, icon: Icon, number, title, description }) => (
                    <Box key={path} asChild>
                        <RouterLink to={path}>
                            <Stack h="full" gap="4" p="5" borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" transition="border-color 150ms, transform 150ms" _hover={{ borderColor: "purple.400", transform: "translateY(-2px)" }}>
                                <HStack justify="space-between"><Box p="2.5" rounded="xl" bg="purple.subtle" color="purple.fg"><Icon size={21} /></Box><Text color="fg.muted" fontSize="sm" fontWeight="700">{number}</Text></HStack>
                                <Box><Heading size="md">{title}</Heading><Text mt="2" color="fg.muted" fontSize="sm">{description}</Text></Box>
                                <HStack mt="auto" color="purple.600" fontSize="sm" fontWeight="700">Open lab <TbArrowUpRight /></HStack>
                            </Stack>
                        </RouterLink>
                    </Box>
                ))}
            </SimpleGrid>
            <SimpleGrid columns={{ base: 1, sm: 3 }} gap="4">
                {[[TbCalendarEvent, "Date and color", "Structured values"], [TbColorSwatch, "Lists and tags", "Search and selection"], [TbListTree, "Keyboard support", "Accessible patterns"]].map(([Icon, title, detail]) => (
                    <HStack key={title} p="4" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.subtle" align="start">
                        <Box color="purple.600" pt="0.5"><Icon size={18} /></Box><Box><Text fontSize="sm" fontWeight="700">{title}</Text><Text fontSize="xs" color="fg.muted">{detail}</Text></Box>
                    </HStack>
                ))}
            </SimpleGrid>
        </DemoPage>
    );
}
