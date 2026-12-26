import { useEffect, useRef, useState } from "react";
import { Box, Button, Container, Flex, HStack, Icon, IconButton, Link, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { TbHeartHandshake, TbMenu2, TbX } from "react-icons/tb";
import AppRoutes from "./AppRoutes";
import { config } from "./config";
import { ThemeToggle } from "./components/ui/provider";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = config.navigation.map(({ path, label }) => {
        const active = location.pathname === path;
        return (
            <Button key={path} asChild variant={active ? "subtle" : "ghost"} colorPalette="teal" size="sm" justifyContent="flex-start">
                <NavLink to={path} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</NavLink>
            </Button>
        );
    });

    return (
        <Box as="header" position="sticky" top="0" zIndex="10" bg="white" _dark={{ bg: "gray.900" }} borderBottomWidth="1px" borderColor="border" boxShadow="0 1px 8px rgba(20, 44, 37, 0.04)">
            <Container maxW="6xl" px={{ base: "4", md: "7" }}>
                <Flex minH="16" align="center" gap="5">
                    <HStack asChild gap="3" flexShrink="0">
                        <RouterLink to="/" aria-label="Kindline overview">
                            <Box w="10" h="10" rounded="xl" bg="teal.700" color="white" display="grid" placeItems="center">
                                <Icon as={TbHeartHandshake} boxSize="5" aria-hidden="true" />
                            </Box>
                            <Stack gap="0">
                                <Text fontWeight="800" lineHeight="1.1" letterSpacing="-0.02em">Kindline</Text>
                                <Text fontSize="xs" color="fg.muted">Inclusive UI patterns</Text>
                            </Stack>
                        </RouterLink>
                    </HStack>
                    <HStack as="nav" aria-label="Primary navigation" id="kindline-navigation" display={{ base: "none", lg: "flex" }} gap="1">
                        {navLinks}
                    </HStack>
                    <Box flex="1" />
                    <ThemeToggle />
                    <IconButton
                        display={{ base: "inline-flex", lg: "none" }}
                        variant="outline"
                        colorPalette="teal"
                        size="sm"
                        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={menuOpen}
                        aria-controls="kindline-mobile-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <TbX aria-hidden="true" /> : <TbMenu2 aria-hidden="true" />}
                    </IconButton>
                </Flex>
                {menuOpen && (
                    <Stack as="nav" id="kindline-mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} display={{ lg: "none" }} gap="1" pb="4">
                        {navLinks}
                    </Stack>
                )}
            </Container>
        </Box>
    );
}

function Footer() {
    return (
        <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
            <Container maxW="6xl" px={{ base: "4", md: "7" }} py="5">
                <Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap="2">
                    <Text color="fg.muted" fontSize="sm">Kindline - Chakra UI inclusive interaction patterns</Text>
                    <HStack gap="1" fontSize="sm">
                        <Text color="fg.muted">Built by</Text>
                        <Link href={config.portfolio} target="_blank" rel="noopener noreferrer" color="teal.700" fontWeight="700">{config.author}</Link>
                    </HStack>
                </Flex>
            </Container>
        </Box>
    );
}

export default function App() {
    const location = useLocation();
    const mainRef = useRef(null);
    useEffect(() => {
        const current = config.navigation.find((item) => item.path === location.pathname);
        document.title = `${current?.label || "Page not found"} | Kindline`;
        mainRef.current?.focus({ preventScroll: true });
    }, [location.pathname]);

    return (
        <Box minH="100vh" bg="bg.canvas" color="fg">
            <Link href="#main-content" position="absolute" zIndex="20" top="-20" left="4" px="4" py="2" rounded="md" bg="teal.800" color="white" _focus={{ top: "3" }}>Skip to main content</Link>
            <Header />
            <Box ref={mainRef} as="main" id="main-content" tabIndex={-1} minH="calc(100vh - 145px)" outline="none">
                <AppRoutes />
            </Box>
            <Footer />
        </Box>
    );
}
