import { useState } from "react";
import { Alert, Box, Button, Container, Field, Heading, Input, RadioGroup, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import PageIntro from "../../components/PageIntro";

const initialForm = { name: "", email: "", reason: "question" };

export default function AccessibleForms() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function updateField(field, value) {
        setForm((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
        setSubmitted(false);
    }

    function handleSubmit(event) {
        event.preventDefault();
        const nextErrors = {};
        if (!form.name.trim()) nextErrors.name = "Enter your name so we know how to address you.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address, for example alex@example.com.";
        setErrors(nextErrors);
        setSubmitted(Object.keys(nextErrors).length === 0);
    }

    return (
        <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
            <PageIntro eyebrow="PATTERN 02 · ACCESSIBLE FORMS" title="Explain what a field needs." description="Clear labels, short instructions, and specific errors help people finish a form with fewer surprises. Submit the example empty to see its validation behavior." />
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
                <Box as="form" onSubmit={handleSubmit} noValidate borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <Stack gap="5">
                        <Box><Heading size="md">Ask for a little help</Heading><Text color="fg.muted" fontSize="sm" mt="1">Fields marked required must be completed.</Text></Box>
                        <Field.Root required invalid={Boolean(errors.name)}>
                            <Field.Label>Name <Field.RequiredIndicator /></Field.Label>
                            <Input id="contact-name" autoComplete="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Alex Morgan" />
                            <Field.HelperText>Use the name you would like us to use.</Field.HelperText>
                            {errors.name && <Field.ErrorText>{errors.name}</Field.ErrorText>}
                        </Field.Root>
                        <Field.Root required invalid={Boolean(errors.email)}>
                            <Field.Label>Email address <Field.RequiredIndicator /></Field.Label>
                            <Input id="contact-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="alex@example.com" />
                            <Field.HelperText>We will only use this to reply to your question.</Field.HelperText>
                            {errors.email && <Field.ErrorText>{errors.email}</Field.ErrorText>}
                        </Field.Root>
                        <RadioGroup.Root value={form.reason} onValueChange={(details) => updateField("reason", details.value)} colorPalette="teal">
                            <RadioGroup.Label fontSize="sm" fontWeight="600">What do you need?</RadioGroup.Label>
                            <Stack direction={{ base: "column", sm: "row" }} gap="3" mt="2">
                                {[ ["question", "A question"], ["accessibility", "Accessibility help"], ["feedback", "Share feedback"] ].map(([value, label]) => (
                                    <RadioGroup.Item key={value} value={value}>
                                        <RadioGroup.ItemHiddenInput />
                                        <RadioGroup.ItemIndicator />
                                        <RadioGroup.ItemText fontSize="sm">{label}</RadioGroup.ItemText>
                                    </RadioGroup.Item>
                                ))}
                            </Stack>
                        </RadioGroup.Root>
                        <Button type="submit" colorPalette="teal" alignSelf="start">Send request</Button>
                        {submitted && (
                            <Alert.Root status="success" role="status" aria-live="polite" aria-atomic="true" colorPalette="teal" rounded="lg">
                                <Alert.Indicator />
                                <Alert.Content><Alert.Title>Request ready</Alert.Title><Alert.Description>This local demo has validated your details. Nothing was sent.</Alert.Description></Alert.Content>
                            </Alert.Root>
                        )}
                    </Stack>
                </Box>
                <Stack gap="4">
                    <Box p="5" borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.subtle">
                        <Heading size="md" mb="4">What the form communicates</Heading>
                        <Stack gap="3">
                            {[
                                ["Label", "Names the purpose of each input."],
                                ["Helper text", "Adds guidance before an error happens."],
                                ["Error text", "Says what went wrong and how to fix it."],
                                ["Status", "Confirms the result without moving focus."],
                            ].map(([title, body]) => <Box key={title} p="3" rounded="lg" bg="bg.panel" borderWidth="1px" borderColor="border"><Text fontWeight="700" fontSize="sm">{title}</Text><Text color="fg.muted" fontSize="sm" mt="1">{body}</Text></Box>)}
                        </Stack>
                    </Box>
                    <Box p="4" borderLeftWidth="3px" borderColor="teal.600" bg="teal.subtle" rounded="md"><Text color="teal.fg" fontSize="sm"><strong>Try it:</strong> submit with empty fields, then fix the values. The feedback stays next to the field that needs attention.</Text></Box>
                </Stack>
            </SimpleGrid>
        </Container>
    );
}
