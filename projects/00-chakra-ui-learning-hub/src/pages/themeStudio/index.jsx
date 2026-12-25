import { useState } from "react";
import { Badge, Box, Button, Container, Heading, HStack, Input, SimpleGrid, Stack, Switch, Text } from "@chakra-ui/react";
import { Moon, Palette, Sun } from "lucide-react";
import { useColorMode } from "../../components/ui/color-mode";

const palettes = ["blue", "teal", "purple", "orange", "pink", "green"];
const ThemeStudio = () => {
    const [palette, setPalette] = useState("blue");
    const [radius, setRadius] = useState("16px");
    const [compact, setCompact] = useState(false);
    const { colorMode, toggleColorMode } = useColorMode();
    return <Container maxW="1100px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette={palette} mb="3">09 · THEME STUDIO</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Shape a consistent visual system</Heading><Text mt="3" color="fg.muted">Preview Chakra semantic palettes, surface density, corner radius, and color mode together. These controls are local to the preview except for the app-wide color mode.</Text></Box>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
            <Stack gap="5">
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><HStack mb="4"><Palette size={19} /><Heading size="md">Brand palette</Heading></HStack><Text color="fg.muted" fontSize="sm" mb="4">Choose a semantic color for the component preview.</Text><HStack gap="2" flexWrap="wrap">{palettes.map((name) => <Button key={name} size="sm" colorPalette={name} variant={palette === name ? "solid" : "outline"} onClick={() => setPalette(name)} textTransform="capitalize">{name}</Button>)}</HStack></Box>
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Corner radius</Heading><Text color="fg.muted" fontSize="sm" mb="4">Preview a component shape range.</Text><HStack gap="2" flexWrap="wrap">{[["Tight", "6px"], ["Default", "16px"], ["Rounded", "28px"]].map(([label, value]) => <Button key={value} size="sm" variant={radius === value ? "solid" : "outline"} colorPalette={palette} onClick={() => setRadius(value)}>{label}</Button>)}</HStack><Box mt="5" p="4" borderWidth="1px" borderColor={`${palette}.200`} rounded={radius} bg={`${palette}.subtle`}><Text fontWeight="semibold">Radius preview · {radius}</Text></Box></Box>
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Density and color mode</Heading><HStack justify="space-between" mt="4"><Box><Text fontWeight="medium">Compact spacing</Text><Text fontSize="sm" color="fg.muted">Tighten preview card padding.</Text></Box><Switch.Root checked={compact} onCheckedChange={(event) => setCompact(event.checked)} aria-label="Compact spacing"><Switch.HiddenInput /><Switch.Control><Switch.Thumb /></Switch.Control></Switch.Root></HStack><HStack justify="space-between" mt="5"><HStack><Sun size={17} /><Text fontSize="sm">Light</Text><Moon size={17} /><Text fontSize="sm">Dark</Text></HStack><Button size="sm" variant="outline" onClick={toggleColorMode}>Switch to {colorMode === "dark" ? "light" : "dark"}</Button></HStack></Box>
            </Stack>
            <Box p={{ base: 4, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><HStack justify="space-between" mb="5"><Heading size="md">Live component preview</Heading><Badge colorPalette={palette}>{colorMode} mode</Badge></HStack><Stack gap={compact ? 3 : 5}><Box p={compact ? 3 : 5} borderWidth="1px" borderColor="border" rounded={radius} bg="bg.subtle"><Text fontSize="sm" color="fg.muted">PROJECT · CHK-204</Text><Heading size="lg" mt="2">Theme controls</Heading><Text mt="2" fontSize="sm" color="fg.muted">A reusable surface responds to the chosen palette and spacing.</Text><HStack mt={compact ? 3 : 5}><Button size="sm" colorPalette={palette}>Primary action</Button><Button size="sm" variant="outline">Secondary</Button></HStack></Box><Box p={compact ? 3 : 5} borderWidth="1px" borderColor="border" rounded={radius}><Text fontWeight="semibold">Design token preview</Text><Text mt="2" fontSize="sm" color="fg.muted">Primary color · {palette} / radius · {radius} / density · {compact ? "compact" : "comfortable"}</Text></Box><Input aria-label="Theme preview search" placeholder="Search components" colorPalette={palette} /></Stack><Button mt="5" size="sm" variant="ghost" onClick={() => { setPalette("blue"); setRadius("16px"); setCompact(false); }}>Reset preview values</Button></Box>
        </SimpleGrid>
        <Box p="5" rounded="xl" bg="blue.subtle" borderWidth="1px" borderColor="blue.muted"><Text fontWeight="semibold">Theme architecture</Text><Text mt="1" color="fg.muted" fontSize="sm">The shared Chakra system defines reusable brand and typography tokens. Components consume semantic values so palette and color mode stay coherent.</Text></Box>
    </Stack></Container>;
};
export default ThemeStudio;
