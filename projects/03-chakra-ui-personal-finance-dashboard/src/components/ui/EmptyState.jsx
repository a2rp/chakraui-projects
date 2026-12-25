import { Box, Button, Heading, Text } from "@chakra-ui/react";

const EmptyState = ({ icon: Icon, title, description, action, onAction }) => <Box className="empty-state">
    {Icon && <span className="empty-state-icon"><Icon size={20} /></span>}
    <Heading as="h3">{title}</Heading>
    <Text>{description}</Text>
    {action && <Button className="button-secondary" onClick={onAction}>{action}</Button>}
</Box>;

export default EmptyState;
