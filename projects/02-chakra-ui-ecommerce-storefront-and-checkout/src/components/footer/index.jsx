import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Flex, HStack, Link, Text } from "@chakra-ui/react";
import { ArrowUpRight, Camera, Mail } from "lucide-react";
import { useStore } from "../../context/StoreContext";

const Footer = () => {
    const { resetDemoData } = useStore();
    const [resetDone, setResetDone] = useState(false);
    const handleReset = () => {
        resetDemoData();
        setResetDone(true);
    };
    return <Box as="footer" className="site-footer">
        <Container maxW="1280px" px={{ base: 4, md: 8 }}>
            <Flex className="footer-grid" justify="space-between" gap={{ base: 8, lg: 16 }}>
                <Box className="footer-brand">
                    <Link as={RouterLink} to="/" className="brand-lockup" aria-label="Northstar Market home">
                        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
                        <span>northstar<span className="brand-light">market</span></span>
                    </Link>
                    <Text className="footer-copy">Useful things, made with care. A considered collection for home, work, and wherever the day takes you.</Text>
                    <HStack className="social-links" gap={2}>
                        <Link href="https://www.instagram.com/" aria-label="Instagram"><Camera size={18} /></Link>
                        <Link as={RouterLink} to="/help" aria-label="Contact Northstar Market"><Mail size={18} /></Link>
                    </HStack>
                </Box>
                <Box className="footer-links">
                    <Text className="footer-heading">Discover</Text>
                    <Link as={RouterLink} to="/shop?category=all">Shop all</Link>
                    <Link as={RouterLink} to="/shop?category=home">Home goods</Link>
                    <Link as={RouterLink} to="/shop?category=apparel">Apparel</Link>
                    <Link as={RouterLink} to="/about">Our story</Link>
                </Box>
                <Box className="footer-links">
                    <Text className="footer-heading">Customer care</Text>
                    <Link as={RouterLink} to="/help">Help & contact</Link>
                    <Link as={RouterLink} to="/shipping">Shipping & returns</Link>
                    <Link as={RouterLink} to="/privacy">Privacy</Link>
                </Box>
                <Box className="footer-note">
                    <Text className="footer-heading">A little note</Text>
                    <Text>Made for everyday rituals, chosen to last, and packed with a lighter footprint.</Text>
                    <Link as={RouterLink} to="/shop" className="footer-cta">Find your everyday favorite <ArrowUpRight size={16} /></Link>
                </Box>
            </Flex>
            <Flex className="footer-bottom" justify="space-between" align="center" gap={4} wrap="wrap">
                <Text>© {new Date().getFullYear()} Northstar Market. Demo storefront.</Text>
                <Text>Built by <Link href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Ashish Ranjan</Link></Text>
                <button className="reset-demo-button" onClick={handleReset}>{resetDone ? "Demo data reset" : "Reset demo data"}</button>
            </Flex>
            <Text className="sr-only" role="status" aria-live="polite">{resetDone ? "Demo cart, wishlist, and recent order cleared." : ""}</Text>
        </Container>
    </Box>;
};

export default Footer;
