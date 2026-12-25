import { Box, Flex, Heading, Text } from "@chakra-ui/react";

const Panel = ({ title, description, action, children, className = "" }) => <Box className={`dashboard-panel ${className}`}>
    {(title || action) && <Flex className="panel-heading" align="flex-start" justify="space-between" gap={4}>
        <Box>{title && <Heading as="h2">{title}</Heading>}{description && <Text>{description}</Text>}</Box>
        {action}
    </Flex>}
    {children}
</Box>;

export default Panel;
