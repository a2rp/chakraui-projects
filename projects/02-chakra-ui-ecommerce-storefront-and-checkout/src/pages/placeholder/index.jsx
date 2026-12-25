import { Link as RouterLink, matchPath, useLocation } from "react-router-dom";
import { Box, Button, Container, Heading, Text } from "@chakra-ui/react";
import { config } from "../../config";

const Placeholder = () => {
    const { pathname } = useLocation();
    const route = config.routes.find((item) => matchPath(item.path, pathname));
    const title = route?.label ?? "Northstar Market";

    return (
        <Container maxW="1280px" px={{ base: 4, md: 8 }} py={{ base: 16, md: 24 }}>
            <Box className="surface-card" p={{ base: 7, md: 12 }} textAlign="center">
                <Text className="eyebrow">NORTHSTAR MARKET</Text>
                <Heading as="h1" size="2xl" mt={3}>{title}</Heading>
                <Text mt={4} color="fg.muted">This page is part of the storefront route map and is being built out.</Text>
                <Button asChild mt={7} className="primary-button"><RouterLink to="/shop">Browse the shop</RouterLink></Button>
            </Box>
        </Container>
    );
};

export default Placeholder;
