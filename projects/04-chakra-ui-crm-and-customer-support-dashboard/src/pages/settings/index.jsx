import { useState } from "react";
import { Button } from "@chakra-ui/react";
import { TbBuilding, TbDatabase, TbPalette, TbRefresh } from "react-icons/tb";

import ThemeToggle from "../../components/themeToggle";
import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const Settings = () => {
    const { customers, tickets, resetDemoData } = useCRM();
    const [notice, setNotice] = useState("");
    const reset = () => {
        if (!window.confirm("Restore all sample customers and tickets? Your local changes will be replaced.")) return;
        resetDemoData();
        setNotice("Demo customers and tickets have been restored.");
    };

    return (
        <section className={styles.page}>
            <div className={styles.heading}><div><p className={styles.eyebrow}>WORKSPACE / SETTINGS</p><h1>Settings</h1><p className={styles.subtitle}>Workspace preferences and local demo data.</p></div></div>
            <div className={styles.stack}>
                <section className={styles.card}>
                    <div className={styles.cardHeading}><span className={`${styles.icon} ${styles.blue}`}><TbBuilding aria-hidden="true" /></span><div><h2>Workspace</h2><p>Basic details for this CRM demo.</p></div></div>
                    <div className={styles.details}><div><span>Workspace name</span><strong>Northstar Support</strong></div><div><span>Workspace owner</span><strong>Ashish Ranjan</strong></div><div><span>Application mode</span><strong>Frontend demo · Local browser data</strong></div></div>
                </section>
                <section className={styles.card}>
                    <div className={styles.cardHeading}><span className={`${styles.icon} ${styles.purple}`}><TbPalette aria-hidden="true" /></span><div><h2>Appearance</h2><p>Choose the color theme for this workspace.</p></div></div>
                    <div className={styles.preference}><div><strong>Dark theme</strong><span>Theme choice is remembered on this device.</span></div><ThemeToggle /></div>
                </section>
                <section className={styles.card}>
                    <div className={styles.cardHeading}><span className={`${styles.icon} ${styles.green}`}><TbDatabase aria-hidden="true" /></span><div><h2>Demo data</h2><p>Changes are saved locally in this browser only.</p></div></div>
                    <div className={styles.dataSummary}><div><strong>{customers.length}</strong><span>customers</span></div><div><strong>{tickets.length}</strong><span>support tickets</span></div><div><strong>Browser storage</strong><span>data location</span></div></div>
                    <div className={styles.resetRow}><div><strong>Restore sample records</strong><span>Replaces local edits with the original Northstar sample data.</span></div><Button variant="outline" colorPalette="red" onClick={reset}><TbRefresh aria-hidden="true" /> Reset demo data</Button></div>
                    {notice && <p className={styles.notice} role="status">{notice}</p>}
                </section>
            </div>
        </section>
    );
};

export default Settings;
