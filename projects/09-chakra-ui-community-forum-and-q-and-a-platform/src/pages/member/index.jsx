import { Link as RouterLink, useParams } from "react-router-dom";
import {
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Link,
    SimpleGrid,
    Stack,
    Text,
} from "@chakra-ui/react";
import { TbArrowLeft, TbMessageCircle, TbSparkles, TbThumbUp } from "react-icons/tb";
import MemberAvatar from "../../components/MemberAvatar";
import QuestionCard from "../../components/QuestionCard";
import { members, useForum } from "../../data/forum";

export default function MemberPage() {
    const { memberId } = useParams();
    const member = members[memberId];
    const { questions, questionVotes, voteQuestion } = useForum();

    if (!member) {
        return <Container maxW="760px" py="16" px="4"><Heading size="lg">Member not found</Heading><Button asChild mt="5" variant="outline"><RouterLink to="/">Back to questions</RouterLink></Button></Container>;
    }

    const authoredQuestions = questions.filter((question) => question.authorId === member.id);
    const authoredAnswers = questions.flatMap((question) => question.answers.filter((answer) => answer.authorId === member.id).map((answer) => ({ answer, question })));
    const totalVotes = authoredQuestions.reduce((sum, question) => sum + question.votes, 0) + authoredAnswers.reduce((sum, item) => sum + item.answer.votes, 0);

    return (
        <Container maxW="980px" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button asChild variant="ghost" size="sm" color="fg.muted" mb="5"><RouterLink to="/"><TbArrowLeft /> Back to questions</RouterLink></Button>
            <Box borderWidth="1px" borderColor="border" borderRadius="2xl" p={{ base: "5", md: "8" }} bg="bg.panel">
                <HStack align="center" gap="5" flexWrap="wrap">
                    <MemberAvatar member={member} size="72px" />
                    <Stack gap="1" flex="1" minW="180px">
                        <Heading size={{ base: "xl", md: "2xl" }} letterSpacing="-0.04em">{member.name}</Heading>
                        <Text color="fg.muted">{member.role}</Text>
                        <HStack gap="1.5" color="teal.600" fontSize="sm" fontWeight="600"><TbSparkles /><Text>Community member</Text></HStack>
                    </Stack>
                    <Button asChild colorPalette="teal" variant="outline"><RouterLink to="/ask">Ask a question</RouterLink></Button>
                </HStack>
                <SimpleGrid columns={{ base: 1, sm: 3 }} gap="3" mt="7">
                    <Box p="4" bg="bg.subtle" borderRadius="lg"><Text fontSize="sm" color="fg.muted">Questions</Text><Text mt="1" fontSize="xl" fontWeight="700">{authoredQuestions.length}</Text></Box>
                    <Box p="4" bg="bg.subtle" borderRadius="lg"><Text fontSize="sm" color="fg.muted">Answers</Text><Text mt="1" fontSize="xl" fontWeight="700">{authoredAnswers.length}</Text></Box>
                    <Box p="4" bg="bg.subtle" borderRadius="lg"><Text fontSize="sm" color="fg.muted">Community votes</Text><Text mt="1" fontSize="xl" fontWeight="700">{totalVotes}</Text></Box>
                </SimpleGrid>
            </Box>

            <Box mt="8">
                <Heading size="lg">Questions by {member.name.split(" ")[0]}</Heading>
                {authoredQuestions.length ? <Stack mt="4" gap="3">{authoredQuestions.map((question) => <QuestionCard key={question.id} question={question} voted={questionVotes.includes(question.id)} onVote={voteQuestion} />)}</Stack> : <Box mt="4" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl" p="6"><Text color="fg.muted">No questions yet.</Text></Box>}
            </Box>

            <Box mt="8">
                <Heading size="lg">Answers by {member.name.split(" ")[0]}</Heading>
                {authoredAnswers.length ? <Stack mt="4" gap="3">{authoredAnswers.map(({ answer, question }) => <Box key={`${question.id}-${answer.id}`} borderWidth="1px" borderColor="border" borderRadius="xl" p="5" bg="bg.panel">
                    <HStack color="fg.muted" fontSize="sm" gap="2"><TbMessageCircle /><Text>Answered on</Text><Link asChild color="teal.700" fontWeight="600"><RouterLink to={`/questions/${question.id}`}>{question.title}</RouterLink></Link></HStack>
                    <Text mt="3" lineClamp="3">{answer.body}</Text>
                    <HStack mt="3" color="fg.muted" fontSize="xs"><TbThumbUp /><Text>{answer.votes} community votes</Text></HStack>
                </Box>)}</Stack> : <Box mt="4" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl" p="6"><Text color="fg.muted">No answers yet.</Text></Box>}
            </Box>
        </Container>
    );
}
