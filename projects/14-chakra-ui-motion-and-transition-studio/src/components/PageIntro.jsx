import { Heading, Stack, Text } from "@chakra-ui/react";

export default function PageIntro({ eyebrow, title, description }) {
    return <Stack gap="3" mb={{ base: "7", md: "9" }} maxW="3xl"><Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="xs" fontWeight="800" letterSpacing="0.12em" textTransform="uppercase">{eyebrow}</Text><Heading as="h1" size={{ base: "2xl", md: "4xl" }} letterSpacing="-0.04em">{title}</Heading><Text color="gray.600" _dark={{ color: "gray.300" }} fontSize={{ base: "md", md: "lg" }} lineHeight="1.7">{description}</Text></Stack>;
}
