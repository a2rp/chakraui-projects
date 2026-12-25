import { Box, Flex, Heading, Text } from "@chakra-ui/react";

const PageHeading = ({ eyebrow, title, description, action }) => <Flex className="page-heading" align={{ base: "flex-start", md: "flex-end" }} justify="space-between" gap={5} wrap="wrap">
    <Box><Text className="eyebrow">{eyebrow}</Text><Heading as="h1">{title}</Heading>{description && <Text className="page-description">{description}</Text>}</Box>
    {action && <Box className="page-heading-action">{action}</Box>}
</Flex>;

export default PageHeading;
