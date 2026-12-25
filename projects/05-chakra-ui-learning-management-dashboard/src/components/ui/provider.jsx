import { ChakraProvider, defaultSystem } from "@chakra-ui/react";

const Provider = ({ children }) => (
    <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>
);

export default Provider;
