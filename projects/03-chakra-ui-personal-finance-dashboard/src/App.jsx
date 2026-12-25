import { useEffect, useRef, useState } from "react";
import { Box } from "@chakra-ui/react";
import Header from "./components/header";
import Sidebar from "./components/sidebar";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";
import styles from "./App.module.css";

const App = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuTrigger = useRef(null);
    const mobileMenu = useRef(null);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const trigger = menuTrigger.current;
        const menu = mobileMenu.current;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        menu?.querySelector("button, a")?.focus();
        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setMenuOpen(false);
            }
            if (event.key === "Tab" && menu) {
                const items = [...menu.querySelectorAll('a[href], button:not([disabled])')];
                if (!items.length) return;
                const first = items[0];
                const last = items.at(-1);
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
            trigger?.focus();
        };
    }, [menuOpen]);

    useEffect(() => {
        const closeOnHistoryNavigation = () => setMenuOpen(false);
        window.addEventListener("popstate", closeOnHistoryNavigation);
        return () => window.removeEventListener("popstate", closeOnHistoryNavigation);
    }, []);

    return (
        <Box className={styles.shell}>
            <ScrollToTop />
            <DocumentTitle />
            <Sidebar mobileOpen={menuOpen} mobileMenuRef={mobileMenu} onNavigate={() => setMenuOpen(false)} />
            <Box className={styles.workspace}>
                <Header menuTrigger={menuTrigger} menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
                <Box as="main" className={styles.main} id="main-content">
                    <AppRoutes />
                </Box>
                <Footer />
            </Box>
            <GoTop />
        </Box>
    );
};

export default App;
