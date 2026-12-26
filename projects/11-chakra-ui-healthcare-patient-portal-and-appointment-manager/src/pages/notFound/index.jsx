import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const NotFound = () => (
    <Container maxW="2xl" py="20">
        <Stack gap="4">
            <Text color="teal.700" _dark={{ color: "teal.200" }} fontWeight="700">HARBOR HEALTH</Text>
            <Heading>We couldn&apos;t find that page.</Heading>
            <Text color="fg.muted">The link may be out of date. Return to your overview to continue.</Text>
            <Button asChild alignSelf="start" colorPalette="teal"><RouterLink to="/">Go to overview</RouterLink></Button>
        </Stack>
    </Container>
);

export default NotFound;
