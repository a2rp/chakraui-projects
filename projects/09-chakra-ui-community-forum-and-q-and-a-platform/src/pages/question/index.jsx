import { useMemo, useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import {
    Badge,
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Link,
    Stack,
    Text,
    Textarea,
} from "@chakra-ui/react";
import { TbArrowBigUp, TbArrowLeft, TbCheck, TbMessageCircle } from "react-icons/tb";
import MemberAvatar from "../../components/MemberAvatar";
import { formatAge, members, useForum } from "../../data/forum";

function AnswerCard({ answer, questionId, voted, onVote }) {
    const author = members[answer.authorId] || members.mira;
    return (
        <Box borderWidth="1px" borderColor={answer.accepted ? "teal.300" : "border"} borderRadius="xl" p={{ base: "4", md: "5" }} bg={answer.accepted ? "teal.subtle" : "bg.panel"}>
            <HStack align="start" gap="4">
                <Stack align="center" gap="1">
                    <Button aria-label={`Upvote answer by ${author.name}`} size="sm" variant={voted ? "subtle" : "ghost"} colorPalette="teal" minW="38px" px="2" onClick={() => onVote(questionId, answer.id)}><TbArrowBigUp /></Button>
                    <Text fontSize="sm" fontWeight="700" color={voted ? "teal.600" : "fg.muted"}>{answer.votes}</Text>
                </Stack>
                <Stack flex="1" gap="4">
                    {answer.accepted && <Badge colorPalette="teal" alignSelf="start"><TbCheck /> Helpful answer</Badge>}
                    <Text whiteSpace="pre-wrap" lineHeight="1.7">{answer.body}</Text>
                    <HStack gap="2">
                        <MemberAvatar member={author} size="28px" />
                        <Link asChild fontSize="sm" fontWeight="600"><RouterLink to={`/members/${author.id}`}>{author.name}</RouterLink></Link>
                        <Text fontSize="xs" color="fg.muted">· {formatAge(answer.createdAt)}</Text>
                    </HStack>
                </Stack>
            </HStack>
        </Box>
    );
}

export default function QuestionPage() {
    const { questionId } = useParams();
    const navigate = useNavigate();
    const { questions, questionVotes, answerVotes, voteQuestion, voteAnswer, addAnswer } = useForum();
    const [body, setBody] = useState("");
    const [error, setError] = useState("");
    const question = questions.find((item) => item.id === questionId);
    const answers = useMemo(() => question ? [...question.answers].sort((a, b) => Number(b.accepted) - Number(a.accepted) || b.votes - a.votes || a.createdAt - b.createdAt) : [], [question]);

    if (!question) {
        return <Container maxW="760px" py="16" px="4"><Heading size="lg">Question not found</Heading><Text mt="2" color="fg.muted">It may have been removed from this browser.</Text><Button asChild mt="5" variant="outline"><RouterLink to="/">Back to questions</RouterLink></Button></Container>;
    }

    const author = members[question.authorId] || members.mira;
    const submitAnswer = (event) => {
        event.preventDefault();
        const trimmed = body.trim();
        if (trimmed.length < 20) {
            setError("Please add a little more detail (at least 20 characters).");
            return;
        }
        addAnswer(question.id, trimmed, Date.now());
        setBody("");
        setError("");
    };

    return (
        <Container maxW="850px" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button variant="ghost" size="sm" color="fg.muted" mb="5" onClick={() => navigate(-1)}><TbArrowLeft /> Back</Button>
            <Stack gap="6">
                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "8" }}>
                    <HStack gap="2" mb="4" flexWrap="wrap">
                        <Badge colorPalette="teal">{question.topic}</Badge>
                        {question.tags.map((tag) => <Text key={tag} color="fg.muted" fontSize="sm">#{tag}</Text>)}
                    </HStack>
                    <Heading fontSize={{ base: "2xl", md: "4xl" }} lineHeight="1.18" letterSpacing="-0.04em">{question.title}</Heading>
                    <HStack mt="5" gap="3" flexWrap="wrap">
                        <MemberAvatar member={author} size="38px" />
                        <Stack gap="0">
                            <Link asChild fontSize="sm" fontWeight="700"><RouterLink to={`/members/${author.id}`}>{author.name}</RouterLink></Link>
                            <Text fontSize="xs" color="fg.muted">Asked {formatAge(question.createdAt)}</Text>
                        </Stack>
                        <Box flex="1" />
                        <Button size="sm" variant={questionVotes.includes(question.id) ? "subtle" : "outline"} colorPalette="teal" onClick={() => voteQuestion(question.id)}><TbArrowBigUp /> {question.votes} votes</Button>
                    </HStack>
                    <Text mt="6" whiteSpace="pre-wrap" lineHeight="1.8" color="fg">{question.body}</Text>
                </Box>

                <HStack justify="space-between">
                    <Heading size="lg">{answers.length} {answers.length === 1 ? "answer" : "answers"}</Heading>
                    <HStack color="fg.muted" fontSize="sm"><TbMessageCircle /><Text>Join the discussion</Text></HStack>
                </HStack>
                {answers.length ? <Stack gap="3">{answers.map((answer) => <AnswerCard key={answer.id} answer={answer} questionId={question.id} voted={answerVotes.includes(`${question.id}:${answer.id}`)} onVote={voteAnswer} />)}</Stack> : <Box borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl" p="6"><Text fontWeight="600">No answers yet</Text><Text mt="1" fontSize="sm" color="fg.muted">Be the first to share a useful response.</Text></Box>}

                <Box as="form" onSubmit={submitAnswer} borderWidth="1px" borderColor="border" borderRadius="xl" p={{ base: "4", md: "5" }} bg="bg.panel">
                    <Heading size="md" mb="1">Your answer</Heading>
                    <Text fontSize="sm" color="fg.muted" mb="4">Share a clear, practical response with the community.</Text>
                    <Textarea value={body} onChange={(event) => { setBody(event.target.value); setError(""); }} placeholder="Write your answer..." rows={5} aria-label="Your answer" />
                    {error && <Text mt="2" color="red.600" fontSize="sm" role="alert">{error}</Text>}
                    <HStack mt="3" justify="space-between" gap="3" flexWrap="wrap">
                        <Text fontSize="xs" color="fg.muted">Answers are saved in this browser.</Text>
                        <Button type="submit" colorPalette="teal">Post answer</Button>
                    </HStack>
                </Box>
            </Stack>
        </Container>
    );
}
