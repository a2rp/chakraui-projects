import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Input,
    Stack,
    Text,
} from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { TbArrowUpRight, TbSearch, TbSparkles, TbX } from "react-icons/tb";
import QuestionCard from "../../components/QuestionCard";
import { useForum } from "../../data/forum";

const topics = ["All topics", "Theming", "Forms", "Layout", "Components", "Accessibility"];

export default function HomePage() {
    const { questions, questionVotes, voteQuestion } = useForum();
    const location = useLocation();
    const [search, setSearch] = useState("");
    const [topic, setTopic] = useState("All topics");
    const [sort, setSort] = useState("recent");

    const filteredQuestions = useMemo(() => {
        const term = search.trim().toLowerCase();
        return questions
            .filter((question) => topic === "All topics" || question.topic === topic)
            .filter((question) => !term || `${question.title} ${question.body} ${question.topic} ${question.tags.join(" ")}`.toLowerCase().includes(term))
            .sort((a, b) => sort === "top" ? b.votes - a.votes : sort === "unanswered" ? a.answers.length - b.answers.length || b.createdAt - a.createdAt : b.createdAt - a.createdAt);
    }, [questions, search, topic, sort]);

    const unansweredCount = questions.filter((question) => question.answers.length === 0).length;
    const activeMembers = new Set(questions.map((question) => question.authorId)).size;

    useEffect(() => {
        const targetId = location.hash.slice(1);
        if (!targetId) return;
        const frame = window.requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return () => window.cancelAnimationFrame(frame);
    }, [location.hash]);

    return (
        <Container maxW="1180px" px={{ base: "4", lg: "6" }} py={{ base: "8", md: "12" }}>
            <Box borderRadius="2xl" bg="teal.subtle" borderWidth="1px" borderColor="teal.200" px={{ base: "5", md: "9" }} py={{ base: "7", md: "9" }} mb="8">
                <HStack gap="2" color="teal.fg" fontSize="sm" fontWeight="700"><TbSparkles /><Text>Northstar Commons</Text></HStack>
                <Heading mt="3" maxW="720px" fontSize={{ base: "3xl", md: "5xl" }} lineHeight="1.08" letterSpacing="-0.045em">Good questions make better interfaces.</Heading>
                <Text mt="3" maxW="630px" color="fg.muted" fontSize={{ base: "md", md: "lg" }}>A friendly place for builders to share what they are working through, learn from each other, and make the web a little better.</Text>
                <HStack mt="5" gap="3" flexWrap="wrap">
                    <Button asChild colorPalette="teal"><RouterLink to="/ask">Ask the community <TbArrowUpRight /></RouterLink></Button>
                    <Text color="fg.muted" fontSize="sm">No account needed for this local demo</Text>
                </HStack>
            </Box>

            <Box display="grid" gridTemplateColumns={{ base: "1fr", lg: "minmax(0, 1fr) 290px" }} gap="8" alignItems="start">
                <Stack id="questions" scrollMarginTop="88px" gap="5">
                    <HStack justify="space-between" align={{ base: "stretch", sm: "center" }} flexDirection={{ base: "column", sm: "row" }} gap="3">
                        <Box>
                            <Heading size="lg" letterSpacing="-0.03em">Community questions</Heading>
                            <Text mt="1" color="fg.muted" fontSize="sm">Browse practical conversations from the community.</Text>
                        </Box>
                        <Box
                            as="label"
                            display="flex"
                            alignItems="center"
                            gap="2"
                            borderWidth="1px"
                            borderColor="border"
                            borderRadius="md"
                            px="2"
                            h="8"
                            w={{ base: "100%", sm: "172px" }}
                            flexShrink="0"
                            bg="bg.panel"
                            _focusWithin={{ borderColor: "teal.500", boxShadow: "0 0 0 1px var(--chakra-colors-teal-500)" }}
                        >
                            <TbSearch aria-hidden="true" color="var(--chakra-colors-fg-muted)" />
                            <Input
                                variant="plain"
                                type="search"
                                placeholder="Search questions"
                                aria-label="Search questions"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                bg="transparent"
                                color="fg"
                                fontSize="sm"
                                minW="0"
                                _placeholder={{ color: "fg.muted", opacity: 1 }}
                                _focusVisible={{ outline: "none", boxShadow: "none" }}
                            />
                            {search && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="xs"
                                    minW="5"
                                    h="5"
                                    p="0"
                                    aria-label="Clear search"
                                    onClick={() => setSearch("")}
                                >
                                    <TbX aria-hidden="true" />
                                </Button>
                            )}
                        </Box>
                    </HStack>

                    <HStack gap="2" overflowX="auto" pb="1" aria-label="Filter questions by topic">
                        {topics.map((item) => (
                            <Button key={item} size="sm" flexShrink="0" variant={topic === item ? "solid" : "outline"} colorPalette={topic === item ? "teal" : "gray"} onClick={() => setTopic(item)}>{item}</Button>
                        ))}
                    </HStack>

                    <HStack justify="space-between" gap="3">
                        <Text fontSize="sm" color="fg.muted">{filteredQuestions.length} {filteredQuestions.length === 1 ? "question" : "questions"}</Text>
                        <Box as="label" display="flex" alignItems="center" gap="2" fontSize="sm" color="fg.muted">
                            Sort
                            <select className="forum-select" aria-label="Sort questions" value={sort} onChange={(event) => setSort(event.target.value)}>
                                <option value="recent">Newest</option>
                                <option value="top">Top voted</option>
                                <option value="unanswered">Unanswered</option>
                            </select>
                        </Box>
                    </HStack>

                    {filteredQuestions.length ? (
                        <Stack gap="3">
                            {filteredQuestions.map((question) => <QuestionCard key={question.id} question={question} voted={questionVotes.includes(question.id)} onVote={voteQuestion} />)}
                        </Stack>
                    ) : (
                        <Box textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl" p="10">
                            <Heading size="md">No questions found</Heading>
                            <Text mt="2" color="fg.muted">Try another topic or search, or start the conversation.</Text>
                            <Button asChild mt="4" colorPalette="teal" variant="outline"><RouterLink to="/ask">Ask a question</RouterLink></Button>
                        </Box>
                    )}
                </Stack>

                <Stack gap="4">
                    <Box borderWidth="1px" borderColor="border" borderRadius="xl" p="5" bg="bg.panel">
                        <Heading size="sm">Community at a glance</Heading>
                        <HStack mt="4" justify="space-between">
                            <Text color="fg.muted" fontSize="sm">Questions</Text><Text fontWeight="700">{questions.length}</Text>
                        </HStack>
                        <HStack mt="2" justify="space-between">
                            <Text color="fg.muted" fontSize="sm">Waiting for answers</Text><Text fontWeight="700">{unansweredCount}</Text>
                        </HStack>
                        <HStack mt="2" justify="space-between">
                            <Text color="fg.muted" fontSize="sm">Contributors</Text><Text fontWeight="700">{activeMembers}</Text>
                        </HStack>
                    </Box>
                    <Box id="topics" scrollMarginTop="88px" borderWidth="1px" borderColor="border" borderRadius="xl" p="5" bg="bg.panel">
                        <Heading size="sm">Explore topics</Heading>
                        <Stack mt="3" gap="1">
                            {topics.slice(1).map((item) => (
                                <Button key={item} variant="ghost" size="sm" justifyContent="space-between" px="2" onClick={() => { setTopic(item); document.getElementById("questions")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                                    <Text>{item}</Text>
                                    <Text color="fg.muted" fontSize="xs">{questions.filter((question) => question.topic === item).length}</Text>
                                </Button>
                            ))}
                        </Stack>
                    </Box>
                    <Box borderRadius="xl" bg="blue.subtle" borderWidth="1px" borderColor="blue.200" p="5">
                        <Heading size="sm">Have something to share?</Heading>
                        <Text mt="2" color="fg.muted" fontSize="sm">Your experience might be the missing piece for someone else.</Text>
                        <Button asChild mt="4" size="sm" variant="outline" colorPalette="blue"><RouterLink to="/ask">Write a question</RouterLink></Button>
                    </Box>
                </Stack>
            </Box>
        </Container>
    );
}
