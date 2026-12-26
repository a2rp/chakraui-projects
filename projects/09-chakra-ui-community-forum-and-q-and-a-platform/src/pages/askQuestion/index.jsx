import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Input,
    Stack,
    Text,
    Textarea,
} from "@chakra-ui/react";
import { TbArrowLeft, TbCircleCheck } from "react-icons/tb";
import { useForum } from "../../data/forum";

const topics = ["Theming", "Forms", "Layout", "Components", "Accessibility"];

function FieldLabel({ htmlFor, children, hint }) {
    return (
        <HStack justify="space-between" align="baseline" gap="2" mb="2">
            <Text as="label" htmlFor={htmlFor} fontWeight="600" fontSize="sm">{children}</Text>
            {hint && <Text fontSize="xs" color="fg.muted">{hint}</Text>}
        </HStack>
    );
}

export default function AskQuestionPage() {
    const navigate = useNavigate();
    const { addQuestion } = useForum();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [topic, setTopic] = useState(topics[0]);
    const [tags, setTags] = useState("");
    const [errors, setErrors] = useState({});

    const submit = (event) => {
        event.preventDefault();
        const cleanTitle = title.trim();
        const cleanBody = body.trim();
        const cleanTags = [...new Set(tags.split(",").map((tag) => tag.trim().toLowerCase().replace(/\s+/g, "-")).filter(Boolean))].slice(0, 4);
        const nextErrors = {};
        if (cleanTitle.length < 12) nextErrors.title = "Use at least 12 characters so the question is clear.";
        if (cleanBody.length < 30) nextErrors.body = "Add at least 30 characters of context.";
        if (!topic) nextErrors.topic = "Choose a topic.";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length) return;
        const question = addQuestion({ title: cleanTitle, body: cleanBody, topic, tags: cleanTags.length ? cleanTags : [topic.toLowerCase()], createdAt: Date.now() });
        navigate(`/questions/${question.id}`);
    };

    return (
        <Container maxW="760px" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button asChild variant="ghost" size="sm" color="fg.muted" mb="5"><RouterLink to="/"><TbArrowLeft /> Back to questions</RouterLink></Button>
            <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "8" }}>
                <HStack color="teal.600" gap="2" fontSize="sm" fontWeight="700"><TbCircleCheck /><Text>Ask the community</Text></HStack>
                <Heading mt="2" size={{ base: "xl", md: "2xl" }} letterSpacing="-0.04em">What are you working through?</Heading>
                <Text mt="2" color="fg.muted">Share enough detail so people can give you a useful answer.</Text>

                <Stack as="form" mt="7" gap="5" onSubmit={submit} noValidate>
                    <Box>
                        <FieldLabel htmlFor="question-title" hint={`${title.length}/120`}>Question title</FieldLabel>
                        <Input id="question-title" value={title} maxLength={120} placeholder="e.g. How do you organize semantic tokens across brands?" onChange={(event) => setTitle(event.target.value)} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "title-error" : undefined} />
                        {errors.title && <Text id="title-error" mt="1.5" color="red.600" fontSize="sm" role="alert">{errors.title}</Text>}
                    </Box>

                    <Box>
                        <FieldLabel htmlFor="question-body" hint={`${body.length}/2000`}>Details</FieldLabel>
                        <Textarea id="question-body" value={body} maxLength={2000} rows={7} placeholder="What have you tried? What would a helpful answer look like?" onChange={(event) => setBody(event.target.value)} aria-invalid={Boolean(errors.body)} aria-describedby={errors.body ? "body-error" : undefined} />
                        {errors.body && <Text id="body-error" mt="1.5" color="red.600" fontSize="sm" role="alert">{errors.body}</Text>}
                    </Box>

                    <Box>
                        <FieldLabel htmlFor="question-topic">Topic</FieldLabel>
                        <select id="question-topic" className="forum-select forum-select-wide" value={topic} onChange={(event) => setTopic(event.target.value)}>
                            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                        {errors.topic && <Text mt="1.5" color="red.600" fontSize="sm" role="alert">{errors.topic}</Text>}
                    </Box>

                    <Box>
                        <FieldLabel htmlFor="question-tags" hint="Optional, up to 4">Tags</FieldLabel>
                        <Input id="question-tags" value={tags} placeholder="accessibility, responsive" onChange={(event) => setTags(event.target.value)} />
                        <Text mt="1.5" color="fg.muted" fontSize="xs">Separate tags with commas. Spaces become hyphens.</Text>
                    </Box>

                    <HStack justify="space-between" mt="2" gap="3" flexWrap="wrap">
                        <Text color="fg.muted" fontSize="xs">This demo saves your question in this browser only.</Text>
                        <Button type="submit" colorPalette="teal">Publish question</Button>
                    </HStack>
                </Stack>
            </Box>
        </Container>
    );
}
