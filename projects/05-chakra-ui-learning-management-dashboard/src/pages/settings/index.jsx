import { useState } from "react";
import { Box, Button, Heading, Input, Text } from "@chakra-ui/react";
import { Bell, Check, RotateCcw, Settings2, UserRound } from "lucide-react";
import ThemeToggle from "../../components/themeToggle";
import { useLearning } from "../../context/useLearning";
import styles from "./styles.module.css";

const readPreferences = () => {
    try {
        const saved = localStorage.getItem("northstar-academy-preferences");
        return saved ? JSON.parse(saved) : { name: "Ashish Ranjan", email: "ashish@example.com", courseUpdates: true, weeklySummary: false };
    } catch {
        return { name: "Ashish Ranjan", email: "ashish@example.com", courseUpdates: true, weeklySummary: false };
    }
};

const Settings = () => {
    const { resetData } = useLearning();
    const [preferences, setPreferences] = useState(readPreferences);
    const [saved, setSaved] = useState(false);
    const update = (key, value) => { setPreferences((current) => ({ ...current, [key]: value })); setSaved(false); };
    const save = (event) => {
        event.preventDefault();
        try { localStorage.setItem("northstar-academy-preferences", JSON.stringify(preferences)); } catch { /* preference controls remain usable */ }
        setSaved(true);
    };
    const reset = () => {
        if (!window.confirm("Reset courses and students to the original demo data? This only changes data saved in this browser.")) return;
        resetData();
    };

    return <section className={styles.page}>
        <div className={styles.heading}><div><Text className={styles.eyebrow}>WORKSPACE</Text><Heading size="xl">Settings</Heading><Text className={styles.subheading}>Manage your local demo preferences.</Text></div></div>
        <form onSubmit={save} className={styles.layout}>
            <div className={styles.mainColumn}>
                <Box className={styles.panel}>
                    <div className={styles.panelHead}><span className={styles.panelIcon}><UserRound size={18} /></span><div><Heading size="md">Profile</Heading><Text>Personal details shown in the workspace.</Text></div></div>
                    <div className={styles.fields}><label>Display name<Input required maxLength={70} value={preferences.name} onChange={(event) => update("name", event.target.value)} /></label><label>Email address<Input type="email" required value={preferences.email} onChange={(event) => update("email", event.target.value)} /></label></div>
                </Box>
                <Box className={styles.panel}>
                    <div className={styles.panelHead}><span className={styles.panelIcon}><Bell size={18} /></span><div><Heading size="md">Notifications</Heading><Text>Choose which demo reminders are enabled.</Text></div></div>
                    <label className={styles.preference}><span><strong>Course updates</strong><small>Receive a local reminder when course content changes.</small></span><input type="checkbox" checked={preferences.courseUpdates} onChange={(event) => update("courseUpdates", event.target.checked)} /></label>
                    <label className={styles.preference}><span><strong>Weekly learning summary</strong><small>Show a weekly progress summary in this demo workspace.</small></span><input type="checkbox" checked={preferences.weeklySummary} onChange={(event) => update("weeklySummary", event.target.checked)} /></label>
                </Box>
                <div className={styles.saveRow}><span>{saved && <><Check size={15} /> Preferences saved in this browser</>}</span><Button type="submit" size="sm" colorPalette="blue">Save preferences</Button></div>
            </div>
            <div className={styles.sideColumn}>
                <Box className={styles.panel}>
                    <div className={styles.panelHead}><span className={styles.panelIcon}><Settings2 size={18} /></span><div><Heading size="md">Appearance</Heading><Text>Switch the dashboard color theme.</Text></div></div>
                    <div className={styles.appearance}><span>Dark theme</span><ThemeToggle /></div>
                </Box>
                <Box className={styles.panel}>
                    <div className={styles.panelHead}><span className={styles.panelIcon}><RotateCcw size={18} /></span><div><Heading size="md">Demo workspace data</Heading><Text>Course and student records are saved only in this browser.</Text></div></div>
                    <Button className={styles.resetButton} type="button" variant="outline" colorPalette="red" size="sm" onClick={reset}><RotateCcw size={15} /> Reset demo data</Button>
                </Box>
            </div>
        </form>
    </section>;
};

export default Settings;
