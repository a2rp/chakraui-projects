import { Badge, Box, Button, Carousel, Clipboard, Code, Container, FormatByte, FormatNumber, Heading, HStack, Link, LocaleProvider, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink } from "lucide-react";

const slides = [
    { title: "Carousel", description: "Use compound controls for slide navigation, indicators, drag interaction, and accessible labels.", palette: "blue" },
    { title: "Clipboard", description: "Compose copy triggers with visible status so the result is clear to sighted and assistive-technology users.", palette: "purple" },
    { title: "Internationalization", description: "Format amounts and file sizes with locale-aware components instead of hand-built strings.", palette: "teal" },
    { title: "Composition", description: "Build a product-specific interface from Chakra primitives and documented snippet patterns.", palette: "orange" },
];

const SnippetCard = ({ title, description, code, href }) => <Box p={{ base: 4, md: 5 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md">{title}</Heading><Text mt="2" color="fg.muted" fontSize="sm">{description}</Text><Box as="pre" mt="4" p="4" overflowX="auto" rounded="lg" bg="bg.subtle" fontSize="xs" whiteSpace="pre"><Code>{code}</Code></Box><Link href={href} target="_blank" rel="noreferrer" mt="4" display="inline-flex" alignItems="center" gap="2" color="blue.600" fontSize="sm" fontWeight="600">Open official guide <ExternalLink size={14} /></Link></Box>;

export default function ComponentCatalog() {
    return <Container maxW="1100px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="9">
        <Box maxW="780px"><Badge colorPalette="blue" mb="3">12 · COMPONENT CATALOG</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Explore the component long tail</Heading><Text mt="3" color="fg.muted">Practice the components and compositions that don’t fit neatly into the core form, navigation, or feedback lessons. The examples below include working Chakra components and source patterns for snippet-based compositions.</Text></Box>

        <Box p={{ base: 4, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel">
            <HStack justify="space-between" align="start" mb="5" gap="4" flexWrap="wrap"><Box><Heading size="md">Carousel</Heading><Text mt="1" fontSize="sm" color="fg.muted">Navigate slides with buttons and indicators; swipe or drag on supported devices.</Text></Box><Badge colorPalette="blue">Live demo</Badge></HStack>
            <Carousel.Root slideCount={slides.length} aria-label="Chakra component topics" allowMouseDrag>
                <Carousel.ItemGroup>
                    {slides.map((slide, index) => <Carousel.Item key={slide.title} index={index}>
                        <Box minH="190px" p={{ base: 5, md: 7 }} rounded="lg" bg={`${slide.palette}.subtle`} borderWidth="1px" borderColor={`${slide.palette}.muted`}>
                            <Badge colorPalette={slide.palette}>TOPIC {String(index + 1).padStart(2, "0")}</Badge><Heading size="lg" mt="4">{slide.title}</Heading><Text mt="2" maxW="650px" color="fg.muted">{slide.description}</Text>
                        </Box>
                    </Carousel.Item>)}
                </Carousel.ItemGroup>
                <HStack mt="4" justify="space-between"><HStack><Carousel.PrevTrigger asChild><Button size="sm" variant="outline" aria-label="Previous slide"><ArrowLeft size={15} /> Previous</Button></Carousel.PrevTrigger><Carousel.NextTrigger asChild><Button size="sm" variant="outline" aria-label="Next slide">Next <ArrowRight size={15} /></Button></Carousel.NextTrigger></HStack><Carousel.Indicators /></HStack>
            </Carousel.Root>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
            <Box p={{ base: 4, md: 5 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><HStack justify="space-between"><Heading size="md">Clipboard</Heading><Badge colorPalette="green">Live demo</Badge></HStack><Text mt="2" color="fg.muted" fontSize="sm">Copy a command and use the built-in copied state.</Text><Box mt="5" p="3" rounded="lg" bg="bg.subtle" fontFamily="mono" fontSize="sm" overflowX="auto">npm install @chakra-ui/react</Box><Clipboard.Root mt="3" value="npm install @chakra-ui/react"><Clipboard.Trigger asChild><Button size="sm" variant="outline"><Clipboard.CopyText>Copy command</Clipboard.CopyText><Clipboard.Indicator><Copy size={15} /></Clipboard.Indicator></Button></Clipboard.Trigger><Clipboard.Input /></Clipboard.Root></Box>
            <Box p={{ base: 4, md: 5 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><HStack justify="space-between"><Heading size="md">Locale-aware formatting</Heading><Badge colorPalette="green">Live demo</Badge></HStack><Text mt="2" color="fg.muted" fontSize="sm">`FormatNumber` and `FormatByte` use locale-aware formatting.</Text><Stack mt="5" gap="3"><HStack justify="space-between" p="3" rounded="lg" bg="bg.subtle"><Text fontSize="sm">Currency</Text><LocaleProvider locale="en-IN"><Text fontWeight="600"><FormatNumber value={125000.5} style="currency" currency="INR" /></Text></LocaleProvider></HStack><HStack justify="space-between" p="3" rounded="lg" bg="bg.subtle"><Text fontSize="sm">Storage</Text><LocaleProvider locale="en-IN"><Text fontWeight="600"><FormatByte value={15728640} /></Text></LocaleProvider></HStack></Stack></Box>
        </SimpleGrid>

        <Box><Heading size="lg" mb="4">Snippet-based compositions</Heading><Text mb="5" color="fg.muted">Some documented patterns are assembled from Chakra primitives or added as CLI snippets, rather than imported as a single component from `@chakra-ui/react`.</Text><SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
            <SnippetCard title="Navigation menu" description="The docs cover grouped site navigation and keyboard movement. This hub’s installed Chakra 3.38 package does not currently export NavigationMenu, so verify the package API before using the docs example." code={'// Documented NavigationMenu anatomy\n// Check the installed package before importing\n\n<NavigationMenu.Root>\n  <NavigationMenu.List>\n    <NavigationMenu.Item value="learn">\n      <NavigationMenu.Trigger>Learn</NavigationMenu.Trigger>\n      <NavigationMenu.Content>...links</NavigationMenu.Content>\n    </NavigationMenu.Item>\n  </NavigationMenu.List>\n</NavigationMenu.Root>'} href="https://chakra-ui.com/docs/components/navigation-menu" />
            <SnippetCard title="Guided tour" description="A tour connects spotlight targets, step actions, focus handling, and route or async effects. Chakra documents it as a composable local snippet." code={'npx @chakra-ui/cli snippet add tour\n\nimport { Tour } from "@/components/ui/tour"\nimport { useTour } from "@chakra-ui/react"\n\nconst tour = useTour({ steps })\n<Tour tour={tour} />'} href="https://chakra-ui.com/docs/components/tour" />
            <SnippetCard title="Rich text editor" description="The editor composition is built on Tiptap. Add the official snippet and StarterKit when a project needs formatted editing." code={'npx @chakra-ui/cli snippet add rich-text-editor\nnpm install @tiptap/starter-kit\n\nimport { RichTextEditor } from "@/components/ui/rich-text-editor"\nconst editor = useEditor({\n  extensions: [StarterKit],\n  content: "<p>Write something...</p>",\n})'} href="https://chakra-ui.com/docs/components/rich-text-editor" />
            <SnippetCard title="Other catalog topics" description="Continue with Carousel, Clipboard, calendar/date input, Collapsible, Download Trigger, QR Code, Marquee, Listbox, and Overlay Manager using the official component catalog." code={'npx @chakra-ui/cli snippet add --help\n\n// Chakra UI v3 component catalog\n// includes UI components, utilities, and concepts'} href="https://chakra-ui.com/docs/components/concepts/overview" />
        </SimpleGrid></Box>

        <Box p="5" rounded="xl" bg="blue.subtle" borderWidth="1px" borderColor="blue.muted"><HStack><Check size={18} /><Text fontWeight="semibold">Practice the composition, not just the import</Text></HStack><Text mt="2" color="fg.muted" fontSize="sm">For snippet-based APIs, review the generated source, identify the state machine and semantic parts, then adapt the markup and styling to the product rather than treating the snippet as a black box.</Text></Box>
    </Stack></Container>;
}
