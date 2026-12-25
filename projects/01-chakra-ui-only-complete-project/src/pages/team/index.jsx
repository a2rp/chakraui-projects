import { useMemo, useState } from "react";
import { Box, Button, Flex, Grid, HStack, Input, Text, VStack } from "@chakra-ui/react";
import { Mail, Plus, Search, Trash2, UserRound } from "lucide-react";
import { useTaskflow } from "../../state/taskflowContext";
import { useToast } from "../../state/toastContext";

const colors = ["blue", "purple", "green", "orange", "teal", "pink"];

export default function Team() {
    const { members, issues, addMember, updateMember, deleteMember } = useTaskflow();
    const { notify } = useToast();
    const [query, setQuery] = useState("");
    const [dialog, setDialog] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");
    const filtered = useMemo(() => members.filter((member) => `${member.name} ${member.role} ${member.email || ""}`.toLowerCase().includes(query.toLowerCase())), [members, query]);
    const open = (member = null) => { setDialog(member || false); setName(member?.name || ""); setEmail(member?.email || ""); setRole(member?.role || "Team member"); setError(""); };
    const save = (event) => {
        event.preventDefault();
        if (!name.trim() || !email.trim()) return setError("Name and email are required.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter a valid email address.");
        if (dialog) updateMember(dialog.id, { name: name.trim(), email: email.trim(), role: role.trim() || "Team member", initials: name.trim().split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase() });
        else addMember({ id: `usr-${Date.now()}`, name: name.trim(), email: email.trim(), role: role.trim() || "Team member", initials: name.trim().split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase(), color: colors[members.length % colors.length] });
        notify(dialog ? "Team member updated." : "Team member added.");
        setDialog(null);
    };
    return <VStack align="stretch" gap="6"><Flex justify="space-between" align={{ base: "start", md: "center" }} gap="4" direction={{ base: "column", md: "row" }}><Box><Text fontSize="sm" color="fg.muted">Workspace / Team</Text><Text as="h1" mt="2" fontSize="3xl" fontWeight="700">Team members</Text><Text mt="2" color="fg.muted">Manage your demo workspace and see each person’s open work.</Text></Box><Button colorPalette="blue" onClick={() => open()}><Plus size={17} />Add member</Button></Flex>
        <HStack maxW="md" borderWidth="1px" borderColor="border" borderRadius="lg" px="3" bg="bg"><Search size={17} color="gray" /><Input aria-label="Search team members" placeholder="Search people, roles, or email" value={query} onChange={(event) => setQuery(event.target.value)} border="0" _focusVisible={{ boxShadow: "none" }} /></HStack>
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }} gap="4">{filtered.map((member) => { const assigned = issues.filter((issue) => issue.assigneeId === member.id && issue.status !== "Done"); return <Box key={member.id} p="5" bg="bg" borderWidth="1px" borderColor="border" borderRadius="xl"><HStack justify="space-between" align="start"><HStack align="start"><Box w="12" h="12" display="grid" placeItems="center" borderRadius="full" bg={`${member.color}.subtle`} color={`${member.color}.700`} fontWeight="700">{member.initials}</Box><Box><Text fontWeight="700">{member.name}</Text><Text fontSize="sm" color="fg.muted">{member.role}</Text></Box></HStack><Button size="sm" variant="ghost" onClick={() => open(member)}>Edit</Button></HStack><HStack mt="5" color="fg.muted" fontSize="sm"><Mail size={15} /><Text>{member.email || "No email added"}</Text></HStack><HStack mt="5" justify="space-between" p="3" bg="bg.muted" borderRadius="lg"><Text fontSize="sm">Open issues</Text><Text fontWeight="700">{assigned.length}</Text></HStack><HStack mt="4" justify="space-between"><Text fontSize="xs" color="fg.muted">{assigned.slice(0, 2).map((issue) => issue.id).join(" · ") || "No active assignments"}</Text>{members.length > 1 && <Button aria-label={`Remove ${member.name}`} size="sm" variant="ghost" colorPalette="red" onClick={() => { if (window.confirm(`Remove ${member.name} from this workspace? Their issues will become unassigned.`)) deleteMember(member.id); }}><Trash2 size={15} /></Button>}</HStack></Box>; })}</Grid>
        {filtered.length === 0 && <Box p="10" textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl"><UserRound size={24} style={{ margin: "0 auto 12px" }} /><Text fontWeight="600">No team members found</Text></Box>}
        {dialog !== null && <Box position="fixed" inset="0" zIndex="20" display="grid" placeItems="center" p="4"><Box position="absolute" inset="0" bg="blackAlpha.600" onClick={() => setDialog(null)} /><Box as="form" onSubmit={save} role="dialog" aria-modal="true" aria-labelledby="member-form-title" position="relative" w="full" maxW="lg" p="6" bg="bg" borderRadius="xl" shadow="2xl"><Text id="member-form-title" fontSize="xl" fontWeight="700">{dialog ? "Edit team member" : "Add team member"}</Text><VStack align="stretch" mt="5" gap="4"><Box><Text as="label" htmlFor="member-name" fontSize="sm" fontWeight="600">Name</Text><Input id="member-name" autoFocus mt="1" value={name} onChange={(event) => setName(event.target.value)} /></Box><Box><Text as="label" htmlFor="member-email" fontSize="sm" fontWeight="600">Email</Text><Input id="member-email" type="email" mt="1" value={email} onChange={(event) => setEmail(event.target.value)} /></Box><Box><Text as="label" htmlFor="member-role" fontSize="sm" fontWeight="600">Role</Text><Input id="member-role" mt="1" value={role} onChange={(event) => setRole(event.target.value)} /></Box>{error && <Text role="alert" color="red.600" fontSize="sm">{error}</Text>}<HStack justify="end"><Button type="button" variant="outline" onClick={() => setDialog(null)}>Cancel</Button><Button type="submit" colorPalette="blue">Save member</Button></HStack></VStack></Box></Box>}
    </VStack>;
}
