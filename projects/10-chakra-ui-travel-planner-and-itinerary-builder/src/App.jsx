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
import { ThemeToggle } from "./components/ui/provider";

const navigation = [
    { label: "My trips", to: "/" },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <Box
            as="header"
            position="sticky"
            top="0"
            zIndex="20"
            bg="white"
            _dark={{ bg: "#111827" }}
            borderBottomWidth="1px"
            borderColor="border"
            boxShadow="0 2px 12px rgba(0, 0, 0, 0.08)"
        >
            <Container maxW="6xl" px={{ base: "4", md: "6" }}>
                <Flex minH="16" align="center" gap="6">
                    <HStack asChild gap="2.5" flexShrink="0">
                        <RouterLink to="/" aria-label="Northstar Atlas home">
                            <Box as="img" src="/logo.png" alt="" h="9" w="9" objectFit="contain" />
                            <Text fontSize="lg" fontWeight="800" letterSpacing="-0.04em">Northstar <Text as="span" color="teal.500">Atlas</Text></Text>
                        </RouterLink>
                    </HStack>

                    <HStack gap="1" display={{ base: "none", md: "flex" }}>
                        {navigation.map((item) => (
                            <Button key={item.to} asChild variant="ghost" size="sm" color={location.pathname === item.to ? "fg" : "fg.muted"}>
                                <RouterLink to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</RouterLink>
                            </Button>
                        ))}
                    </HStack>

                    <Box flex="1" />
                    <Button asChild size="sm" colorPalette="teal" display={{ base: "none", sm: "inline-flex" }}>
                        <RouterLink to="/trips/new">Plan a trip</RouterLink>
                    </Button>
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
                </Flex>
                {menuOpen && (
                    <Stack pb="4" gap="2" display={{ md: "none" }}>
                        {navigation.map((item) => (
                            <Button key={item.to} asChild variant="ghost" justifyContent="flex-start">
                                <RouterLink to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</RouterLink>
                            </Button>
                        ))}
                        <Button asChild size="sm" colorPalette="teal" display={{ sm: "none" }}>
                            <RouterLink to="/trips/new" onClick={() => setMenuOpen(false)}>Plan a trip</RouterLink>
                        </Button>
                    </Stack>
                )}
            </Container>
        </Box>
    );
}

function Footer() {
    return (
        <Box as="footer" mt="16" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
            <Container maxW="6xl" px={{ base: "4", md: "6" }} py="6">
                <Flex justify="space-between" align={{ base: "start", sm: "center" }} direction={{ base: "column", sm: "row" }} gap="3">
                    <Stack gap="0.5">
                        <Text fontWeight="700">Northstar Atlas</Text>
                        <Text color="fg.muted" fontSize="sm">Make room for the moments between destinations.</Text>
                    </Stack>
                    <HStack gap={{ base: "3", md: "5" }} flexWrap="wrap" fontSize="sm">
                        <Link asChild color="fg.muted"><RouterLink to="/">My trips</RouterLink></Link>
                        <Link asChild color="fg.muted"><RouterLink to="/trips/new">Plan a trip</RouterLink></Link>
                        <HStack gap="1">
                            <Text color="fg.muted">Built by</Text>
                            <Link href="https://www.ashishranjan.net" color="teal.500" fontWeight="600">
                                Ashish Ranjan
                            </Link>
                        </HStack>
                    </HStack>
                </Flex>
                <Text mt="5" color="fg.muted" fontSize="xs">Your demo trips are saved in this browser.</Text>
            </Container>
        </Box>
    );
}

export default function App() {
    const location = useLocation();

    useEffect(() => {
        const title = location.pathname === "/trips/new"
            ? "Plan a trip | Northstar Atlas"
            : location.pathname.endsWith("/itinerary")
                ? "Itinerary | Northstar Atlas"
                : location.pathname.startsWith("/trips/")
                    ? "Trip details | Northstar Atlas"
                    : "My trips | Northstar Atlas";
        document.title = title;
    }, [location.pathname]);

    return (
        <Box minH="100vh" bg="bg.canvas" color="fg">
            <Header />
            <Box as="main" minH="calc(100vh - 220px)">
                <AppRoutes />
            </Box>
            <Footer />
        </Box>
    );
}
