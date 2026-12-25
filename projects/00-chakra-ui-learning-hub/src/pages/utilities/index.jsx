import { useState } from "react";
import { Badge, Box, Button, Collapsible, Container, Heading, HStack, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Check, ChevronDown, Copy, Eye, EyeOff } from "lucide-react";

const Utilities = () => {
    const [copied, setCopied] = useState(false);
    const [shown, setShown] = useState(true);
    const [open, setOpen] = useState(false);
    const copy = async () => { try { await navigator.clipboard.writeText("npm install @chakra-ui/react"); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); } };
    return <Container maxW="1100px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette="blue" mb="3">08 · UTILITIES</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Small helpers, smoother workflows</Heading><Text mt="3" color="fg.muted">Disclosure, copy-to-clipboard, and visibility controls make compact utility patterns discoverable and reusable.</Text></Box>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Disclosure</Heading><Text color="fg.muted" fontSize="sm" mb="4">Reveal supporting content when it is needed.</Text><Collapsible.Root open={open} onOpenChange={(event) => setOpen(event.open)}><Collapsible.Trigger asChild><Button variant="outline" w="full" justifyContent="space-between">How does the theme provider work?<ChevronDown size={16} /></Button></Collapsible.Trigger><Collapsible.Content><Box mt="3" p="4" rounded="lg" bg="bg.subtle"><Text color="fg.muted" fontSize="sm">The provider applies your token system and shares color mode state with controls throughout the app.</Text></Box></Collapsible.Content></Collapsible.Root></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Copy a command</Heading><Text color="fg.muted" fontSize="sm" mb="4">Show confirmation after the copy action completes.</Text><HStack><Input readOnly value="npm install @chakra-ui/react" aria-label="Install command" /><Button onClick={copy} colorPalette="blue" variant="outline">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy"}</Button></HStack><Text mt="3" minH="5" role="status" fontSize="sm" color={copied ? "green.600" : "fg.muted"}>{copied ? "Command copied to clipboard." : ""}</Text></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Toggle visibility</Heading><Text color="fg.muted" fontSize="sm" mb="4">Useful for sensitive values or progressive disclosure.</Text><HStack><Input readOnly type={shown ? "text" : "password"} value="demo-access-key-123" aria-label="Demo access key" /><Button aria-label={shown ? "Hide value" : "Show value"} variant="outline" onClick={() => setShown((value) => !value)}>{shown ? <EyeOff size={17} /> : <Eye size={17} />}</Button></HStack></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Empty utility state</Heading><Text color="fg.muted" fontSize="sm" mb="4">Provide a clear next step when there is nothing to show.</Text><Box p="5" rounded="lg" borderWidth="1px" borderStyle="dashed" borderColor="border" textAlign="center"><Text fontWeight="medium">No saved filters yet</Text><Text color="fg.muted" fontSize="sm" mt="1">Save a search to find it again later.</Text><Button mt="4" size="sm" colorPalette="blue">Create a filter</Button></Box></Box>
        </SimpleGrid>
    </Stack></Container>;
};
export default Utilities;
