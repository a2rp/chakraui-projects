import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Box, Flex, HStack, IconButton, Image, Input, Link, Text, VStack } from "@chakra-ui/react";
import { Activity, BarChart3, Bell, CheckSquare, CircleHelp, FolderKanban, LayoutDashboard, Menu, Moon, Search, Settings, Sun, Users, X } from "lucide-react";
import { config } from "./config";
import { useColorMode } from "./components/ui/color-mode";
import AppRoutes from "./AppRoutes";
import { useTaskflow } from "./state/taskflowContext";

const iconMap = { overview: LayoutDashboard, projects: FolderKanban, board: CheckSquare, issues: Activity, reports: BarChart3, team: Users, settings: Settings };

function Sidebar({ onNavigate, mobile = false, workspaceName }) {
    const location = useLocation();
    const activePath = config.navigation
        .filter(({ path }) => path === "/" ? location.pathname === "/" : location.pathname === path || location.pathname.startsWith(`${path}/`))
        .sort((left, right) => right.path.length - left.path.length)[0]?.path;
    return <VStack as="nav" aria-label="Main navigation" align="stretch" gap="1" w="full">
        <Text px="3" pt="5" pb="2" fontSize="xs" fontWeight="700" color="fg.muted" letterSpacing=".12em">WORKSPACE</Text>
        {config.navigation.map(({ path, label, icon }) => {
            const Icon = iconMap[icon] || LayoutDashboard;
            const active = path === activePath;
            return <Link key={path} asChild _hover={{ textDecoration: "none" }}>
                <NavLink to={path} onClick={onNavigate} aria-current={active ? "page" : undefined}>
                    <HStack px="3" py="2.5" mx="2" borderRadius="lg" gap="3" color={active ? "blue.600" : "fg"} bg={active ? "blue.subtle" : "transparent"} fontWeight={active ? "600" : "500"} _hover={{ bg: active ? "blue.subtle" : "bg.muted" }}>
                        <Icon size={18} aria-hidden="true" /><Text fontSize="sm" whiteSpace="nowrap">{label}</Text>
                    </HStack>
                </NavLink>
            </Link>;
        })}
        {mobile && <Text px="5" pt="4" fontSize="xs" color="fg.muted">{workspaceName} · Demo workspace</Text>}
    </VStack>;
}

function Header({ onOpenMenu, onOpenPanel, menuButtonRef }) {
    const { colorMode, toggleColorMode } = useColorMode();
    return <Flex as="header" h="16" px={{ base: "4", md: "6" }} align="center" justify="space-between" borderBottomWidth="1px" borderColor="border" bg="bg" position="sticky" top="0" zIndex="5">
        <HStack gap="3">
            <IconButton ref={menuButtonRef} aria-label="Open navigation" aria-haspopup="dialog" display={{ base: "inline-flex", lg: "none" }} variant="ghost" onClick={onOpenMenu}><Menu size={20} /></IconButton>
            <HStack gap="2" display={{ base: "none", sm: "flex" }}><Text fontWeight="700">Taskflow</Text><Text fontSize="sm" color="fg.muted">Sprint workspace</Text></HStack>
        </HStack>
        <HStack gap="1">
            <IconButton aria-label="Search workspace" title="Search workspace" variant="ghost" onClick={(event) => onOpenPanel("search", event.currentTarget)}><Search size={18} /></IconButton>
            <IconButton aria-label="Help" title="Help" variant="ghost" onClick={(event) => onOpenPanel("help", event.currentTarget)}><CircleHelp size={18} /></IconButton>
            <IconButton aria-label="Notifications" title="Notifications" variant="ghost" onClick={(event) => onOpenPanel("notifications", event.currentTarget)}><Bell size={18} /></IconButton>
            <IconButton aria-label={colorMode === "dark" ? "Switch to light theme" : "Switch to dark theme"} variant="ghost" onClick={toggleColorMode}>{colorMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}</IconButton>
            <Box ml="2" w="9" h="9" display="grid" placeItems="center" borderRadius="full" bg="blue.600" color="white" fontSize="sm" fontWeight="700" aria-label="Ashish Ranjan">AR</Box>
        </HStack>
    </Flex>;
}

function Footer() {
    return <Flex as="footer" px={{ base: "5", md: "8" }} py="4" gap="2" align={{ base: "start", md: "center" }} justify="space-between" direction={{ base: "column", md: "row" }} borderTopWidth="1px" borderColor="border" color="fg.muted" fontSize="sm">
        <Text>© {new Date().getFullYear()} Taskflow. All rights reserved.</Text>
        <Text>Built by <Link href={config.developer.links.portfolio} target="_blank" rel="noreferrer" color="blue.600" fontWeight="600">Ashish Ranjan</Link></Text>
    </Flex>;
}

export default function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [panel, setPanel] = useState(null);
    const [search, setSearch] = useState("");
    const [workspaceName, setWorkspaceName] = useState(() => {
        try { return JSON.parse(localStorage.getItem("taskflow-workspace-name")) || "Northstar Studio"; } catch { return "Northstar Studio"; }
    });
    const closeButtonRef = useRef(null);
    const menuButtonRef = useRef(null);
    const searchInputRef = useRef(null);
    const panelTriggerRef = useRef(null);
    const { issues } = useTaskflow();
    useEffect(() => {
        const updateWorkspace = () => {
            try { setWorkspaceName(JSON.parse(localStorage.getItem("taskflow-workspace-name")) || "Northstar Studio"); } catch { setWorkspaceName("Northstar Studio"); }
        };
        window.addEventListener("taskflow-workspace-change", updateWorkspace);
        return () => window.removeEventListener("taskflow-workspace-change", updateWorkspace);
    }, []);
    const closeMenu = () => setMobileOpen(false);
    const closePanel = () => setPanel(null);
    const openPanel = (name, trigger) => { panelTriggerRef.current = trigger; setPanel(name); setSearch(""); };
    const results = useMemo(() => [
        ...config.navigation.map(({ path, label }) => ({ type: "Page", label, path })),
        ...issues.map((issue) => ({ type: issue.id, label: issue.title, path: `/issues/${issue.id}` })),
    ].filter((item) => !search.trim() || `${item.label} ${item.type}`.toLowerCase().includes(search.toLowerCase())).slice(0, 8), [issues, search]);
    useEffect(() => {
        const trigger = menuButtonRef.current;
        if (!mobileOpen) return undefined;
        closeButtonRef.current?.focus();
        const onKeyDown = (event) => {
            if (event.key === "Escape") closeMenu();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            trigger?.focus();
        };
    }, [mobileOpen]);
    useEffect(() => {
        if (!panel) return undefined;
        if (panel === "search") searchInputRef.current?.focus();
        const onKeyDown = (event) => { if (event.key === "Escape") closePanel(); };
        window.addEventListener("keydown", onKeyDown);
        return () => { window.removeEventListener("keydown", onKeyDown); panelTriggerRef.current?.focus(); };
    }, [panel]);
    useEffect(() => {
        const onDialogKeyDown = (event) => {
            const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
            if (!dialog) return;
            if (event.key === "Escape") {
                event.preventDefault();
                const close = dialog.querySelector('[aria-label^="Close"], [data-dialog-close]') || [...dialog.querySelectorAll("button")].find((button) => button.textContent.trim() === "Cancel");
                close?.click();
                return;
            }
            if (event.key !== "Tab") return;
            const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((element) => element.getClientRects().length > 0);
            if (!focusable.length) {
                event.preventDefault();
                dialog.setAttribute("tabindex", "-1");
                dialog.focus();
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
                event.preventDefault(); last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
                event.preventDefault(); first.focus();
            }
        };
        document.addEventListener("keydown", onDialogKeyDown, true);
        return () => document.removeEventListener("keydown", onDialogKeyDown, true);
    }, []);
    return <Flex minH="100dvh" bg="bg.subtle" color="fg">
        <Box as="aside" display={{ base: "none", lg: "block" }} w="250px" flexShrink="0" borderRightWidth="1px" borderColor="border" bg="bg" position="sticky" top="0" h="100dvh">
            <HStack h="16" px="5" borderBottomWidth="1px" borderColor="border" gap="3"><Image src={config.assets.logo} alt="Ashish Ranjan logo" objectFit="contain" w="9" h="9" /><Box minW="0"><Text fontWeight="700" lineHeight="1.2">Taskflow</Text><Text fontSize="xs" color="fg.muted" truncate>{workspaceName}</Text></Box></HStack>
            <Sidebar workspaceName={workspaceName} />
            <Box position="absolute" bottom="4" left="4" right="4" p="3" borderRadius="lg" bg="bg.muted"><Text fontSize="xs" color="fg.muted" truncate>{workspaceName} · Demo workspace</Text></Box>
        </Box>
        <Flex direction="column" minW="0" flex="1">
            <Header menuButtonRef={menuButtonRef} onOpenMenu={() => setMobileOpen(true)} onOpenPanel={openPanel} />
            <Box as="main" flex="1" minW="0" px={{ base: "4", md: "8" }} py={{ base: "5", md: "8" }}><AppRoutes /></Box>
            <Footer />
        </Flex>
        {mobileOpen && <><Box position="fixed" inset="0" bg="blackAlpha.600" zIndex="10" onClick={closeMenu} aria-hidden="true" /><Box as="section" role="dialog" aria-modal="true" aria-label="Mobile navigation" position="fixed" insetBlock="0" left="0" w="min(86vw, 320px)" bg="bg" zIndex="11" shadow="2xl">
            <HStack h="16" px="4" justify="space-between" borderBottomWidth="1px" borderColor="border"><HStack gap="3"><Image src={config.assets.logo} alt="Ashish Ranjan logo" objectFit="contain" w="9" h="9" /><Text fontWeight="700">Taskflow</Text></HStack><IconButton ref={closeButtonRef} aria-label="Close navigation" variant="ghost" onClick={closeMenu}><X size={20} /></IconButton></HStack>
            <Sidebar mobile workspaceName={workspaceName} onNavigate={closeMenu} />
        </Box></>}
        {panel && <Box position="fixed" inset="0" zIndex="30" display="grid" placeItems="start center" pt={{ base: "12vh", md: "18vh" }} px="4"><Box position="absolute" inset="0" bg="blackAlpha.600" onClick={closePanel} /><Box role="dialog" aria-modal="true" aria-label={panel === "search" ? "Search workspace" : panel === "help" ? "Taskflow help" : "Notifications"} position="relative" w="full" maxW={panel === "search" ? "2xl" : "lg"} maxH="70vh" overflowY="auto" bg="bg" borderWidth="1px" borderColor="border" borderRadius="xl" shadow="2xl">
            <HStack justify="space-between" px="5" py="4" borderBottomWidth="1px" borderColor="border"><Text fontWeight="700">{panel === "search" ? "Search workspace" : panel === "help" ? "Quick help" : "Notifications"}</Text><IconButton aria-label="Close panel" size="sm" variant="ghost" onClick={closePanel}><X size={18} /></IconButton></HStack>
            {panel === "search" && <Box p="4"><HStack px="3" borderWidth="1px" borderColor="border" borderRadius="lg"><Search size={17} /><Input ref={searchInputRef} type="search" aria-label="Search pages and issues" placeholder="Search pages and issues..." value={search} onChange={(event) => setSearch(event.target.value)} border="0" _focusVisible={{ boxShadow: "none" }} /></HStack><VStack mt="3" align="stretch" gap="1">{results.map((item) => <Link key={item.path} asChild _hover={{ textDecoration: "none" }}><NavLink to={item.path} onClick={closePanel}><HStack px="3" py="3" borderRadius="lg" _hover={{ bg: "bg.muted" }} justify="space-between"><Text fontSize="sm" fontWeight="600">{item.label}</Text><Text fontSize="xs" color="fg.muted">{item.type}</Text></HStack></NavLink></Link>)}{results.length === 0 && <Text p="4" color="fg.muted" fontSize="sm">No pages or issues found.</Text>}</VStack></Box>}
            {panel === "help" && <VStack align="stretch" p="5" gap="4"><Text color="fg.muted" fontSize="sm">Taskflow is a frontend-only project workspace. Your demo changes are saved in this browser.</Text><Box p="4" borderRadius="lg" bg="bg.muted"><Text fontSize="sm" fontWeight="600">Quick tips</Text><Text mt="2" fontSize="sm" color="fg.muted">Drag cards between sprint columns, or use the status selector on each card. Use the search button to jump to any page or issue.</Text></Box><HStack><Text px="2" py="1" borderWidth="1px" borderColor="border" borderRadius="md" fontSize="xs" fontWeight="600">Esc</Text><Text fontSize="sm" color="fg.muted">closes this panel</Text></HStack></VStack>}
            {panel === "notifications" && <VStack align="stretch" p="4" gap="2">{issues.slice(0, 5).map((issue) => <Link key={issue.id} asChild _hover={{ textDecoration: "none" }}><NavLink to={`/issues/${issue.id}`} onClick={closePanel}><HStack align="start" p="3" borderRadius="lg" _hover={{ bg: "bg.muted" }}><Box mt="1" w="2" h="2" borderRadius="full" bg={issue.status === "Done" ? "green.500" : "blue.500"} /><Box><Text fontSize="sm" fontWeight="600">{issue.title}</Text><Text mt="1" fontSize="xs" color="fg.muted">{issue.id} · {issue.status}</Text></Box></HStack></NavLink></Link>)}{issues.length === 0 && <Text p="3" fontSize="sm" color="fg.muted">You’re all caught up.</Text>}</VStack>}
        </Box></Box>}
    </Flex>;
}
