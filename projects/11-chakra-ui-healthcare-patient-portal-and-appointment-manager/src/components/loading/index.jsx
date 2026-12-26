import { Center, Spinner, Stack, Text } from "@chakra-ui/react";

const Loading = () => {
    return <Center minH="50vh" role="status"><Stack align="center" gap="3"><Spinner color="teal.500" /><Text color="fg.muted" fontSize="sm">Loading your care overview...</Text></Stack></Center>;
};

export default Loading;
