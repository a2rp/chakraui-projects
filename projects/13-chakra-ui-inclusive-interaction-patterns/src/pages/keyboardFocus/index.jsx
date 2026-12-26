import { useRef, useState } from "react";
import { Box, Button, Container, Heading, HStack, Menu, SimpleGrid, Text } from "@chakra-ui/react";
import { TbArrowDown, TbCheck, TbKeyboard, TbDots, TbInfoCircle } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";

export default function KeyboardFocus() {
    const [announcement, setAnnouncement] = useState("Choose an action to hear a status update.");
    const [activeTab, setActiveTab] = useState(0);
    const tabRefs = useRef([]);
    const tabs = [
        { id: "overview", label: "Overview", title: "Overview panel", body: "The active tab is clearly identified and its content is paired with the tab label." },
        { id: "details", label: "Details", title: "Details panel", body: "Arrow keys move focus and activation together so the current panel stays in sync." },
        { id: "support", label: "Support", title: "Support panel", body: "Home and End move to the first and last tab in the set." },
    ];

    function handleTabKeyDown(event, index) {
        let nextIndex;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        setActiveTab(nextIndex);
        tabRefs.current[nextIndex]?.focus();
    }

    return (
        <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
            <PageIntro eyebrow="PATTERN 01 - KEYBOARD & FOCUS" title="Let people move with confidence." description="Use Tab and Shift+Tab to move between controls. Open the menu and try its arrow keys, Home, End, and Escape behavior." />
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
                <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack gap="3" mb="2"><Box color="teal.700"><TbKeyboard size={22} aria-hidden="true" /></Box><Heading size="md">Tabs that work by keyboard</Heading></HStack>
                    <Text color="fg.muted" fontSize="sm" mb="5">Tab enters the tab list. Arrow keys move between tabs and update the panel; Home and End jump to the edges.</Text>
                    <Box role="tablist" aria-label="Keyboard pattern examples" aria-orientation="horizontal">
                        <HStack gap="1" borderBottomWidth="1px" borderColor="border" pb="2" overflowX="auto">
                            {tabs.map((tab, index) => <Button key={tab.id} ref={(element) => { tabRefs.current[index] = element; }} id={`kindline-tab-${tab.id}`} role="tab" aria-selected={activeTab === index} aria-controls={`kindline-panel-${tab.id}`} tabIndex={activeTab === index ? 0 : -1} variant={activeTab === index ? "subtle" : "ghost"} colorPalette="teal" onClick={() => setActiveTab(index)} onKeyDown={(event) => handleTabKeyDown(event, index)}>{tab.label}</Button>)}
                        </HStack>
                    </Box>
                    <Box id={`kindline-panel-${tabs[activeTab].id}`} role="tabpanel" aria-labelledby={`kindline-tab-${tabs[activeTab].id}`} tabIndex={0} p="4" mt="3" borderWidth="1px" borderColor="border" rounded="lg">
                        <Text fontWeight="700">{tabs[activeTab].title}</Text><Text fontSize="sm" color="fg.muted" mt="1">{tabs[activeTab].body}</Text>
                    </Box>
                </Box>
                <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack gap="3" mb="2"><Box color="teal.700"><TbDots size={22} aria-hidden="true" /></Box><Heading size="md">A menu with a clear result</Heading></HStack>
                    <Text color="fg.muted" fontSize="sm" mb="5">Open with Enter or Space. Move through items with arrow keys, then press Escape to close and return to the trigger.</Text>
                    <Menu.Root>
                        <Menu.Trigger asChild><Button variant="outline" colorPalette="teal"><TbDots aria-hidden="true" /> Actions</Button></Menu.Trigger>
                        <Menu.Positioner>
                            <Menu.Content>
                                <Menu.Item value="saved" onClick={() => setAnnouncement("Your reading list is saved.")}>Save reading list</Menu.Item>
                                <Menu.Item value="copied" onClick={() => setAnnouncement("The pattern link is copied.")}>Copy pattern link</Menu.Item>
                                <Menu.Item value="shared" onClick={() => setAnnouncement("Share options are ready.")}>Prepare to share</Menu.Item>
                            </Menu.Content>
                        </Menu.Positioner>
                    </Menu.Root>
                    <Box mt="5" p="4" rounded="lg" bg="teal.subtle" color="teal.fg">
                        <HStack align="start" gap="2"><TbInfoCircle size={18} aria-hidden="true" /><Box><Text fontSize="xs" fontWeight="800" textTransform="uppercase" letterSpacing="0.08em">Status announcement</Text><Text role="status" aria-live="polite" aria-atomic="true" fontSize="sm" mt="1">{announcement}</Text></Box></HStack>
                    </Box>
                </Box>
            </SimpleGrid>
            <Box mt="5" p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.subtle">
                <Heading size="md" mb="4">A useful focus order</Heading>
                <SimpleGrid columns={{ base: 1, sm: 3 }} gap="3">
                    {["Skip link", "Primary navigation", "Page controls"].map((item, index) => <HStack key={item} gap="3" p="3" bg="bg.panel" borderWidth="1px" borderColor="border" rounded="lg"><Box w="8" h="8" rounded="full" bg="teal.subtle" color="teal.fg" display="grid" placeItems="center" fontWeight="800">{index + 1}</Box><Text fontWeight="600" fontSize="sm">{item}</Text><TbArrowDown size={15} aria-hidden="true" /></HStack>)}
                </SimpleGrid>
                <HStack mt="4" gap="2" color="fg.muted"><TbCheck size={16} aria-hidden="true" /><Text fontSize="xs">Every interactive control has a visible keyboard focus style.</Text></HStack>
            </Box>
        </Container>
    );
}
