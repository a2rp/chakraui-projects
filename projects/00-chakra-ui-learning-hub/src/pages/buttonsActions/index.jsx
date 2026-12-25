import { useState } from "react";
import { Badge, Box, Button, Container, Heading, HStack, IconButton, SimpleGrid, Spinner, Stack, Text } from "@chakra-ui/react";
import { ArrowDownToLine, Heart, Plus, Save, Trash2 } from "lucide-react";

const ButtonsActions = () => {
    const [saved, setSaved] = useState(false);
    const [liked, setLiked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(2);
    const save = () => { setLoading(true); window.setTimeout(() => { setLoading(false); setSaved(true); }, 900); };
    return <Container maxW="1100px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette="blue" mb="3">04 · BUTTONS & ACTIONS</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Make the next action clear</Heading><Text mt="3" color="fg.muted">Button hierarchy, labels, loading feedback, and icon actions help people understand what will happen before they click.</Text></Box>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Action hierarchy</Heading><Text color="fg.muted" fontSize="sm" mb="5">Keep one primary action prominent. Use quieter variants for secondary work.</Text><HStack gap="3" flexWrap="wrap"><Button colorPalette="blue" onClick={() => setCount((n) => n + 1)}>Create issue <Plus size={16} /></Button><Button variant="outline" onClick={() => setCount((n) => n + 1)}>Add another</Button><Button variant="ghost" onClick={() => setCount(2)}>Cancel</Button></HStack><Text mt="5" fontSize="sm" color="fg.muted">Created items in this demo: {count}</Text></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Loading and success</Heading><Text color="fg.muted" fontSize="sm" mb="5">Disable repeat submission while work is in progress and confirm completion.</Text><HStack gap="3"><Button colorPalette="blue" onClick={save} disabled={loading}>{loading ? <><Spinner size="sm" /> Saving…</> : <><Save size={16} /> {saved ? "Saved" : "Save changes"}</>}</Button>{saved && <Badge colorPalette="green">All changes saved</Badge>}</HStack></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Icon buttons</Heading><Text color="fg.muted" fontSize="sm" mb="5">Add accessible names to icon-only actions.</Text><HStack gap="3"><IconButton aria-label="Download report" variant="outline"><ArrowDownToLine /></IconButton><IconButton aria-label={liked ? "Remove from favorites" : "Add to favorites"} colorPalette={liked ? "pink" : "gray"} variant={liked ? "subtle" : "outline"} onClick={() => setLiked((value) => !value)}><Heart fill={liked ? "currentColor" : "none"} /></IconButton><IconButton aria-label="Delete draft" colorPalette="red" variant="outline"><Trash2 /></IconButton><Text fontSize="sm" color="fg.muted">{liked ? "Added to favorites" : "Not favorited"}</Text></HStack></Box>
            <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Button states</Heading><Text color="fg.muted" fontSize="sm" mb="5">Provide visible feedback for hover, focus, loading, and disabled states.</Text><HStack gap="3" flexWrap="wrap"><Button colorPalette="teal">Ready</Button><Button variant="outline" disabled>Unavailable</Button><Button variant="subtle" colorPalette="purple">Quiet action</Button></HStack><Text mt="5" fontSize="sm" color="fg.muted">Keyboard users can focus each enabled action with Tab.</Text></Box>
        </SimpleGrid>
    </Stack></Container>;
};

export default ButtonsActions;
