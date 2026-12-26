import { lazy, Suspense, useEffect, useState } from "react";
import {
    Box,
    Button,
    Container,
    Flex,
    Heading,
    HStack,
    IconButton,
    Link,
    Stack,
    Text,
} from "@chakra-ui/react";
import { Link as RouterLink, Route, Routes, useLocation } from "react-router-dom";
import { TbMenu2, TbX } from "react-icons/tb";
import { ForumProvider } from "./data/forum";
import { ThemeToggle } from "./components/ui/provider";

const HomePage = lazy(() => import("./pages/home"));
const AskQuestionPage = lazy(() => import("./pages/askQuestion"));
const QuestionPage = lazy(() => import("./pages/question"));
const MemberPage = lazy(() => import("./pages/member"));

const navItems = [
    { label: "Questions", to: "/#questions" },
    { label: "Topics", to: "/#topics" },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <Box as="header" borderBottomWidth="1px" borderColor="border" bg="bg" position="sticky" top="0" zIndex="10">
            <Container maxW="1180px" px={{ base: "4", lg: "6" }}>
                <Flex minH="72px" align="center" gap="6">
                    <HStack asChild gap="3" flexShrink="0">
                        <RouterLink to="/" aria-label="Northstar Commons home" onClick={() => setMenuOpen(false)}>
                            <Box as="img" src="/logo.png" alt="" h="34px" w="34px" objectFit="contain" />
                            <Text fontWeight="800" letterSpacing="-0.04em" fontSize="lg">Northstar <Text as="span" color="teal.600">Commons</Text></Text>
                        </RouterLink>
                    </HStack>

                    <HStack gap="1" display={{ base: "none", md: "flex" }}>
                        {navItems.map((item) => (
                            <Button key={item.label} asChild variant="ghost" size="sm" color="fg.muted">
                                <RouterLink to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</RouterLink>
                            </Button>
                        ))}
                    </HStack>

                    <Box flex="1" />
                    <Button asChild colorPalette="teal" size="sm" display={{ base: "none", sm: "inline-flex" }}>
                        <RouterLink to="/ask">Ask a question</RouterLink>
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
                        {navItems.map((item) => (
                            <Button key={item.label} asChild variant="ghost" justifyContent="flex-start">
                                <RouterLink to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</RouterLink>
                            </Button>
                        ))}
                        <Button asChild colorPalette="teal" size="sm" display={{ sm: "none" }}>
                            <RouterLink to="/ask" onClick={() => setMenuOpen(false)}>Ask a question</RouterLink>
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
            <Container maxW="1180px" px={{ base: "4", lg: "6" }} py="8">
                <Flex align={{ base: "flex-start", sm: "center" }} justify="space-between" direction={{ base: "column", sm: "row" }} gap="3">
                    <Stack gap="1">
                        <Text fontWeight="700">Northstar Commons</Text>
                        <Text fontSize="sm" color="fg.muted">A place to ask, share, and learn together.</Text>
                    </Stack>
                    <HStack gap="5" fontSize="sm">
                        <Link asChild color="fg.muted"><RouterLink to="/">Questions</RouterLink></Link>
                        <Link asChild color="fg.muted"><RouterLink to="/ask">Ask a question</RouterLink></Link>
                    </HStack>
                </Flex>
                <Text mt="6" fontSize="xs" color="fg.muted">Frontend demo. Your questions and votes are saved in this browser.</Text>
            </Container>
        </Box>
    );
}

export default function App() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) window.scrollTo({ top: 0, behavior: "smooth" });
    }, [location.pathname, location.hash]);

    useEffect(() => {
        const title = location.pathname === "/ask"
            ? "Ask a question | Northstar Commons"
            : location.pathname.startsWith("/questions/")
              ? "Question | Northstar Commons"
              : location.pathname.startsWith("/members/")
                ? "Member | Northstar Commons"
                : "Questions | Northstar Commons";
        document.title = title;
    }, [location.pathname]);

    return (
        <ForumProvider>
            <Box minH="100vh" bg="bg.canvas" color="fg">
                <Header />
                <Box as="main" minH="calc(100vh - 230px)">
                    <Suspense fallback={<Container maxW="1180px" py="12" px="4"><Text color="fg.muted">Loading community...</Text></Container>}>
                        <Routes>
                            <Route path="/" element={<HomePage key={location.key} />} />
                            <Route path="/ask" element={<AskQuestionPage />} />
                            <Route path="/questions/:questionId" element={<QuestionPage />} />
                            <Route path="/members/:memberId" element={<MemberPage />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Suspense>
                </Box>
                <Footer />
            </Box>
        </ForumProvider>
    );
}

function NotFound() {
    return (
        <Container maxW="760px" py="20" px="4">
            <Text color="teal.600" fontSize="sm" fontWeight="700">404 · NOT FOUND</Text>
            <Heading mt="2" size="2xl">This discussion went quiet.</Heading>
            <Text mt="3" color="fg.muted">That page does not exist. Head back to the community questions.</Text>
            <Button asChild mt="6" colorPalette="teal"><RouterLink to="/">Browse questions</RouterLink></Button>
        </Container>
    );
}
