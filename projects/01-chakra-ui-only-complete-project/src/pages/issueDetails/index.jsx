import { useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { Box, Button, Flex, HStack, Input, Link, Text, Textarea, VStack } from "@chakra-ui/react";
import { ArrowLeft, CalendarDays, MessageCircle, Paperclip, Send } from "lucide-react";
import { issueStatuses, priorities } from "../../data/demoData";
import { useTaskflow } from "../../state/taskflowContext";
import { useToast } from "../../state/toastContext";

export default function IssueDetails() {
    const { issueId } = useParams();
    const navigate = useNavigate();
    const { issues, projects, members, updateIssue, deleteIssue } = useTaskflow();
    const { notify } = useToast();
    const issue = issues.find((item) => item.id === issueId);
    const project = projects.find((item) => item.id === issue?.projectId);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    if (!issue) return <Box py="16" textAlign="center"><Text fontSize="2xl" fontWeight="700">Issue not found</Text><Link asChild color="blue.600"><RouterLink to="/issues">Back to issues</RouterLink></Link></Box>;
    const assignee = members.find((member) => member.id === issue.assigneeId);
    const addComment = (event) => {
        event.preventDefault();
        if (!comment.trim()) return setError("Write a comment first.");
        const entry = { id: `c-${Date.now()}`, author: "Ashish Ranjan", text: comment.trim(), at: new Date().toISOString() };
        updateIssue(issue.id, { comments: [...(issue.comments || []), entry] });
        notify("Comment added.");
        setComment(""); setError("");
    };
    return <VStack align="stretch" gap="6" maxW="1100px" mx="auto">
        <HStack><Link asChild color="fg.muted" fontSize="sm"><RouterLink to={`/projects/${issue.projectId}`}><ArrowLeft size={15} style={{ display: "inline", verticalAlign: "middle" }} /> {project?.name || "Project"}</RouterLink></Link><Text color="fg.muted">/</Text><Link asChild color="fg.muted" fontSize="sm"><RouterLink to="/issues">Issues</RouterLink></Link><Text color="fg.muted">/</Text><Text fontSize="sm">{issue.id}</Text></HStack>
        <Flex align="start" justify="space-between" gap="4"><Box><Text fontSize="sm" color="fg.muted">{issue.id} · {project?.name}</Text><Text as="h1" mt="2" fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700">{issue.title}</Text></Box><Button variant="outline" colorPalette="red" onClick={() => { if (window.confirm(`Delete ${issue.id}?`)) { deleteIssue(issue.id); navigate("/issues"); } }}>Delete issue</Button></Flex>
        <Flex gap="6" direction={{ base: "column", lg: "row" }} align="stretch"><VStack align="stretch" flex="1.5" gap="4"><Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">Description</Text><Text mt="3" lineHeight="1.7" color="fg.muted">{issue.description || "No description has been added yet."}</Text><HStack mt="5" gap="2" flexWrap="wrap">{issue.labels?.map((label) => <Text key={label} px="3" py="1" bg="blue.subtle" color="blue.700" borderRadius="full" fontSize="xs">{label}</Text>)}</HStack><HStack mt="6" color="fg.muted" fontSize="sm"><Paperclip size={16} /><Text>{issue.estimate} story points</Text></HStack></Box>
                <Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><HStack><MessageCircle size={18} /><Text fontWeight="700">Activity and comments</Text><Text color="fg.muted" fontSize="sm">{issue.comments?.length || 0}</Text></HStack><VStack align="stretch" mt="5" gap="4">{(issue.comments || []).map((entry) => <HStack key={entry.id} align="start"><Box w="9" h="9" flexShrink="0" display="grid" placeItems="center" borderRadius="full" bg="blue.subtle" color="blue.700" fontWeight="700" fontSize="xs">AR</Box><Box><HStack><Text fontSize="sm" fontWeight="600">{entry.author}</Text><Text fontSize="xs" color="fg.muted">{new Date(entry.at).toLocaleString()}</Text></HStack><Text mt="1" fontSize="sm">{entry.text}</Text></Box></HStack>)}{(issue.comments || []).length === 0 && <Text color="fg.muted" fontSize="sm">No comments yet. Start the conversation.</Text>}</VStack><Box as="form" mt="5" onSubmit={addComment}><Textarea aria-label="Write a comment" value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment..." resize="vertical" /><HStack mt="3" justify="space-between">{error ? <Text role="alert" color="red.600" fontSize="sm">{error}</Text> : <Text fontSize="xs" color="fg.muted">Comments are saved in this browser.</Text>}<Button type="submit" colorPalette="blue" size="sm"><Send size={15} />Send</Button></HStack></Box></Box>
            </VStack><VStack align="stretch" flex="1" gap="4"><Box p="5" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">Details</Text><VStack align="stretch" mt="4" gap="4">{[
                ["Status", issue.status, issueStatuses, "status"], ["Priority", issue.priority, priorities, "priority"], ["Assignee", assignee?.name || "Unassigned", ["Unassigned", ...members.map((member) => member.name)], "assignee"],
            ].map(([label, value, options, field]) => <Box key={field}><Text fontSize="xs" color="fg.muted" mb="1">{label}</Text><Box as="select" aria-label={`Change ${label.toLowerCase()}`} value={field === "assignee" ? issue.assigneeId || "" : value} onChange={(event) => updateIssue(issue.id, field === "assignee" ? { assigneeId: event.target.value || null } : { [field]: event.target.value })} w="full" h="10" px="3" borderWidth="1px" borderColor="border" borderRadius="md" bg="bg">{options.map((option) => <option key={option} value={field === "assignee" ? members.find((member) => member.name === option)?.id || "" : option}>{option}</option>)}</Box></Box>)}<Box><Text fontSize="xs" color="fg.muted" mb="1">Due date</Text><HStack><CalendarDays size={16} color="gray" /><Input type="date" value={issue.dueDate || ""} onChange={(event) => updateIssue(issue.id, { dueDate: event.target.value })} /></HStack></Box><Box><Text fontSize="xs" color="fg.muted" mb="1">Created</Text><Text fontSize="sm">{issue.createdAt ? new Date(`${issue.createdAt}T00:00:00`).toLocaleDateString() : "-"}</Text></Box></VStack></Box><Box p="5" borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">Project</Text><Link asChild mt="3" display="inline-block" color="blue.600"><RouterLink to={`/projects/${issue.projectId}`}>{project?.name || "Open project"}</RouterLink></Link></Box></VStack></Flex>
    </VStack>;
}
