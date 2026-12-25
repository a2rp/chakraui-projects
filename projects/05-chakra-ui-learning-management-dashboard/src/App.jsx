import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { BarChart3, BookOpen, LayoutDashboard, Menu, Settings, Users, X } from "lucide-react";
import AppRoutes from "./AppRoutes";
import DocumentTitle from "./components/documentTitle";
import ScrollToTop from "./components/scrollToTop";
import ThemeToggle from "./components/themeToggle";
import { config } from "./config";
import styles from "./App.module.css";

const navigation = [
    { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/courses", label: "Courses", icon: BookOpen },
    { to: "/students", label: "Students", icon: Users },
    { to: "/reports", label: "Reports", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
];

const SidebarNav = ({ onNavigate }) => (
    <nav className={styles.navigation} aria-label="Main navigation">
        <p className={styles.navLabel}>Learning workspace</p>
        {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onNavigate}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
            </NavLink>
        ))}
    </nav>
);

const App = () => {
    const [drawerLocation, setDrawerLocation] = useState(null);
    const { key } = useLocation();
    const drawerOpen = drawerLocation === key;
    const closeDrawer = () => setDrawerLocation(null);
    useEffect(() => {
        if (!drawerOpen) return undefined;
        const closeOnEscape = (event) => { if (event.key === "Escape") closeDrawer(); };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [drawerOpen]);

    return (
        <div className={styles.shell}>
            <ScrollToTop />
            <DocumentTitle />
            <a className={styles.skipLink} href="#main-content">Skip to main content</a>
            <aside className={styles.sidebar} aria-label="Northstar Academy">
                <NavLink to="/" className={styles.brand} aria-label="Northstar Academy overview">
                    <img src={config.assets.logo} alt="" />
                    <span>Northstar <small>Academy</small></span>
                </NavLink>
                <SidebarNav />
                <div className={styles.sidebarNote}><span className={styles.statusDot} />Learning workspace</div>
            </aside>
            {drawerOpen && <button type="button" className={styles.backdrop} aria-label="Close navigation menu" onClick={closeDrawer} />}
            <aside className={`${styles.mobileDrawer} ${drawerOpen ? styles.drawerOpen : ""}`} aria-label="Mobile navigation" aria-hidden={!drawerOpen} inert={!drawerOpen}>
                <div className={styles.drawerHeading}>
                    <span>Navigation</span>
                    <button type="button" className={styles.iconButton} aria-label="Close menu" onClick={closeDrawer}><X size={20} /></button>
                </div>
                <SidebarNav onNavigate={closeDrawer} />
            </aside>
            <div className={styles.workspace}>
                <header className={styles.topbar}>
                    <button type="button" className={`${styles.iconButton} ${styles.mobileMenuButton}`} aria-label="Open navigation menu" aria-expanded={drawerOpen} onClick={() => setDrawerLocation(key)}><Menu size={21} /></button>
                    <div className={styles.workspaceTitle}><strong>Northstar Academy</strong><span>Learning workspace</span></div>
                    <div className={styles.topbarActions}>
                        <ThemeToggle />
                        <span className={styles.avatar} aria-label="Ashish Ranjan">AR</span>
                    </div>
                </header>
                <main className={styles.main} id="main-content" tabIndex="-1"><AppRoutes /></main>
                <footer className={styles.footer}>
                    <span>Northstar Academy · Learning workspace</span>
                    <span>Built by <a href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Ashish Ranjan</a></span>
                </footer>
            </div>
        </div>
    );
};

export default App;
