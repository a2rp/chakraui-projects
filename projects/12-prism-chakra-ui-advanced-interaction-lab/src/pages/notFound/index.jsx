import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
    return (
        <Container maxW="6xl" py={{ base: "16", md: "24" }}>
            <Stack maxW="520px" gap="4">
                <Text color="purple.600" fontWeight="700">404 · PAGE NOT FOUND</Text>
                <Heading size="3xl">This demo route is missing.</Heading>
                <Text color="fg.muted">Return to Prism overview and choose one of the available Chakra UI labs.</Text>
                <Button asChild alignSelf="start" colorPalette="purple"><RouterLink to="/">Back to overview</RouterLink></Button>
            </Stack>
        </Container>
    );
}
