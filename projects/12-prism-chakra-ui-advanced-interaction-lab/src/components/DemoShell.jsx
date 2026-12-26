import { Badge, Box, Container, Heading, Stack, Text } from "@chakra-ui/react";

export function DemoPage({ eyebrow, title, description, children }) {
    return (
        <Container maxW="6xl" px={{ base: "4", md: "7" }} py={{ base: "8", md: "12" }}>
            <Stack gap={{ base: "7", md: "9" }}>
                <Box maxW="760px">
                    <Badge colorPalette="purple" mb="3">{eyebrow}</Badge>
                    <Heading size={{ base: "2xl", md: "4xl" }} letterSpacing="-0.04em">{title}</Heading>
                    <Text mt="3" color="fg.muted" fontSize={{ base: "md", md: "lg" }}>{description}</Text>
                </Box>
                {children}
            </Stack>
        </Container>
    );
}

export function DemoCard({ title, description, children, minH }) {
    return (
        <Box p={{ base: "4", md: "6" }} borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" minH={minH}>
            <Stack gap="4">
                <Box>
                    <Heading size="md">{title}</Heading>
                    {description && <Text mt="1.5" color="fg.muted" fontSize="sm">{description}</Text>}
                </Box>
                {children}
            </Stack>
        </Box>
    );
}
