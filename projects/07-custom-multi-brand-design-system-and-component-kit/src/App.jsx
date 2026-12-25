import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Box, Button, Flex, HStack, IconButton, Text } from "@chakra-ui/react";
import { ArrowRight, Layers3, Menu, Moon, Palette, Sun, X } from "lucide-react";
import { useBrandTheme } from "./theme/useBrandTheme";
import OverviewPage from "./pages/overview";
import BrandStudioPage from "./pages/brandStudio";
import ComponentKitPage from "./pages/componentKit";
import styles from "./App.module.css";

const navItems = [
    { to: "/", label: "Overview", icon: Layers3, end: true },
    { to: "/brand-studio", label: "Brand studio", icon: Palette },
    { to: "/component-kit", label: "Component kit", icon: Layers3 },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { brand, brands, activeBrand, setBrand, mode, toggleMode } = useBrandTheme();
    return (
        <header className={styles.header}>
            <Flex className={styles.headerInner} align="center" justify="space-between" gap="4">
                <Link className={styles.wordmark} to="/" aria-label="Forma system home">
                    <span className={styles.logoFrame}><img src="/logo.png" alt="" /></span>
                    <span><strong>forma</strong><small>system studio</small></span>
                </Link>
                <nav className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`} aria-label="Main navigation">
                    {navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ""}`}>
                            <Icon size={15} strokeWidth={1.9} /><span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
                <HStack className={styles.headerActions} gap="2">
                    <label className={styles.brandSelectWrap}>
                        <span className={styles.selectSwatch} style={{ background: activeBrand.color }} />
                        <select aria-label="Choose brand" value={brand} onChange={(event) => setBrand(event.target.value)}>
                            {brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </select>
                    </label>
                    <IconButton aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`} variant="outline" size="sm" onClick={toggleMode} className={styles.modeButton}>
                        {mode === "light" ? <Moon size={16} /> : <Sun size={16} />}
                    </IconButton>
                    <IconButton aria-label={menuOpen ? "Close menu" : "Open menu"} variant="outline" size="sm" className={styles.menuButton} onClick={() => setMenuOpen((open) => !open)}>
                        {menuOpen ? <X size={17} /> : <Menu size={17} />}
                    </IconButton>
                </HStack>
            </Flex>
        </header>
    );
};

const NotFound = () => (
    <Box className={styles.notFound}>
        <Text className={styles.eyebrow}>NOT FOUND</Text>
        <h1>That page is not in this kit.</h1>
        <Button asChild><Link to="/">Back to overview <ArrowRight size={15} /></Link></Button>
    </Box>
);

const App = () => {
    const location = useLocation();
    useEffect(() => {
        const page = navItems.find((item) => item.to === location.pathname)?.label ?? "Not found";
        document.title = `${page} | Forma System Studio`;
    }, [location.pathname]);

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles.main}>
                <Routes>
                    <Route path="/" element={<OverviewPage />} />
                    <Route path="/brand-studio" element={<BrandStudioPage />} />
                    <Route path="/component-kit" element={<ComponentKitPage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <footer className={styles.footer}>
                <Text>Forma System Studio <span>·</span> Chakra UI v3</Text>
                <Text>Built by <a href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Ashish Ranjan</a></Text>
            </footer>
        </div>
    );
};

export default App;
