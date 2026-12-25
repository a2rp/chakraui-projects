import { Box, Link, Text } from "@chakra-ui/react";
import { config } from "../../config";

const Footer = () => <Box as="footer" className="app-footer">
    <Text>Northstar Finance · Frontend demo</Text>
    <Text>Built by <Link href={config.developer.links.portfolio} target="_blank" rel="noreferrer">Ashish Ranjan</Link></Text>
</Box>;

export default Footer;
