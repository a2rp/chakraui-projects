import { useState } from "react";
import { Badge, Box, Button, Container, Heading, HStack, SimpleGrid, Slider, Stack, Text } from "@chakra-ui/react";

const spacing = [0, 1, 2, 3, 4, 6, 8, 12];
const colors = ["blue", "teal", "purple", "orange", "pink", "gray"];

const Foundations = () => {
    const [gap, setGap] = useState(4);
    const [columns, setColumns] = useState(3);
    return <Container maxW="1200px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}>
        <Stack gap="10">
            <Box maxW="760px"><Badge colorPalette="blue" mb="3">01 · FOUNDATIONS</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Build layouts from a consistent system</Heading><Text mt="3" color="fg.muted">Explore Chakra’s composable layout primitives, responsive values, spacing scale, and semantic color tokens. Change the controls to see the examples respond.</Text></Box>
            <Box p={{ base: 4, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel">
                <HStack justify="space-between" mb="5" flexWrap="wrap"><Heading size="lg">Responsive grid</Heading><Badge variant="subtle">SimpleGrid · Stack · Box</Badge></HStack>
                <SimpleGrid columns={{ base: 1, sm: 2, md: columns }} gap={gap}>
                    {["Layout primitives", "Responsive props", "Composable spacing", "Token-driven color", "Flexible alignment", "Accessible defaults"].map((item, index) => <Box key={item} minH="100px" p="4" rounded="lg" borderWidth="1px" borderColor="border" bg={`${colors[index]}.subtle`}><Text fontWeight="semibold">{item}</Text><Text mt="1" fontSize="sm" color="fg.muted">Card {index + 1} reflows at breakpoints.</Text></Box>)}
                </SimpleGrid>
                <SimpleGrid columns={{ base: 1, md: 2 }} gap="6" mt="7">
                    <Box><Text mb="2" fontWeight="medium">Columns: {columns}</Text><Slider.Root min={1} max={4} step={1} value={[columns]} onValueChange={(event) => setColumns(event.value[0])} aria-label="Grid columns"><Slider.Control><Slider.Track><Slider.Range /></Slider.Track><Slider.Thumbs /></Slider.Control></Slider.Root></Box>
                    <Box><Text mb="2" fontWeight="medium">Gap: {gap} (spacing scale)</Text><Slider.Root min={1} max={8} step={1} value={[gap]} onValueChange={(event) => setGap(event.value[0])} aria-label="Grid gap"><Slider.Control><Slider.Track><Slider.Range /></Slider.Track><Slider.Thumbs /></Slider.Control></Slider.Root></Box>
                </SimpleGrid>
            </Box>
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="4">Spacing scale</Heading><Stack gap="3">{spacing.map((unit) => <HStack key={unit} gap="3"><Text w="12" fontSize="sm" color="fg.muted">{unit}</Text><Box h="3" w={`${Math.max(unit * 12, 4)}px`} rounded="full" bg="blue.500" /><Text fontSize="sm">{unit === 0 ? "0" : `${unit} × 0.25rem`}</Text></HStack>)}</Stack></Box>
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="4">Semantic color palettes</Heading><Stack gap="3">{colors.map((color) => <HStack key={color} justify="space-between"><Text textTransform="capitalize" fontSize="sm">{color}</Text><HStack gap="1">{["subtle", "muted", "emphasized", "solid"].map((step) => <Box key={step} title={`${color}.${step}`} w={{ base: 10, md: 14 }} h="8" rounded="md" bg={`${color}.${step}`} />)}</HStack></HStack>)}</Stack><Button mt="5" size="sm" variant="outline" onClick={() => { setGap(4); setColumns(3); }}>Reset layout controls</Button></Box>
            </SimpleGrid>
            <Box p="5" rounded="xl" bg="blue.subtle" borderWidth="1px" borderColor="blue.muted"><Text fontWeight="semibold">Responsive recipe</Text><Text mt="1" color="fg.muted" fontSize="sm">Use responsive values to change columns from one on small screens to two or three on larger screens, without custom media-query CSS.</Text></Box>
        </Stack>
    </Container>;
};

export default Foundations;
