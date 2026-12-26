import { Box, Button, HStack, Link, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowBigUp, TbMessageCircle } from "react-icons/tb";
import { formatAge, members } from "../data/forum";
import MemberAvatar from "./MemberAvatar";

export default function QuestionCard({ question, voted, onVote }) {
    const author = members[question.authorId] || members.mira;
    return (
        <Box borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg.panel" p={{ base: "4", md: "5" }} transition="border-color 150ms, box-shadow 150ms" _hover={{ borderColor: "teal.300", shadow: "sm" }}>
            <HStack align="start" gap="4">
                <Stack align="center" gap="1" flexShrink="0">
                    <Button
                        aria-label={`${voted ? "Remove upvote from" : "Upvote"} ${question.title}`}
                        title={voted ? "Remove upvote" : "Upvote question"}
                        size="sm"
                        variant={voted ? "subtle" : "ghost"}
                        colorPalette="teal"
                        minW="38px"
                        px="2"
                        onClick={() => onVote(question.id)}
                    >
                        <TbArrowBigUp />
                    </Button>
                    <Text fontSize="sm" fontWeight="700" color={voted ? "teal.600" : "fg.muted"}>{question.votes}</Text>
                </Stack>
                <Stack gap="3" minW="0" flex="1">
                    <Stack gap="2">
                        <Link asChild color="fg" fontWeight="700" fontSize={{ base: "md", md: "lg" }} lineHeight="1.35" _hover={{ color: "teal.600", textDecoration: "none" }}>
                            <RouterLink to={`/questions/${question.id}`}>{question.title}</RouterLink>
                        </Link>
                        <Text color="fg.muted" fontSize="sm" lineClamp="2">{question.body}</Text>
                    </Stack>
                    <HStack gap="2" wrap="wrap">
                        <Text as="span" px="2.5" py="1" borderRadius="full" bg="teal.subtle" color="teal.fg" fontSize="xs" fontWeight="600">{question.topic}</Text>
                        {question.tags.map((tag) => <Text key={tag} as="span" color="fg.muted" fontSize="xs">#{tag}</Text>)}
                    </HStack>
                    <HStack justify="space-between" gap="3" flexWrap="wrap">
                        <HStack gap="2">
                            <MemberAvatar member={author} size="26px" />
                            <Link asChild fontSize="xs" fontWeight="600" color="fg.muted" _hover={{ color: "teal.600" }}>
                                <RouterLink to={`/members/${author.id}`}>{author.name}</RouterLink>
                            </Link>
                            <Text fontSize="xs" color="fg.muted">· {formatAge(question.createdAt)}</Text>
                        </HStack>
                        <HStack gap="1.5" color="fg.muted" fontSize="xs">
                            <TbMessageCircle aria-hidden="true" />
                            <Text>{question.answers.length} {question.answers.length === 1 ? "answer" : "answers"}</Text>
                        </HStack>
                    </HStack>
                </Stack>
            </HStack>
        </Box>
    );
}
