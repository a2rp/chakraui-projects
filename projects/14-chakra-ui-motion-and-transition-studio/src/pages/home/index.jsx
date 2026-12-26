import { useState } from "react";
import { Box, Button, Container, Heading, HStack, Icon, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowRight, TbArrowsExchange, TbHandClick, TbHeartRateMonitor, TbPlayerPlay, TbSparkles } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";
import { config } from "../../config";

const cards = [
    { path: "/transitions", label: "Transitions", description: "Tune duration and easing, then feel the difference on a live component.", icon: TbArrowsExchange, number: "01" },
    { path: "/patterns", label: "Motion patterns", description: "Explore entrance, loading, feedback, and expand patterns in context.", icon: TbSparkles, number: "02" },
    { path: "/reduced-motion", label: "Reduced motion", description: "See how the studio adapts motion for comfort and preference.", icon: TbHeartRateMonitor, number: "03" },
];

export default function Overview() {
    const [playKey, setPlayKey] = useState(0);
    return <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
        <PageIntro eyebrow="CHAKRA UI V3 - MOTION STUDIO" title="Make every movement earn its place." description="A practical lab for transitions, interface motion, and reduced-motion preferences. Change a setting, replay a pattern, and notice how motion helps people understand what changed." />
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" mb="7">
            <Box rounded="2xl" bg="teal.950" color="white" p={{ base: "6", md: "9" }} minH="280px" display="flex" flexDirection="column" justifyContent="space-between" overflow="hidden">
                <HStack><Icon as={TbHandClick} aria-hidden="true" /><Text fontSize="sm" color="teal.100">Small motion, clear meaning</Text></HStack>
                <Stack gap="4" maxW="lg"><Heading as="h2" size={{ base: "xl", md: "2xl" }} letterSpacing="-0.03em">Show what changed. Keep people in control.</Heading><Text color="teal.100" lineHeight="1.7">Use motion to connect states, give feedback, and guide attention without making the interface feel busy.</Text><Button alignSelf="flex-start" colorPalette="teal" bg="teal.200" color="teal.950" _hover={{ bg: "white" }} onClick={() => setPlayKey((key) => key + 1)}><TbPlayerPlay aria-hidden="true" /> Replay the cue</Button></Stack>
                <Box key={playKey} aria-hidden="true" className="motion-fade-up" w="12" h="2" rounded="full" bg="teal.300" />
            </Box>
            <Box rounded="2xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }} p={{ base: "6", md: "9" }} display="flex" flexDirection="column" justifyContent="space-between" gap="6">
                <HStack justify="space-between"><Text fontWeight="700">Motion in context</Text><Text color="gray.500" fontSize="sm">Preview</Text></HStack>
                <HStack justify="center" minH="120px" gap="5"><Box className="motion-pulse" w="16" h="16" rounded="2xl" bg="teal.100" color="teal.900" display="grid" placeItems="center"><TbSparkles size={28} aria-hidden="true" /></Box><Box className="motion-orbit" w="9" h="9" rounded="full" border="3px solid" borderColor="teal.500" borderTopColor="transparent" aria-hidden="true" /></HStack>
                <Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Motion is a cue. Keep it short, predictable, and easy to opt out of.</Text>
            </Box>
        </SimpleGrid>
        <HStack mb="4" justify="space-between" align="end"><Box><Heading as="h2" size="lg">Explore the studio</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} mt="1">Three focused areas, one consistent interaction language.</Text></Box></HStack>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">{cards.map((card) => <Box key={card.path} asChild><RouterLink to={card.path}><Stack h="full" gap="4" p="5" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }} rounded="xl" transition="transform 180ms ease, border-color 180ms ease" _hover={{ transform: "translateY(-3px)", borderColor: "teal.400" }}><HStack justify="space-between"><Box p="2" rounded="lg" bg="teal.50" color="teal.800"><Icon as={card.icon} boxSize="5" aria-hidden="true" /></Box><Text fontSize="xs" color="gray.500" fontWeight="700">{card.number}</Text></HStack><Box><Heading as="h3" size="md">{card.label}</Heading><Text mt="2" color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm" lineHeight="1.6">{card.description}</Text></Box><HStack color="teal.700" _dark={{ color: "teal.200" }} fontWeight="700" fontSize="sm">Open lab <TbArrowRight aria-hidden="true" /></HStack></Stack></RouterLink></Box>)}</SimpleGrid>
        <HStack mt="6" px="4" py="3" rounded="lg" bg="gray.100" color="gray.700" _dark={{ bg: "gray.800", color: "gray.200" }}><Text fontSize="sm">Current preference:</Text><Text fontSize="sm" fontWeight="700">{config.name} follows your system motion setting by default.</Text></HStack>
    </Container>;
}
