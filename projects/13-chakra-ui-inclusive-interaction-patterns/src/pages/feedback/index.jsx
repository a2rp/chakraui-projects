import { useState } from "react";
import { Alert, Box, Button, Container, Dialog, Heading, HStack, IconButton, Portal, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { TbCheck, TbInfoCircle, TbX } from "react-icons/tb";
import PageIntro from "../../components/PageIntro";

export default function Feedback() {
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState("No action has been confirmed yet.");

    function confirmAction() {
        setOpen(false);
        setStatus("Your changes are saved in this local demo.");
    }

    return (
        <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
            <PageIntro eyebrow="PATTERN 03 · DIALOGS & FEEDBACK" title="Keep focus. Make the result clear." description="A dialog should explain its purpose, hold focus while open, close with Escape, and return focus to its trigger. Status messages should say what happened." />
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
                <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <Heading size="md" mb="2">Focus-managed confirmation</Heading>
                    <Text color="fg.muted" fontSize="sm" mb="5">Open the dialog, move through its controls, then close with Escape or a button. Focus returns to the opener.</Text>
                    <Dialog.Root open={open} onOpenChange={(details) => setOpen(details.open)}>
                        <Dialog.Trigger asChild><Button colorPalette="teal">Review changes</Button></Dialog.Trigger>
                        <Portal>
                            <Dialog.Backdrop />
                            <Dialog.Positioner>
                                <Dialog.Content>
                                    <Dialog.Header><Dialog.Title>Save these changes?</Dialog.Title></Dialog.Header>
                                    <Dialog.Body>
                                        <Dialog.Description color="fg.muted">Your updated preferences will be saved in this browser demo. You can close this window without confirming.</Dialog.Description>
                                    </Dialog.Body>
                                    <Dialog.Footer>
                                        <Button variant="outline" onClick={() => setOpen(false)}>Keep editing</Button>
                                        <Button colorPalette="teal" onClick={confirmAction}>Save changes</Button>
                                    </Dialog.Footer>
                                    <Dialog.CloseTrigger asChild><IconButton aria-label="Close confirmation" variant="ghost" size="sm" position="absolute" top="3" right="3"><TbX aria-hidden="true" /></IconButton></Dialog.CloseTrigger>
                                </Dialog.Content>
                            </Dialog.Positioner>
                        </Portal>
                    </Dialog.Root>
                    <Box mt="5" p="4" bg="teal.subtle" color="teal.fg" rounded="lg">
                        <HStack align="start" gap="2"><TbInfoCircle size={18} aria-hidden="true" /><Box><Text fontSize="xs" fontWeight="800" textTransform="uppercase" letterSpacing="0.08em">Polite status</Text><Text role="status" aria-live="polite" aria-atomic="true" fontSize="sm" mt="1">{status}</Text></Box></HStack>
                    </Box>
                </Box>
                <Stack gap="4">
                    <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                        <Heading size="md" mb="4">Choose the right urgency</Heading>
                        <Stack gap="3">
                            <Alert.Root status="info" colorPalette="blue" rounded="lg">
                                <Alert.Indicator /><Alert.Content><Alert.Title>Information</Alert.Title><Alert.Description>Use this for helpful context that does not interrupt the task.</Alert.Description></Alert.Content>
                            </Alert.Root>
                            <Alert.Root status="warning" colorPalette="orange" role="alert" aria-live="assertive" rounded="lg">
                                <Alert.Indicator /><Alert.Content><Alert.Title>Needs attention</Alert.Title><Alert.Description>Explain the issue and give a clear next step.</Alert.Description></Alert.Content>
                            </Alert.Root>
                        </Stack>
                    </Box>
                    <Box p="5" borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.subtle">
                        <HStack gap="3" mb="3"><TbCheck size={20} aria-hidden="true" /><Heading size="md">Dialog behavior checklist</Heading></HStack>
                        <Stack gap="2" fontSize="sm" color="fg.muted">
                            <Text>• A clear title names the decision.</Text>
                            <Text>• Escape and a visible close action dismiss it.</Text>
                            <Text>• Focus stays inside until the dialog closes.</Text>
                            <Text>• The result is announced without moving focus.</Text>
                        </Stack>
                    </Box>
                </Stack>
            </SimpleGrid>
        </Container>
    );
}
