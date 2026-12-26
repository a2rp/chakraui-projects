import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowLeft, TbMap } from "react-icons/tb";

export default function NotFound() {
    return (
        <Container maxW="2xl" px="4" py={{ base: "16", md: "24" }}>
            <Stack align="start" gap="4">
                <TbMap size="30" color="var(--chakra-colors-teal-600)" />
                <Text color="teal.600" fontSize="sm" fontWeight="700">404 · OFF THE MAP</Text>
                <Heading size={{ base: "2xl", md: "3xl" }}>This path is not on the itinerary.</Heading>
                <Text color="fg.muted">The page may have moved. Your saved trips are still here.</Text>
                <Button asChild mt="2" colorPalette="teal"><RouterLink to="/"><TbArrowLeft /> Back to My trips</RouterLink></Button>
            </Stack>
        </Container>
    );
}
