import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
    return (
        <Container maxW="4xl" px={{ base: "4", md: "7" }} py="20">
            <Stack gap="4" align="start">
                <Text color="teal.700" fontWeight="800" letterSpacing="0.12em" fontSize="xs">PAGE NOT FOUND</Text>
                <Heading size="2xl">That pattern is not here.</Heading>
                <Text color="fg.muted">Return to the overview and choose one of the interaction guides.</Text>
                <Button asChild colorPalette="teal"><RouterLink to="/">Go to overview</RouterLink></Button>
            </Stack>
        </Container>
    );
}
