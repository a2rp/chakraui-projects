import { Box, Heading, Text } from "@chakra-ui/react";
import { useLocation } from "react-router-dom";
import { config } from "../../config";

const Placeholder = () => {
    const { pathname } = useLocation();
    const page = config.navigation.find(({ path }) => path === pathname) || config.navigation[0];
    return <Box className="page-placeholder">
        <Text className="eyebrow">NORTHSTAR FINANCE</Text>
        <Heading as="h1">{page.label}</Heading>
        <Text>This workspace section is being prepared.</Text>
    </Box>;
};

export default Placeholder;
