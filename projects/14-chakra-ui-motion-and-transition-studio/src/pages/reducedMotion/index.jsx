import { useEffect, useState } from "react";
import { Box, Button, Container, Heading, HStack, Icon, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { TbAccessible, TbCheck, TbHeartRateMonitor, TbPlayerPlay } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";
import { useStudioPreferences } from "../../hooks/useStudioPreferences";

export default function ReducedMotion() {
    const { motionPreference, setMotionPreference } = useStudioPreferences();
    const [systemReduced, setSystemReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const [replayKey, setReplayKey] = useState(0);
    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = (event) => setSystemReduced(event.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);
    const reduced = motionPreference === "reduced" || (motionPreference === "system" && systemReduced);

    return <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
        <PageIntro eyebrow="LAB 03 - REDUCED MOTION" title="Respect the way people prefer to move." description="The studio follows the operating system setting by default. You can also choose a reduced-motion preference here; that choice is saved in this browser." />
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
            <Stack gap="5" p={{ base: "5", md: "6" }} rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <HStack gap="3"><Box p="2" rounded="lg" bg="teal.50" color="teal.900"><Icon as={TbAccessible} boxSize="5" aria-hidden="true" /></Box><Box><Heading as="h2" size="md">Motion preference</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Current system setting: {systemReduced ? "reduce motion" : "full motion"}</Text></Box></HStack>
                <Stack gap="2" aria-label="Motion preference choices">
                    <Button aria-pressed={motionPreference === "system"} variant={motionPreference === "system" ? "subtle" : "outline"} colorPalette="teal" justifyContent="flex-start" onClick={() => setMotionPreference("system")}><TbHeartRateMonitor aria-hidden="true" /> Follow system preference {motionPreference === "system" && <TbCheck aria-hidden="true" />}</Button>
                    <Button aria-pressed={motionPreference === "reduced"} variant={motionPreference === "reduced" ? "subtle" : "outline"} colorPalette="teal" justifyContent="flex-start" onClick={() => setMotionPreference("reduced")}><TbAccessible aria-hidden="true" /> Reduce nonessential motion {motionPreference === "reduced" && <TbCheck aria-hidden="true" />}</Button>
                </Stack>
                <Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">This choice only reduces motion further. The studio never overrides a system request to reduce motion.</Text>
            </Stack>
            <Stack gap="4" p={{ base: "5", md: "6" }} rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
                <HStack justify="space-between"><Box><Heading as="h2" size="md">Preview behavior</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">{reduced ? "Reduced motion is active." : "Motion follows the system setting."}</Text></Box><Button size="sm" variant="outline" onClick={() => setReplayKey((key) => key + 1)}><TbPlayerPlay aria-hidden="true" /> Replay</Button></HStack>
                <Box minH="180px" rounded="lg" bg="gray.50" _dark={{ bg: "gray.800" }} display="grid" placeItems="center" overflow="hidden"><HStack key={replayKey} className={reduced ? "" : "motion-fade-up"} px="5" py="4" rounded="xl" bg="teal.100" color="teal.950"><TbCheck size={22} aria-hidden="true" /><Stack gap="0"><Text fontWeight="800">Preference applied</Text><Text fontSize="sm">The result stays clear either way.</Text></Stack></HStack></Box>
            </Stack>
        </SimpleGrid>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" mt="5">{[{ title: "Avoid surprise", body: "Do not use large, unexpected movement for routine feedback." }, { title: "Keep the meaning", body: "When motion is removed, keep the final state and message visible." }, { title: "Respect the system", body: "Use prefers-reduced-motion and keep a simple in-app option." }].map((item) => <Box key={item.title} p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}><Heading as="h3" size="sm">{item.title}</Heading><Text mt="2" fontSize="sm" color="gray.600" _dark={{ color: "gray.300" }} lineHeight="1.6">{item.body}</Text></Box>)}</SimpleGrid>
    </Container>;
}
