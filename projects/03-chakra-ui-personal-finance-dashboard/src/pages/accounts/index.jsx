import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Input, Text } from "@chakra-ui/react";
import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Landmark, Pencil, Plus, Wallet, X } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import MetricCard from "../../components/ui/MetricCard";
import Panel from "../../components/ui/Panel";
import StatusBadge from "../../components/ui/StatusBadge";
import useFinance from "../../context/useFinance";
import { formatMoney } from "../../data/finance";

const blankAccount = () => ({ name: "", institution: "", type: "checking", balance: "", accountNumber: "â€¢â€¢ 0000", color: "green" });

const Accounts = () => {
    const { accounts, settings, addAccount, updateAccount, addTransaction } = useFinance();
    const [accountOpen, setAccountOpen] = useState(false);
    const [transferOpen, setTransferOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [accountForm, setAccountForm] = useState(blankAccount);
    const [transfer, setTransfer] = useState({ from: "", to: "", amount: "", date: new Date().toISOString().slice(0, 10) });
    const accountDialog = useRef(null);
    const transferDialog = useRef(null);

    useEffect(() => {
        const dialog = accountDialog.current;
        if (!dialog) return;
        if (accountOpen && !dialog.open) dialog.showModal();
        if (!accountOpen && dialog.open) dialog.close();
    }, [accountOpen]);
    useEffect(() => {
        const dialog = transferDialog.current;
        if (!dialog) return;
        if (transferOpen && !dialog.open) dialog.showModal();
        if (!transferOpen && dialog.open) dialog.close();
    }, [transferOpen]);

    const assets = useMemo(() => accounts.filter((item) => item.type !== "credit").reduce((total, item) => total + item.balance, 0), [accounts]);
    const debt = accounts.filter((item) => item.type === "credit").reduce((total, item) => total + item.balance, 0);
    const cashAccounts = accounts.filter((item) => ["checking", "savings"].includes(item.type));
    const openCreate = () => { setEditingId(null); setAccountForm(blankAccount()); setAccountOpen(true); };
    const openEdit = (account) => { setEditingId(account.id); setAccountForm({ name: account.name, institution: account.institution, type: account.type, balance: String(account.balance), accountNumber: account.accountNumber, color: account.color }); setAccountOpen(true); };
    const saveAccount = (event) => {
        event.preventDefault();
        const next = { ...accountForm, balance: Number(accountForm.balance) };
        if (editingId) updateAccount(editingId, next); else addAccount(next);
        setAccountOpen(false);
    };
    const openMoveMoney = () => {
        const from = cashAccounts[0]?.id || "";
        const to = cashAccounts.find((item) => item.id !== from)?.id || "";
        setTransfer({ from, to, amount: "", date: new Date().toISOString().slice(0, 10) });
        setTransferOpen(true);
    };
    const submitTransfer = (event) => {
        event.preventDefault();
        const amount = Number(transfer.amount);
        const source = accounts.find((item) => item.id === transfer.from);
        const destination = accounts.find((item) => item.id === transfer.to);
        if (!source || !destination || source.id === destination.id || amount <= 0 || amount > source.balance) return;
        updateAccount(source.id, { balance: source.balance - amount });
        updateAccount(destination.id, { balance: destination.balance + amount });
        addTransaction({ id: `transfer-${Date.now()}`, merchant: `Transfer to ${destination.name}`, category: "housing", type: "transfer", amount, accountId: source.id, date: transfer.date, note: `Moved to ${destination.name}`, status: "cleared" });
        setTransferOpen(false);
    };

    return <Box className="accounts-page">
        <PageHeading eyebrow="CONNECTED IN ONE PLACE" title="Accounts" description="Keep an eye on balances across the places you save, spend, and invest." action={<><Button className="button-secondary" onClick={openMoveMoney} disabled={cashAccounts.length < 2}><ArrowLeftRight size={15} /> Move money</Button><Button className="button-primary" onClick={openCreate}><Plus size={15} /> Add account</Button></>} />
        <div className="metric-grid account-metrics">
            <MetricCard label="Assets" value={formatMoney(assets, settings.currency)} note={settings.helpfulNotes ? "Across cash and investments" : undefined} icon={Wallet} />
            <MetricCard label="Credit balance" value={formatMoney(debt, settings.currency)} note={settings.helpfulNotes ? "Current amount owed" : undefined} icon={ArrowUpRight} tone="amber" />
            <MetricCard label="Net worth" value={formatMoney(assets - debt, settings.currency)} note={settings.helpfulNotes ? "Assets minus credit balance" : undefined} icon={ArrowDownLeft} tone="blue" />
            <MetricCard label="Accounts" value={String(accounts.length)} note={`${cashAccounts.length} available for transfers`} icon={Landmark} tone="violet" />
        </div>
        <Panel title="Your accounts" description={settings.helpfulNotes ? `Balances shown in ${settings.currency}` : undefined} className="accounts-panel">
            {accounts.length ? <div className="account-card-grid">{accounts.map((account) => <article className="account-card" key={account.id}>
                <div className="account-card-head"><span className={`account-icon ${account.color}`}><Landmark size={18} /></span><StatusBadge tone={account.type === "credit" ? "warning" : "success"}>{account.type}</StatusBadge><Button variant="ghost" className="table-action" aria-label={`Edit ${account.name}`} onClick={() => openEdit(account)}><Pencil size={14} /></Button></div>
                <Text className="account-institution">{account.institution} {account.accountNumber}</Text>
                <Text className="account-name">{account.name}</Text>
                <Text className="account-balance">{formatMoney(account.balance, settings.currency)}</Text>
                <Text className="account-updated">Updated {account.updatedAt || "just now"}</Text>
            </article>)}</div> : <div className="budget-empty"><Text>No accounts added yet.</Text><Button className="button-primary" onClick={openCreate}>Add your first account</Button></div>}
        </Panel>
        <dialog ref={accountDialog} className="finance-dialog" aria-labelledby="account-dialog-title" onClose={() => setAccountOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setAccountOpen(false); }}>
            <form className="finance-form" onSubmit={saveAccount}>
                <div className="dialog-heading"><div><Text className="eyebrow">ACCOUNT DETAILS</Text><h2 id="account-dialog-title">{editingId ? "Edit account" : "Add account"}</h2></div><Button type="button" variant="ghost" className="dialog-close" aria-label="Close account form" onClick={() => setAccountOpen(false)}><X size={18} /></Button></div>
                <label>Account name<Input required maxLength={50} value={accountForm.name} onChange={(event) => setAccountForm((current) => ({ ...current, name: event.target.value }))} placeholder="e.g. Travel savings" /></label>
                <div className="form-two-columns"><label>Institution<Input required maxLength={50} value={accountForm.institution} onChange={(event) => setAccountForm((current) => ({ ...current, institution: event.target.value }))} placeholder="Bank or provider" /></label><label>Type<select value={accountForm.type} onChange={(event) => setAccountForm((current) => ({ ...current, type: event.target.value }))}><option value="checking">Checking</option><option value="savings">Savings</option><option value="investment">Investment</option><option value="credit">Credit</option></select></label></div>
                <label>Current balance (â‚¹)<Input required type="number" min="0" step="1" value={accountForm.balance} onChange={(event) => setAccountForm((current) => ({ ...current, balance: event.target.value }))} /></label>
                <div className="dialog-actions"><Button type="button" className="button-secondary" onClick={() => setAccountOpen(false)}>Cancel</Button><Button type="submit" className="button-primary">{editingId ? "Save changes" : "Add account"}</Button></div>
            </form>
        </dialog>
        <dialog ref={transferDialog} className="finance-dialog" aria-labelledby="transfer-dialog-title" onClose={() => setTransferOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setTransferOpen(false); }}>
            <form className="finance-form" onSubmit={submitTransfer}>
                <div className="dialog-heading"><div><Text className="eyebrow">DEMO TRANSFER</Text><h2 id="transfer-dialog-title">Move money</h2></div><Button type="button" variant="ghost" className="dialog-close" aria-label="Close transfer form" onClick={() => setTransferOpen(false)}><X size={18} /></Button></div>
                <label>From<select required value={transfer.from} onChange={(event) => setTransfer((current) => ({ ...current, from: event.target.value, to: current.to === event.target.value ? cashAccounts.find((item) => item.id !== event.target.value)?.id || "" : current.to }))}>{cashAccounts.map((item) => <option key={item.id} value={item.id}>{item.name} Â· {formatMoney(item.balance, settings.currency)}</option>)}</select></label>
                <label>To<select required value={transfer.to} onChange={(event) => setTransfer((current) => ({ ...current, to: event.target.value }))}>{cashAccounts.filter((item) => item.id !== transfer.from).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
                <div className="form-two-columns"><label>Amount (â‚¹)<Input required type="number" min="1" max={accounts.find((item) => item.id === transfer.from)?.balance || 0} step="1" value={transfer.amount} onChange={(event) => setTransfer((current) => ({ ...current, amount: event.target.value }))} /></label><label>Date<Input required type="date" value={transfer.date} onChange={(event) => setTransfer((current) => ({ ...current, date: event.target.value }))} /></label></div>
                <div className="dialog-actions"><Button type="button" className="button-secondary" onClick={() => setTransferOpen(false)}>Cancel</Button><Button type="submit" className="button-primary">Transfer funds</Button></div>
            </form>
        </dialog>
    </Box>;
};

export default Accounts;
