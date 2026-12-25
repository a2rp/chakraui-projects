import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Code2, Layers3, Menu, Moon, Sun, SwatchBook, X } from "lucide-react";
import AppRoutes from "./AppRoutes";
import { useStudio } from "./context/useStudio";
import styles from "./App.module.css";

const links = [
    { to: "/", label: "Theme Studio", icon: SwatchBook, end: true },
    { to: "/tokens", label: "Token explorer", icon: Layers3 },
    { to: "/components", label: "Component gallery", icon: Code2 },
];

const App = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { mode, toggleMode } = useStudio();
    const location = useLocation();
    const pageTitle = links.find(({ to, end }) => end ? location.pathname === to : location.pathname.startsWith(to))?.label ?? "Theme Studio";

    return (
        <div className={styles.app}>
            <a className={styles.skipLink} href="#main-content">Skip to main content</a>
            {menuOpen && <button className={styles.backdrop} aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
            <aside className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}>
                <NavLink to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
                    <img src="/logo.png" alt="A and R" />
                    <span><strong>Token Studio</strong><small>Chakra UI playground</small></span>
                    <button className={styles.closeButton} aria-label="Close navigation" onClick={(event) => { event.preventDefault(); setMenuOpen(false); }}><X size={18} /></button>
                </NavLink>
                <div className={styles.navSection}>WORKSPACE</div>
                <nav className={styles.navigation} aria-label="Main navigation">
                    {links.map(({ to, label, icon: Icon, end }) => (
                        <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                            <Icon size={18} aria-hidden="true" /><span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className={styles.sidebarBottom}>
                    <div className={styles.tipMark}>✦</div>
                    <strong>Make it yours</strong>
                    <p>Change a token and watch the whole preview update.</p>
                </div>
                <div className={styles.sidebarFooter}><span className={styles.liveDot} />Local theme saved in this browser</div>
            </aside>
            <div className={styles.workspace}>
                <header className={styles.topbar}>
                    <button className={styles.menuButton} onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
                    <div className={styles.breadcrumb}><span>Workspace</span><b>/</b><strong>{pageTitle}</strong></div>
                    <div className={styles.topActions}>
                        <span className={styles.topHint}>Changes save automatically</span>
                        <button className={styles.modeButton} onClick={toggleMode} aria-label={`Switch to ${mode === "light" ? "dark" : "light"} theme`} title={`Switch to ${mode === "light" ? "dark" : "light"} theme`}>
                            {mode === "light" ? <Moon size={17} /> : <Sun size={17} />}
                        </button>
                    </div>
                </header>
                <main className={styles.main} id="main-content" tabIndex="-1"><AppRoutes /></main>
                <footer className={styles.footer}>
                    <span>Token Studio <i>·</i> Chakra UI v3 playground</span>
                    <span>Built by <a href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Ashish Ranjan</a></span>
                </footer>
            </div>
        </div>
    );
};

export default App;
