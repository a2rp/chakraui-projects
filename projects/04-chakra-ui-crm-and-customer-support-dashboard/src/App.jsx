import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    TbChartBar,
    TbLayoutDashboard,
    TbMenu2,
    TbMessageCircle,
    TbSettings,
    TbUsers,
    TbX,
} from "react-icons/tb";

import AppRoutes from "./AppRoutes";
import DocumentTitle from "./components/documentTitle";
import ScrollToTop from "./components/scrollToTop";
import ThemeToggle from "./components/themeToggle";
import { config } from "./config";

import styles from "./App.module.css";

const navigation = [
    { to: "/", label: "Overview", icon: TbLayoutDashboard, end: true },
    { to: "/customers", label: "Customers", icon: TbUsers },
    { to: "/tickets", label: "Support tickets", icon: TbMessageCircle },
    { to: "/reports", label: "Reports", icon: TbChartBar },
    { to: "/settings", label: "Settings", icon: TbSettings },
];

const Navigation = ({ onNavigate }) => (
    <nav className={styles.navigation} aria-label="Main navigation">
        <p className={styles.navLabel}>Workspace</p>
        {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ""}`
                }
            >
                <Icon aria-hidden="true" />
                <span>{label}</span>
            </NavLink>
        ))}
    </nav>
);

const App = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        if (!drawerOpen) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setDrawerOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [drawerOpen]);

    return (
        <div className={styles.shell}>
            <ScrollToTop />
            <DocumentTitle />
            <a className={styles.skipLink} href="#main-content">Skip to main content</a>

            <aside className={styles.sidebar} aria-label="Northstar Support">
                <NavLink to="/" className={styles.brand} aria-label="Northstar Support home">
                    <img src={config.assets.logo} alt="" />
                    <span>Northstar <small>Support</small></span>
                </NavLink>
                <Navigation />
                <div className={styles.sidebarNote}>
                    <span className={styles.statusDot} />
                    <span>Workspace online</span>
                </div>
            </aside>

            <div className={styles.workspace}>
                <header className={styles.topbar}>
                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-label="Open navigation"
                        aria-expanded={drawerOpen}
                        onClick={() => setDrawerOpen(true)}
                    >
                        <TbMenu2 aria-hidden="true" />
                    </button>
                    <div className={styles.topbarTitle}>
                        <strong>Northstar Support</strong>
                        <span>Customer operations</span>
                    </div>
                    <div className={styles.topbarActions}>
                        <ThemeToggle />
                        <div className={styles.avatar} aria-label="Ashish Ranjan">AR</div>
                    </div>
                </header>

                <main className={styles.main} id="main-content" tabIndex="-1">
                    <AppRoutes />
                </main>
                <footer className={styles.footer}>
                    <span>© {new Date().getFullYear()} Northstar Support</span>
                    <span>Built by <a href={config.developer.links.portfolio} target="_blank" rel="noreferrer">Ashish Ranjan</a></span>
                </footer>
            </div>

            {drawerOpen && (
                <div className={styles.mobileLayer}>
                    <button
                        className={styles.backdrop}
                        type="button"
                        aria-label="Close navigation"
                        onClick={() => setDrawerOpen(false)}
                    />
                    <aside className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Mobile navigation">
                        <div className={styles.drawerHeader}>
                            <NavLink to="/" className={styles.brand} onClick={() => setDrawerOpen(false)}>
                                <img src={config.assets.logo} alt="" />
                                <span>Northstar <small>Support</small></span>
                            </NavLink>
                            <button type="button" className={styles.closeButton} aria-label="Close navigation" autoFocus onClick={() => setDrawerOpen(false)}>
                                <TbX aria-hidden="true" />
                            </button>
                        </div>
                        <Navigation onNavigate={() => setDrawerOpen(false)} />
                    </aside>
                </div>
            )}
        </div>
    );
};

export default App;
