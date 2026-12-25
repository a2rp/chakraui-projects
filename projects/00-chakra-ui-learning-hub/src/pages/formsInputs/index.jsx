import { useState } from "react";
import { Badge, Box, Button, Checkbox, Container, Field, Heading, HStack, Input, SimpleGrid, Stack, Switch, Text, Textarea } from "@chakra-ui/react";
import { Check, Send } from "lucide-react";

const FormsInputs = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [updates, setUpdates] = useState(true);
    const [topics, setTopics] = useState(["components"]);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const toggleTopic = (topic) => setTopics((current) => current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic]);
    const submit = (event) => { event.preventDefault(); setSubmitted(true); };
    return <Container maxW="1100px" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }}><Stack gap="10">
        <Box maxW="760px"><Badge colorPalette="blue" mb="3">03 · FORMS & INPUTS</Badge><Heading size={{ base: "2xl", md: "4xl" }}>Collect information with confidence</Heading><Text mt="3" color="fg.muted">Pair form controls with labels, helpful guidance, and validation that tells people how to recover.</Text></Box>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
            <Box as="form" onSubmit={submit} p={{ base: 4, md: 6 }} borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="lg" mb="2">Join the component notes</Heading><Text color="fg.muted" fontSize="sm" mb="6">A small example of required fields and useful validation feedback.</Text><Stack gap="5">
                <Field.Root required invalid={submitted && !emailValid}><Field.Label>Email address <Field.RequiredIndicator /></Field.Label><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" aria-describedby="email-help" /><Field.HelperText id="email-help">We’ll only use this for the monthly component digest.</Field.HelperText>{submitted && !emailValid && <Field.ErrorText>Enter a valid email address to continue.</Field.ErrorText>}</Field.Root>
                <Field.Root><Field.Label>What are you building?</Field.Label><Box as="select" defaultValue="dashboard" aria-label="Project type" w="full" h="10" px="3" rounded="md" borderWidth="1px" borderColor="border" bg="bg.panel"><option value="dashboard">Admin dashboard</option><option value="marketing">Marketing site</option><option value="product">Product interface</option></Box></Field.Root>
                <Field.Root><Field.Label>What would you like to learn?</Field.Label><Textarea placeholder="Share a component or pattern…" rows={3} /></Field.Root>
                <HStack align="start" gap="3"><Switch.Root checked={updates} onCheckedChange={(event) => setUpdates(event.checked)}><Switch.HiddenInput /><Switch.Control><Switch.Thumb /></Switch.Control></Switch.Root><Box><Text fontWeight="medium">Send me release notes</Text><Text fontSize="sm" color="fg.muted">You can change this preference any time.</Text></Box></HStack>
                <Button type="submit" colorPalette="blue" alignSelf="start"><Send size={16} /> Submit example</Button>
                {submitted && emailValid && <HStack role="status" color="green.600"><Check size={18} /><Text fontSize="sm">Thanks - the demo form is valid. Nothing was sent to a server.</Text></HStack>}
            </Stack></Box>
            <Stack gap="5">
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Checkbox group</Heading><Text color="fg.muted" fontSize="sm" mb="4">Choose the topics to include in your learning path.</Text><Stack gap="3">{[["components", "Component APIs"], ["patterns", "Interface patterns"], ["accessibility", "Accessibility"], ["theming", "Theming"]].map(([value, label]) => <Checkbox.Root key={value} checked={topics.includes(value)} onCheckedChange={() => toggleTopic(value)}><Checkbox.HiddenInput /><Checkbox.Control /><Checkbox.Label>{label}</Checkbox.Label></Checkbox.Root>)}</Stack><Text mt="4" fontSize="sm" color="fg.muted">Selected: {topics.length ? topics.join(", ") : "none"}</Text></Box>
                <Box p="6" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><Heading size="md" mb="2">Input states</Heading><Stack gap="4" mt="4"><Field.Root><Field.Label>Default</Field.Label><Input placeholder="Enter a value" /></Field.Root><Field.Root disabled><Field.Label>Disabled</Field.Label><Input placeholder="Not available" /></Field.Root><Field.Root invalid><Field.Label>Invalid</Field.Label><Input defaultValue="Needs attention" /><Field.ErrorText>Check this value before continuing.</Field.ErrorText></Field.Root></Stack></Box>
            </Stack>
        </SimpleGrid>
    </Stack></Container>;
};

export default FormsInputs;
