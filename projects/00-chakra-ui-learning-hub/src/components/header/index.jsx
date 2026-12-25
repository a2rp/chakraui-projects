import { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Button, CloseButton, Drawer, Flex, IconButton, Input, Link, Portal, Stack, Text } from "@chakra-ui/react";
import { Menu as MenuIcon, Moon, Search, Sun } from "lucide-react";
import { config } from "../../config";
import { useColorMode } from "../ui/color-mode";

const Header = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const { pathname } = useLocation();
    const { colorMode, toggleColorMode } = useColorMode();
    const links = useMemo(() => config.navigation.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase())), [query]);
    const active = (path) => pathname === path;
    return <Flex as="header" position="sticky" top="0" zIndex="sticky" bg="bg" borderBottomWidth="1px" borderColor="border" minH="68px" align="center">
        <Flex w="full" maxW="1440px" mx="auto" px={{ base: 4, md: 8 }} align="center" justify="space-between" gap="4">
            <Link asChild color="fg" fontWeight="bold" textDecoration="none" minW="0"><NavLink to="/" aria-label="Chakra UI Learning Hub home"><Flex align="center" gap="3"><img src={config.assets.logo} alt="" width="42" height="42" style={{ objectFit: "contain", flexShrink: 0 }} /><Text whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis">{config.website.name}</Text></Flex></NavLink></Link>
            <Flex display={{ base: "none", xl: "flex" }} align="center" gap="1" overflow="hidden">{config.navigation.slice(0, 5).map(({ path, label }) => <Button asChild key={path} size="sm" variant={active(path) ? "subtle" : "ghost"} colorPalette="blue"><NavLink to={path} aria-current={active(path) ? "page" : undefined}>{label}</NavLink></Button>)}</Flex>
            <Flex align="center" justify="center" gap="2" flexShrink="0">
                <IconButton aria-label={colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode"} variant="ghost" onClick={toggleColorMode}>{colorMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}</IconButton>
                <IconButton aria-label="Open navigation menu" aria-expanded={open} variant="outline" onClick={() => setOpen(true)}><MenuIcon size={20} /></IconButton>
            </Flex>
        </Flex>
        <Drawer.Root open={open} onOpenChange={(event) => setOpen(event.open)} placement="end" size="sm">
            <Portal><Drawer.Backdrop /><Drawer.Positioner><Drawer.Content><Drawer.Header borderBottomWidth="1px"><Flex w="full" align="center" justify="space-between"><Text fontWeight="semibold">Navigation</Text><Drawer.CloseTrigger asChild><CloseButton aria-label="Close navigation menu" /></Drawer.CloseTrigger></Flex></Drawer.Header><Drawer.Body py="5"><Flex align="center" gap="2" borderWidth="1px" borderColor="border" rounded="md" px="3"><Search size={17} /><Input type="search" aria-label="Search navigation" border="0" px="0" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search menu..." /></Flex><Stack mt="5" gap="1">{links.map(({ path, label }) => <Button asChild key={path} justifyContent="flex-start" variant={active(path) ? "subtle" : "ghost"} colorPalette="blue" onClick={() => setOpen(false)}><NavLink to={path} aria-current={active(path) ? "page" : undefined}>{label}</NavLink></Button>)}{links.length === 0 && <Text p="3" role="status" color="fg.muted" fontSize="sm">No matching routes.</Text>}</Stack></Drawer.Body></Drawer.Content></Drawer.Positioner></Portal>
        </Drawer.Root>
    </Flex>;
};
export default Header;
