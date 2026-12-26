import { Box, Button, Container, Heading, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
    return <Container maxW="4xl" py={{ base: "16", md: "24" }} px="4"><Box p={{ base: "6", md: "9" }} rounded="2xl" bg="white" borderWidth="1px" borderColor="gray.200" _dark={{ bg: "gray.900", borderColor: "gray.700" }}><Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="800">404 - PAGE NOT FOUND</Text><Heading as="h1" mt="3">This pattern moved off stage.</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} mt="3">The route you requested is not part of the Tempo studio.</Text><Button mt="6" asChild colorPalette="teal"><RouterLink to="/">Back to overview</RouterLink></Button></Box></Container>;
}
