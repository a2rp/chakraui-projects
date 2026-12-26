import { useState } from "react";
import { Box, Button, Container, Heading, HStack, Icon, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { TbBellRinging, TbChevronDown, TbLoader2, TbSparkles } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";

export default function MotionPatterns() {
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [noticeKey, setNoticeKey] = useState(0);
    const [noticeVisible, setNoticeVisible] = useState(false);
    const [entranceKey, setEntranceKey] = useState(0);
    return <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
        <PageIntro eyebrow="LAB 02 - MOTION PATTERNS" title="Give each motion a clear job." description="These patterns use motion to mark arrival, show ongoing work, confirm an action, and reveal content. Replay or trigger each one to inspect its purpose." />
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
            <Stack gap="4" p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <HStack justify="space-between"><Box><Heading as="h2" size="md">Entrance</Heading><Text mt="1" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">A small fade and lift makes new content easier to locate.</Text></Box><Button size="sm" variant="outline" onClick={() => setEntranceKey((key) => key + 1)}>Replay</Button></HStack>
                <Box minH="130px" rounded="lg" bg="gray.50" _dark={{ bg: "gray.800" }} p="4" display="grid" placeItems="center"><HStack key={entranceKey} className="motion-fade-up" px="4" py="3" rounded="lg" bg="teal.100" color="teal.950"><Icon as={TbSparkles} aria-hidden="true" /><Text fontWeight="700">New item arrived</Text></HStack></Box>
            </Stack>
            <Stack gap="4" p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <Box><Heading as="h2" size="md">Ongoing work</Heading><Text mt="1" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">A gentle, steady cue communicates activity without a flashing alert.</Text></Box>
                <HStack minH="130px" rounded="lg" bg="gray.50" _dark={{ bg: "gray.800" }} p="4" justify="center" gap="4"><Icon as={TbLoader2} className="motion-orbit" boxSize="8" color="teal.700" aria-hidden="true" /><Stack gap="1"><Text fontWeight="700">Preparing preview</Text><Text color="gray.500" fontSize="sm">This indicator is decorative.</Text></Stack></HStack>
            </Stack>
            <Stack gap="4" p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <Box><Heading as="h2" size="md">Reveal content</Heading><Text mt="1" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">The trigger stays in place while related information expands below.</Text></Box>
                <Box borderWidth="1px" borderColor="gray.200" _dark={{ borderColor: "gray.700" }} rounded="lg" overflow="hidden"><Button w="full" justifyContent="space-between" variant="ghost" onClick={() => setDetailsOpen((open) => !open)} aria-expanded={detailsOpen}><Text>Why use this motion?</Text><Icon as={TbChevronDown} transform={detailsOpen ? "rotate(180deg)" : "rotate(0deg)"} transition="transform 180ms ease" /></Button><Box maxH={detailsOpen ? "140px" : "0"} opacity={detailsOpen ? 1 : 0} overflow="hidden" transition="max-height 240ms ease, opacity 180ms ease"><Text px="4" pb="4" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">A short reveal shows the relationship between the control and the new content. The same information remains available without motion.</Text></Box></Box>
            </Stack>
            <Stack gap="4" p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <HStack justify="space-between"><Box><Heading as="h2" size="md">Action feedback</Heading><Text mt="1" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Confirm an action close to where it happened.</Text></Box><Button size="sm" colorPalette="teal" onClick={() => { setNoticeVisible(true); setNoticeKey((key) => key + 1); }}>Try action</Button></HStack>
                <Box minH="130px" rounded="lg" bg="gray.50" _dark={{ bg: "gray.800" }} p="4" display="grid" placeItems="center">{noticeVisible ? <HStack key={noticeKey} role="status" className="motion-toast" px="4" py="3" rounded="lg" bg="teal.100" color="teal.950"><Icon as={TbBellRinging} aria-hidden="true" /><Text fontWeight="700">Changes saved</Text></HStack> : <Text color="gray.500" fontSize="sm">Activate Try action to show feedback.</Text>}</Box>
            </Stack>
        </SimpleGrid>
        <Box mt="5" p="4" rounded="lg" bg="teal.50" color="teal.950"><Text fontSize="sm"><strong>Keep it useful:</strong> motion should explain a change, communicate progress, or confirm an action. If it does none of these, leave it out.</Text></Box>
    </Container>;
}
