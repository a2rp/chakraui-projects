import { useEffect, useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";
import { useStore } from "./context/StoreContext";

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem("northstar-theme");
        if (saved === "light" || saved === "dark") return saved;
    } catch {
        // Storage can be disabled by the browser.
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const App = () => {
    const [theme, setTheme] = useState(getInitialTheme);
    const { cartCount, wishlist } = useStore();

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem("northstar-theme", theme);
        } catch {
            // The active theme still works for this session without storage.
        }
    }, [theme]);

    return (
        <div className="app-shell">
            <ScrollToTop />
            <DocumentTitle />
            <Header theme={theme} cartCount={cartCount} wishlistCount={wishlist.length} onToggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")} />
            <main className="main-content"><AppRoutes /></main>
            <Footer />
            <GoTop />
        </div>
    );
};

export default App;
