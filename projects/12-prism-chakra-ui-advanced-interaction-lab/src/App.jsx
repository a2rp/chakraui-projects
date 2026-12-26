import { useEffect, useState } from "react";
import { Box, Button, Container, Flex, HStack, IconButton, Link, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { TbMenu2, TbX } from "react-icons/tb";
import AppRoutes from "./AppRoutes";
import { config } from "./config";
import { ThemeToggle } from "./components/ui/provider";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const nav = config.navigation.map(({ path, label }) => (
        <Button key={path} asChild variant="ghost" size="sm" colorPalette="purple" aria-current={location.pathname === path ? "page" : undefined}>
            <NavLink to={path} onClick={() => setMenuOpen(false)}>{label}</NavLink>
        </Button>
    ));

    return (
        <Box as="header" position="sticky" top="0" zIndex="20" bg="bg.canvas" borderBottomWidth="1px" borderColor="border" backdropFilter="blur(12px)">
            <Container maxW="6xl" px={{ base: "4", md: "7" }}>
                <Flex minH="16" align="center" gap="6">
                    <HStack asChild gap="3" flexShrink="0">
                        <RouterLink to="/" aria-label="Prism overview">
                            <Box w="9" h="9" rounded="xl" bg="purple.600" color="white" display="grid" placeItems="center" fontWeight="800">P</Box>
                            <Stack gap="0"><Text fontWeight="800" lineHeight="1.1">Prism</Text><Text fontSize="xs" color="fg.muted">Chakra UI lab</Text></Stack>
                        </RouterLink>
                    </HStack>
                    <HStack display={{ base: "none", md: "flex" }} gap="1">{nav}</HStack>
                    <Box flex="1" />
                    <ThemeToggle />
                    <IconButton display={{ base: "inline-flex", md: "none" }} variant="outline" size="sm" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
                        {menuOpen ? <TbX /> : <TbMenu2 />}
                    </IconButton>
                </Flex>
                {menuOpen && <Stack pb="4" gap="1" display={{ md: "none" }}>{nav}</Stack>}
            </Container>
        </Box>
    );
}

function Footer() {
    return (
        <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
            <Container maxW="6xl" px={{ base: "4", md: "7" }} py="5">
                <Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap="2">
                    <Text color="fg.muted" fontSize="sm">Prism - Chakra UI v3 interaction demos</Text>
                    <HStack gap="1" fontSize="sm"><Text color="fg.muted">Built by</Text><Link href={config.developer.portfolio} target="_blank" rel="noopener noreferrer" color="purple.600" fontWeight="600">{config.developer.name}</Link></HStack>
                </Flex>
            </Container>
        </Box>
    );
}

export default function App() {
    const location = useLocation();
    useEffect(() => {
        const page = config.navigation.find((item) => item.path === location.pathname);
        document.title = `${page?.label || "Page not found"} | Prism`;
    }, [location.pathname]);

    return <Box minH="100vh" bg="bg.canvas" color="fg"><Header /><Box as="main" minH="calc(100vh - 145px)"><AppRoutes /></Box><Footer /></Box>;
}
