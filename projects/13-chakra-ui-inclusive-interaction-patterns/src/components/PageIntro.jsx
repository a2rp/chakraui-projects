import { Heading, Stack, Text } from "@chakra-ui/react";

export default function PageIntro({ eyebrow, title, description }) {
    return (
        <Stack gap="3" maxW="3xl" mb={{ base: "7", md: "9" }}>
            <Text color="teal.700" fontSize="xs" fontWeight="800" letterSpacing="0.12em" textTransform="uppercase">{eyebrow}</Text>
            <Heading as="h1" size={{ base: "2xl", md: "3xl" }} letterSpacing="-0.035em" lineHeight="1.08">{title}</Heading>
            <Text color="fg.muted" fontSize={{ base: "md", md: "lg" }} lineHeight="1.7">{description}</Text>
        </Stack>
    );
}
