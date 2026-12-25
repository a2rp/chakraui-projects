import { useEffect, useRef, useState } from "react";
import { Box, Button, Flex, Input, Text } from "@chakra-ui/react";
import { Bell, Check, Database, RotateCcw, ShieldCheck, X } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import Panel from "../../components/ui/Panel";
import StatusBadge from "../../components/ui/StatusBadge";
import useFinance from "../../context/useFinance";

const Settings = () => {
    const { settings, updateSettings, resetDemo } = useFinance();
    const [resetOpen, setResetOpen] = useState(false);
    const [notice, setNotice] = useState("");
    const dialogRef = useRef(null);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (resetOpen && !dialog.open) dialog.showModal();
        if (!resetOpen && dialog.open) dialog.close();
    }, [resetOpen]);
    const save = (key, value) => {
        updateSettings({ [key]: value });
        setNotice("Your preference is saved in this browser.");
        window.setTimeout(() => setNotice(""), 2200);
    };
    const confirmReset = () => {
        resetDemo();
        setResetOpen(false);
        setNotice("Demo data has been restored to its starting values.");
        window.setTimeout(() => setNotice(""), 3000);
    };

    return <Box className="settings-page">
        <PageHeading eyebrow="MAKE IT YOURS" title="Settings" description="Choose how your Northstar Finance workspace behaves." />
        {notice && <Text className="settings-notice" role="status"><Check size={15} /> {notice}</Text>}
        <div className="settings-layout">
            <div className="settings-main-column">
                <Panel title="Regional preferences" description="Set the way money and reporting periods appear">
                    <div className="settings-options">
                        <label className="setting-row"><span><strong>Display currency</strong><small>Used for balances, transactions, and reports</small></span><select value={settings.currency || "INR"} onChange={(event) => save("currency", event.target.value)} aria-label="Display currency"><option value="INR">Indian rupee · INR</option><option value="USD">US dollar · USD</option><option value="EUR">Euro · EUR</option><option value="GBP">Pound sterling · GBP</option></select></label>
                        <label className="setting-row"><span><strong>Default reporting period</strong><small>Starting range for charts and reports</small></span><select value={settings.period || "monthly"} onChange={(event) => save("period", event.target.value)} aria-label="Default reporting period"><option value="monthly">Last 3 months</option><option value="yearly">Last 12 months</option></select></label>
                    </div>
                </Panel>
                <Panel title="Workspace preferences" description="Small choices for your day-to-day review">
                    <div className="settings-options">
                        <label className="setting-row"><span className="setting-icon"><Bell size={17} /></span><span className="setting-copy"><strong>Show pending activity</strong><small>Keep pending transactions visible in lists</small></span><input type="checkbox" checked={settings.showPending !== false} onChange={(event) => save("showPending", event.target.checked)} /></label>
                        <label className="setting-row"><span className="setting-icon"><ShieldCheck size={17} /></span><span className="setting-copy"><strong>Include helpful notes</strong><small>Show short explanations beside finance summaries</small></span><input type="checkbox" checked={settings.helpfulNotes !== false} onChange={(event) => save("helpfulNotes", event.target.checked)} /></label>
                    </div>
                    <Flex className="setting-saved-line" align="center" gap={6}><Check size={13} /><Text>Preferences save automatically on this device.</Text></Flex>
                </Panel>
            </div>
            <div className="settings-side-column">
                <Panel title="Your profile" description="This is a local demo profile">
                    <div className="settings-profile"><span className="settings-avatar">AR</span><span><strong>Ashish Ranjan</strong><small>Personal workspace</small></span></div>
                    <label className="profile-field">Display name<Input value="Ashish Ranjan" readOnly aria-label="Display name" /></label>
                    <StatusBadge tone="neutral">Demo profile</StatusBadge>
                </Panel>
                <Panel title="Demo data" description="Your information stays in this browser">
                    <div className="demo-data-note"><Database size={17} /><Text>Accounts, budgets, and sample transactions are stored in localStorage. Nothing is sent to a bank or server.</Text></div>
                    <Button className="reset-demo-button" onClick={() => setResetOpen(true)}><RotateCcw size={15} /> Reset demo data</Button>
                </Panel>
            </div>
        </div>
        <dialog ref={dialogRef} className="finance-dialog" aria-labelledby="reset-dialog-title" onClose={() => setResetOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setResetOpen(false); }}>
            <div className="finance-form"><div className="dialog-heading"><div><Text className="eyebrow">START FRESH</Text><h2 id="reset-dialog-title">Reset demo data?</h2></div><Button type="button" variant="ghost" className="dialog-close" aria-label="Close reset dialog" onClick={() => setResetOpen(false)}><X size={18} /></Button></div><Text className="reset-dialog-copy">This restores sample accounts, transactions, and budgets. Your theme selection stays as it is.</Text><div className="dialog-actions"><Button className="button-secondary" onClick={() => setResetOpen(false)}>Keep my data</Button><Button className="button-primary" onClick={confirmReset}>Reset demo</Button></div></div>
        </dialog>
    </Box>;
};

export default Settings;
