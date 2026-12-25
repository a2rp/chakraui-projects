import { useEffect, useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Button, Container, Flex, HStack, Link, Text } from "@chakra-ui/react";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";

const links = [
    { to: "/shop", label: "Shop" },
    { to: "/shop?category=home", label: "Home" },
    { to: "/shop?category=apparel", label: "Apparel" },
    { to: "/about", label: "Our story" },
];

const Header = ({ theme, cartCount = 0, wishlistCount = 0, onToggleTheme }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        if (!menuOpen) return undefined;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [menuOpen]);

    const isActive = (to) => location.pathname === to;

    return (
        <>
            <Box className="announcement">
                <Text>Thoughtful goods for the everyday. Complimentary shipping over $75.</Text>
            </Box>
            <Box as="header" className="site-header">
                <Container maxW="1280px" px={{ base: 4, md: 8 }}>
                    <Flex className="header-main" align="center" justify="space-between" gap={5}>
                        <Link as={RouterLink} to="/" className="brand-lockup" aria-label="Northstar Market home">
                            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
                            <span>northstar<span className="brand-light">market</span></span>
                        </Link>
                        <HStack className="desktop-nav" as="nav" aria-label="Main navigation" gap={{ base: 5, lg: 8 }}>
                            {links.map((item) => (
                                <Link key={item.label} as={RouterLink} to={item.to} className={isActive(item.to) ? "nav-link active" : "nav-link"}>
                                    {item.label}
                                </Link>
                            ))}
                        </HStack>
                        <HStack gap={{ base: 1, md: 2 }}>
                            <Button className="header-icon" variant="ghost" asChild display={{ base: "none", sm: "inline-flex" }}>
                                <RouterLink to="/shop" aria-label="Search products"><Search size={19} /></RouterLink>
                            </Button>
                            <Button className="header-icon" variant="ghost" asChild display={{ base: "none", sm: "inline-flex" }}>
                                <RouterLink to="/wishlist" aria-label={`Wishlist, ${wishlistCount} saved items`}><Heart size={19} />{wishlistCount > 0 && <span className="cart-count">{wishlistCount}</span>}</RouterLink>
                            </Button>
                            <Button className="header-icon cart-header" variant="ghost" asChild>
                                <RouterLink to="/cart" aria-label={`Shopping cart, ${cartCount} items`}><ShoppingBag size={19} /><span className="cart-count">{cartCount}</span></RouterLink>
                            </Button>
                            <Button className="header-icon theme-button" variant="ghost" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
                                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
                            </Button>
                            <Button className="header-icon mobile-menu-button" variant="ghost" display={{ base: "inline-flex", md: "none" }} onClick={() => setMenuOpen(true)} aria-label="Open navigation menu">
                                <Menu size={20} />
                            </Button>
                        </HStack>
                    </Flex>
                </Container>
            </Box>
            {menuOpen && (
                <Box className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)}>
                    <Box as="nav" className="mobile-menu-panel" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()}>
                        <Flex justify="space-between" align="center" mb={8}>
                            <Text fontWeight="700">Explore</Text>
                            <Button className="header-icon" variant="ghost" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu"><X size={20} /></Button>
                        </Flex>
                        {links.map((item) => (
                            <Link key={item.label} as={RouterLink} to={item.to} onClick={() => setMenuOpen(false)} className={isActive(item.to) ? "mobile-nav-link active" : "mobile-nav-link"}>
                                {item.label}<span>↗</span>
                            </Link>
                        ))}
                        <Link as={RouterLink} to="/help" onClick={() => setMenuOpen(false)} className="mobile-nav-link">Help & contact<span>↗</span></Link>
                    </Box>
                </Box>
            )}
        </>
    );
};

export default Header;
