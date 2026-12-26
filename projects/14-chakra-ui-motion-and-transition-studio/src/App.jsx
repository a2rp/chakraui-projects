import { useEffect, useState } from "react";
import { Box, Button, Container, Flex, HStack, Icon, IconButton, Link, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { TbActivityHeartbeat, TbMenu2, TbMoon, TbSun, TbX } from "react-icons/tb";
import AppRoutes from "./AppRoutes";
import { config } from "./config";
import { useStudioPreferences } from "./hooks/useStudioPreferences";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const { theme, setTheme } = useStudioPreferences();
    const isDark = theme === "dark";

    return <Box as="header" position="sticky" top="0" zIndex="10" bg="white" borderBottomWidth="1px" borderColor="gray.200" _dark={{ bg: "gray.900", borderColor: "gray.700" }}>
        <Container maxW="6xl" px={{ base: "4", md: "7" }}><Flex minH="16" align="center" gap="5">
            <HStack asChild gap="3" flexShrink="0"><RouterLink to="/" aria-label="Tempo overview"><Box w="10" h="10" rounded="xl" bg="teal.700" color="white" display="grid" placeItems="center"><Icon as={TbActivityHeartbeat} boxSize="5" aria-hidden="true" /></Box><Stack gap="0"><Text fontWeight="800" lineHeight="1.1">Tempo</Text><Text fontSize="xs" color="gray.600" _dark={{ color: "gray.300" }}>Motion Studio</Text></Stack></RouterLink></HStack>
            <HStack as="nav" aria-label="Primary navigation" display={{ base: "none", md: "flex" }} gap="1">{config.navigation.map(({ path, label }) => { const active = location.pathname === path; return <Button key={path} asChild size="sm" variant={active ? "subtle" : "ghost"} colorPalette="teal"><NavLink to={path} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</NavLink></Button>; })}</HStack>
            <Box flex="1" />
            <IconButton size="sm" variant="outline" aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(isDark ? "light" : "dark")}>{isDark ? <TbSun aria-hidden="true" /> : <TbMoon aria-hidden="true" />}</IconButton>
            <IconButton display={{ base: "inline-flex", md: "none" }} size="sm" variant="outline" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="tempo-mobile-nav" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <TbX aria-hidden="true" /> : <TbMenu2 aria-hidden="true" />}</IconButton>
        </Flex>{menuOpen && <Stack id="tempo-mobile-nav" as="nav" aria-label="Mobile navigation" display={{ md: "none" }} gap="1" pb="4">{config.navigation.map(({ path, label }) => <Button key={path} asChild justifyContent="flex-start" variant="ghost" colorPalette="teal"><NavLink to={path} onClick={() => setMenuOpen(false)}>{label}</NavLink></Button>)}</Stack>}</Container>
    </Box>;
}

function Footer() {
    return <Box as="footer" borderTopWidth="1px" borderColor="gray.200" bg="gray.50" _dark={{ bg: "gray.900", borderColor: "gray.700" }}><Container maxW="6xl" px={{ base: "4", md: "7" }} py="5"><Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap="2"><Text color="gray.600" _dark={{ color: "gray.300" }} fontSize="sm">Tempo - Chakra UI motion and transition studio</Text><HStack gap="1" fontSize="sm"><Text color="gray.600" _dark={{ color: "gray.300" }}>Built by</Text><Link href={config.portfolio} target="_blank" rel="noopener noreferrer" color="teal.700" _dark={{ color: "teal.200" }} fontWeight="700">Ashish Ranjan</Link></HStack></Flex></Container></Box>;
}

export default function App() {
    const location = useLocation();
    useEffect(() => { const current = config.navigation.find((item) => item.path === location.pathname); document.title = `${current?.label || "Page not found"} | Tempo Motion Studio`; }, [location.pathname]);
    return <Box minH="100vh" bg="gray.50" color="gray.900" _dark={{ bg: "gray.950", color: "gray.100" }}><Link href="#main-content" position="absolute" zIndex="20" top="-20" left="4" px="4" py="2" rounded="md" bg="teal.800" color="white" _focus={{ top: "3" }}>Skip to main content</Link><Header /><Box as="main" id="main-content" minH="calc(100vh - 145px)"><AppRoutes /></Box><Footer /></Box>;
}
