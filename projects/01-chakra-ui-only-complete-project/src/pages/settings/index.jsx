import { useState } from "react";
import { Box, Button, Flex, HStack, Input, Text, VStack } from "@chakra-ui/react";
import { Bell, Check, Moon, RotateCcw, Sun } from "lucide-react";
import { useTaskflow } from "../../state/taskflowContext";
import { useToast } from "../../state/toastContext";
import { useColorMode } from "../../components/ui/color-mode";

const getSaved = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; }
};

export default function Settings() {
    const { theme, setColorMode } = useColorMode();
    const { resetDemo } = useTaskflow();
    const { notify } = useToast();
    const [workspace, setWorkspace] = useState(() => getSaved("taskflow-workspace-name", "Northstar Studio"));
    const [saved, setSaved] = useState(false);
    const [notifications, setNotifications] = useState(() => getSaved("taskflow-notifications", { assigned: true, comments: true, sprint: false }));
    const saveWorkspace = (event) => { event.preventDefault(); try { localStorage.setItem("taskflow-workspace-name", JSON.stringify(workspace.trim() || "Northstar Studio")); } catch { /* The demo still works without storage. */ } window.dispatchEvent(new Event("taskflow-workspace-change")); setSaved(true); notify("Workspace settings saved."); window.setTimeout(() => setSaved(false), 1800); };
    const toggleNotification = (key) => setNotifications((current) => { const next = { ...current, [key]: !current[key] }; try { localStorage.setItem("taskflow-notifications", JSON.stringify(next)); } catch { /* The demo still works without storage. */ } return next; });
    const reset = () => { if (window.confirm("Reset all projects and issues to the original demo data?")) { resetDemo(); notify("Demo data has been reset."); window.location.assign("/"); } };
    return <VStack align="stretch" gap="6" maxW="900px"><Box><Text fontSize="sm" color="fg.muted">Workspace / Settings</Text><Text as="h1" mt="2" fontSize="3xl" fontWeight="700">Settings</Text><Text mt="2" color="fg.muted">Manage your workspace preferences. Changes stay in this browser.</Text></Box>
        <Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><HStack><Box p="2.5" borderRadius="lg" bg="blue.subtle" color="blue.700"><Bell size={18} /></Box><Box><Text fontWeight="700">Workspace profile</Text><Text fontSize="sm" color="fg.muted">Name shown in your navigation and workspace cards.</Text></Box></HStack><Box as="form" mt="5" onSubmit={saveWorkspace}><Text as="label" htmlFor="workspace-name" fontSize="sm" fontWeight="600">Workspace name</Text><Flex mt="2" gap="3"><Input id="workspace-name" value={workspace} onChange={(event) => setWorkspace(event.target.value)} /><Button type="submit" colorPalette="blue">{saved ? <><Check size={16} />Saved</> : "Save"}</Button></Flex></Box></Box>
        <Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">Appearance</Text><Text mt="1" fontSize="sm" color="fg.muted">Choose a theme for this workspace.</Text><HStack mt="4" gap="3"><Button variant={theme === "light" ? "subtle" : "outline"} colorPalette="blue" aria-pressed={theme === "light"} onClick={() => setColorMode("light")}><Sun size={16} />Light</Button><Button variant={theme === "dark" ? "subtle" : "outline"} colorPalette="blue" aria-pressed={theme === "dark"} onClick={() => setColorMode("dark")}><Moon size={16} />Dark</Button><Button variant={theme === "system" ? "subtle" : "outline"} colorPalette="blue" aria-pressed={theme === "system"} onClick={() => setColorMode("system")}>System</Button></HStack></Box>
        <Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="border" borderRadius="xl" bg="bg"><Text fontWeight="700">Notification preferences</Text><Text mt="1" fontSize="sm" color="fg.muted">Demo preferences only; this frontend does not send notifications.</Text><VStack align="stretch" mt="4" gap="0">{[["assigned", "Issue assignments", "When an issue is assigned to you"], ["comments", "Issue comments", "When someone comments on your work"], ["sprint", "Sprint reminders", "When a sprint is close to ending"]].map(([key, label, description]) => <HStack key={key} justify="space-between" py="3" borderBottomWidth="1px" borderColor="border"><Box><Text fontSize="sm" fontWeight="600">{label}</Text><Text fontSize="xs" color="fg.muted">{description}</Text></Box><Button role="switch" aria-checked={notifications[key]} aria-label={label} size="sm" colorPalette={notifications[key] ? "blue" : "gray"} variant={notifications[key] ? "solid" : "outline"} onClick={() => toggleNotification(key)}>{notifications[key] ? "On" : "Off"}</Button></HStack>)}</VStack></Box>
        <Box p={{ base: "5", md: "6" }} borderWidth="1px" borderColor="red.200" borderRadius="xl" bg="bg"><Text fontWeight="700">Demo data</Text><Text mt="1" fontSize="sm" color="fg.muted">Reset projects, issues, and team members to their original sample data.</Text><Button mt="4" variant="outline" colorPalette="red" onClick={reset}><RotateCcw size={16} />Reset demo data</Button></Box>
    </VStack>;
}
