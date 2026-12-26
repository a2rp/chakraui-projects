import { useState } from "react";
import { Box, Button, Container, Field, Heading, HStack, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import PageIntro from "../../components/PageIntro";

const easings = [
    { label: "Ease out - settle into place", value: "cubic-bezier(.2,.8,.2,1)" },
    { label: "Ease in - build from rest", value: "cubic-bezier(.4,0,1,1)" },
    { label: "Ease in-out - balanced", value: "cubic-bezier(.4,0,.2,1)" },
    { label: "Linear - constant speed", value: "linear" },
];

export default function Transitions() {
    const [duration, setDuration] = useState(420);
    const [easing, setEasing] = useState(easings[0].value);
    const [expanded, setExpanded] = useState(false);
    return <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
        <PageIntro eyebrow="LAB 01 - TRANSITIONS" title="Tune the change, not just the component." description="A transition connects a before and after state. Adjust timing and easing, then toggle the preview to compare how the same change feels." />
        <SimpleGrid columns={{ base: 1, lg: 5 }} gap="5" alignItems="start">
            <Stack gridColumn={{ lg: "span 2" }} gap="5" p="5" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }} rounded="xl">
                <Heading as="h2" size="md">Transition controls</Heading>
                <Field.Root><Field.Label htmlFor="tempo-duration">Duration: {duration} ms</Field.Label><Input id="tempo-duration" type="range" min="120" max="1000" step="40" value={duration} onChange={(event) => setDuration(Number(event.target.value))} accentColor="teal" /></Field.Root>
                <Field.Root><Field.Label htmlFor="tempo-easing">Easing</Field.Label><Box as="select" id="tempo-easing" value={easing} onChange={(event) => setEasing(event.target.value)} minH="10" px="3" rounded="md" borderWidth="1px" borderColor="gray.300" bg="white" _dark={{ bg: "gray.800", borderColor: "gray.600" }}>{easings.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</Box></Field.Root>
                <Button colorPalette="teal" onClick={() => setExpanded((value) => !value)}>{expanded ? "Reset preview" : "Toggle preview"}</Button>
                <Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Try a short ease-out for a responsive control, then compare it with a slower linear change.</Text>
            </Stack>
            <Stack gridColumn={{ lg: "span 3" }} gap="4" p={{ base: "5", md: "7" }} borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }} rounded="xl" minH="340px">
                <HStack justify="space-between"><Heading as="h2" size="md">Live transition preview</Heading><Text color="gray.500" fontSize="sm">{expanded ? "Expanded" : "Resting"}</Text></HStack>
                <Box flex="1" minH="220px" rounded="lg" bg="gray.50" _dark={{ bg: "gray.800" }} display="grid" placeItems="center" overflow="hidden">
                    <Box p="5" rounded="2xl" bg={expanded ? "teal.700" : "white"} color={expanded ? "white" : "gray.900"} borderWidth="1px" borderColor={expanded ? "teal.700" : "gray.200"} boxShadow={expanded ? "xl" : "sm"} style={{ transform: expanded ? "translateY(-14px) scale(1.08)" : "translateY(0) scale(1)", transition: `transform ${duration}ms ${easing}, background-color ${duration}ms ${easing}, color ${duration}ms ${easing}, box-shadow ${duration}ms ${easing}` }}>
                        <Text fontWeight="800">{expanded ? "State changed" : "Ready to move"}</Text><Text fontSize="sm" mt="1" opacity=".8">{expanded ? "Motion connects the two states." : "Activate Toggle preview to begin."}</Text>
                    </Box>
                </Box>
                <HStack flexWrap="wrap" gap="2"><Text fontSize="xs" color="gray.500">transition-property</Text>{["transform", "background-color", "color", "box-shadow"].map((property) => <Text key={property} px="2" py="1" rounded="md" bg="teal.50" color="teal.900" fontSize="xs" fontFamily="mono">{property}</Text>)}</HStack>
            </Stack>
        </SimpleGrid>
        <Box mt="5" p="5" rounded="xl" borderWidth="1px" borderColor="gray.200" bg="white" _dark={{ bg: "gray.900", borderColor: "gray.700" }}><Heading as="h2" size="sm" mb="2">A useful rule</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Animate the properties that communicate the state change. Prefer transform and opacity for movement, and keep duration proportional to the size of the change.</Text></Box>
    </Container>;
}
