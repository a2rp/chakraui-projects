import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { Menu } from "lucide-react";
import ThemeToggle from "../themeToggle";

const Header = ({ menuTrigger, onOpenMenu }) => <Box as="header" className="topbar">
    <Flex align="center" gap={3}>
        <Button ref={menuTrigger} className="mobile-menu-trigger icon-button" variant="ghost" onClick={onOpenMenu} aria-label="Open navigation menu" display={{ base: "inline-flex", lg: "none" }}><Menu size={20} /></Button>
        <Box className="topbar-title"><Text as="strong">Northstar Finance</Text><Text>Personal money workspace</Text></Box>
    </Flex>
    <Flex align="center" gap={{ base: 2, md: 3 }}>
        <ThemeToggle />
        <span className="topbar-avatar" aria-label="Ashish Ranjan">AR</span>
    </Flex>
</Box>;

export default Header;
