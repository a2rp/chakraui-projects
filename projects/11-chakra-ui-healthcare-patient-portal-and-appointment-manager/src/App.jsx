import { useEffect, useState } from "react";
import {
    Box,
    Button,
    Container,
    Flex,
    HStack,
    IconButton,
    Link,
    Stack,
    Text,
} from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { TbMenu2, TbX } from "react-icons/tb";
import AppRoutes from "./AppRoutes";
import { config } from "./config";
import { ThemeToggle } from "./components/ui/provider";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const navigationLinks = config.navigation.map((item) => (
        <Button
            key={item.path}
            asChild
            size="sm"
            variant="ghost"
            color={location.pathname === item.path ? "teal.700" : "fg.muted"}
            _dark={location.pathname === item.path ? { color: "teal.200" } : undefined}
            fontWeight={location.pathname === item.path ? "700" : "500"}
        >
            <RouterLink to={item.path} onClick={() => setMenuOpen(false)} aria-current={location.pathname === item.path ? "page" : undefined}>
                {item.label}
            </RouterLink>
        </Button>
    ));

    return (
        <Box
            as="header"
            position="sticky"
            top="0"
            zIndex="20"
            bg="white"
            _dark={{ bg: "#10212a" }}
            borderBottomWidth="1px"
            borderColor="border"
            boxShadow="0 2px 12px rgba(20, 40, 48, 0.06)"
        >
            <Container maxW="7xl" px={{ base: "4", lg: "8" }}>
                <Flex minH="16" align="center" gap={{ base: "3", md: "7" }}>
                    <HStack asChild gap="2.5" flexShrink="0">
                        <RouterLink to="/" aria-label="Harbor Health overview">
                            <Box as="img" src={config.assets.logo} alt="" h="9" w="9" objectFit="contain" />
                            <Stack gap="0">
                                <Text fontSize="md" fontWeight="800" lineHeight="1.15" letterSpacing="-0.03em">Harbor Health</Text>
                                <Text fontSize="xs" color="fg.muted" lineHeight="1.15">Patient portal</Text>
                            </Stack>
                        </RouterLink>
                    </HStack>

                    <HStack gap="1" display={{ base: "none", md: "flex" }}>
                        {navigationLinks}
                    </HStack>

                    <Box flex="1" />
                    <HStack gap="2">
                        <ThemeToggle />
                        <IconButton
                            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                            variant="ghost"
                            size="sm"
                            display={{ base: "inline-flex", md: "none" }}
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            {menuOpen ? <TbX /> : <TbMenu2 />}
                        </IconButton>
                    </HStack>
                </Flex>
                {menuOpen && (
                    <Stack pb="4" gap="1" display={{ md: "none" }}>
                        {navigationLinks}
                    </Stack>
                )}
            </Container>
        </Box>
    );
}

function Footer() {
    return (
        <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
            <Container maxW="7xl" px={{ base: "4", lg: "8" }} py="5">
                <Flex direction={{ base: "column", sm: "row" }} justify="space-between" align={{ base: "start", sm: "center" }} gap="3">
                    <Stack gap="0.5">
                        <Text fontWeight="700">Harbor Health</Text>
                        <Text color="fg.muted" fontSize="sm">A calm place to keep your care organized.</Text>
                    </Stack>
                    <HStack gap="1" fontSize="sm">
                        <Text color="fg.muted">Built by</Text>
                        <Link href={config.developer.links.portfolio} target="_blank" rel="noopener noreferrer" color="teal.600" fontWeight="600">
                            {config.developer.name}
                        </Link>
                    </HStack>
                </Flex>
                <Text mt="4" color="fg.muted" fontSize="xs">Demo portal using fictional patient information. No medical advice or real patient data.</Text>
            </Container>
        </Box>
    );
}

export default function App() {
    const location = useLocation();

    useEffect(() => {
        const page = config.navigation.find((item) => item.path === location.pathname);
        document.title = `${page?.label || "Page not found"} | ${config.website.name}`;
    }, [location.pathname]);

    return (
        <Box minH="100vh" bg="bg.canvas" color="fg">
            <Header />
            <Box as="main" minH="calc(100vh - 180px)">
                <AppRoutes />
            </Box>
            <Footer />
        </Box>
    );
}
