import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Input, Text } from "@chakra-ui/react";
import { ArrowDown, ArrowRight, ArrowUp, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import Panel from "../../components/ui/Panel";
import StatusBadge from "../../components/ui/StatusBadge";
import EmptyState from "../../components/ui/EmptyState";
import useFinance from "../../context/useFinance";
import { categories, formatMoney, formatShortDate, getAccount, getCategory } from "../../data/finance";

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = () => ({ merchant: "", type: "expense", amount: "", category: "food", accountId: "acc-checking", date: today(), note: "" });

const Transactions = () => {
    const { accounts, transactions, settings, addTransaction, updateTransaction, deleteTransaction } = useFinance();
    const [query, setQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [sort, setSort] = useState("newest");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (modalOpen && !dialog.open) dialog.showModal();
        if (!modalOpen && dialog.open) dialog.close();
    }, [modalOpen]);

    const visible = useMemo(() => transactions.filter((item) => settings.showPending !== false || item.status !== "pending").filter((item) => {
        const matchesQuery = `${item.merchant} ${item.note} ${getCategory(item.category).label}`.toLowerCase().includes(query.trim().toLowerCase());
        return matchesQuery && (typeFilter === "all" || item.type === typeFilter) && (categoryFilter === "all" || item.category === categoryFilter);
    }).toSorted((a, b) => sort === "oldest" ? a.date.localeCompare(b.date) : sort === "amount-high" ? b.amount - a.amount : sort === "amount-low" ? a.amount - b.amount : b.date.localeCompare(a.date)), [transactions, settings.showPending, query, typeFilter, categoryFilter, sort]);

    const openCreate = () => { setEditingId(null); setForm(emptyForm()); setModalOpen(true); };
    const openEdit = (item) => { setEditingId(item.id); setForm({ merchant: item.merchant, type: item.type, amount: String(item.amount), category: item.category, accountId: item.accountId, date: item.date, note: item.note || "" }); setModalOpen(true); };
    const update = (event) => {
        const { name, value } = event.target;
        setForm((current) => name === "type" ? { ...current, type: value, category: value === "income" ? "salary" : value === "transfer" ? "housing" : "food" } : { ...current, [name]: value });
    };
    const submit = (event) => {
        event.preventDefault();
        const transaction = { ...form, amount: Number(form.amount), status: editingId ? transactions.find((item) => item.id === editingId)?.status || "cleared" : "cleared" };
        if (editingId) updateTransaction(editingId, transaction);
        else addTransaction(transaction);
        setModalOpen(false);
    };
    const remove = (item) => {
        if (window.confirm(`Remove ${item.merchant} from this demo?`)) deleteTransaction(item.id);
    };
    const availableCategories = form.type === "transfer" ? categories : categories.filter((item) => item.kind === form.type);

    return <Box className="transactions-page">
        <PageHeading eyebrow="MONEY IN, MONEY OUT" title="Transactions" description="Review and organize activity across your accounts." action={<Button className="button-primary" onClick={openCreate}><Plus size={15} /> Add transaction</Button>} />
        <Panel title="All activity" description={`${visible.length} transactions`}>
            <div className="transaction-toolbar">
                <label className="transaction-search"><Search size={16} /><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search merchants or notes" aria-label="Search transactions" /></label>
                <label><span className="sr-only">Filter by type</span><select value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setCategoryFilter("all"); }} aria-label="Filter by type"><option value="all">All activity</option><option value="expense">Expenses</option><option value="income">Income</option><option value="transfer">Transfers</option></select></label>
                <label><span className="sr-only">Filter by category</span><select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.filter((item) => typeFilter === "all" || item.kind === typeFilter).map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
                <label><span className="sr-only">Sort transactions</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort transactions"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="amount-high">Largest amount</option><option value="amount-low">Smallest amount</option></select></label>
            </div>
            {visible.length ? <div className="transaction-table-wrap"><table className="transaction-table"><thead><tr><th>Date</th><th>Transaction</th><th>Account</th><th>Status</th><th className="numeric-cell">Amount</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visible.map((item) => {
                const category = getCategory(item.category);
                const account = getAccount(accounts, item.accountId);
                return <tr key={item.id}>
                    <td className="transaction-date-cell">{formatShortDate(item.date)}</td>
                    <td><div className="transaction-description"><span className="transaction-symbol" style={{ "--category-color": category.color }}>{item.type === "income" ? <ArrowDown size={15} /> : item.type === "transfer" ? <ArrowRight size={15} /> : <ArrowUp size={15} />}</span><span><strong>{item.merchant}</strong><small>{category.label}{item.note ? ` Â· ${item.note}` : ""}</small></span></div></td>
                    <td>{account?.name || "Account removed"}</td>
                    <td><StatusBadge tone={item.status === "pending" ? "warning" : "success"}>{item.status}</StatusBadge></td>
                    <td className={`numeric-cell ${item.type === "income" ? "amount-positive" : ""}`}>{item.type === "income" ? "+" : item.type === "transfer" ? "" : "âˆ’"}{formatMoney(item.amount, settings.currency)}</td>
                    <td><div className="row-actions"><Button variant="ghost" className="table-action" aria-label={`Edit ${item.merchant}`} onClick={() => openEdit(item)}><Pencil size={14} /></Button><Button variant="ghost" className="table-action danger-action" aria-label={`Delete ${item.merchant}`} onClick={() => remove(item)}><Trash2 size={14} /></Button></div></td>
                </tr>;
            })}</tbody></table></div> : <EmptyState icon={Search} title="No transactions found" description="Try changing your filters or add a transaction to the demo." action={query || typeFilter !== "all" || categoryFilter !== "all" ? "Clear filters" : undefined} onAction={() => { setQuery(""); setTypeFilter("all"); setCategoryFilter("all"); }} />}
        </Panel>
        <dialog ref={dialogRef} className="finance-dialog" aria-labelledby="transaction-dialog-title" onClose={() => setModalOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
            <form className="finance-form" onSubmit={submit}>
                <div className="dialog-heading"><div><Text className="eyebrow">ACCOUNT ACTIVITY</Text><h2 id="transaction-dialog-title">{editingId ? "Edit transaction" : "Add transaction"}</h2></div><Button type="button" variant="ghost" className="dialog-close" aria-label="Close transaction form" onClick={() => setModalOpen(false)}><X size={18} /></Button></div>
                <label>Description<Input name="merchant" required maxLength={70} value={form.merchant} onChange={update} placeholder="e.g. Neighborhood market" /></label>
                <div className="form-two-columns"><label>Type<select name="type" value={form.type} onChange={update}><option value="expense">Expense</option><option value="income">Income</option><option value="transfer">Transfer</option></select></label><label>Amount (â‚¹)<Input name="amount" type="number" min="1" step="1" required value={form.amount} onChange={update} /></label></div>
                <div className="form-two-columns"><label>Category<select name="category" value={form.category} onChange={update}>{availableCategories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><label>Account<select name="accountId" value={form.accountId} onChange={update}>{accounts.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label></div>
                <div className="form-two-columns"><label>Date<Input name="date" type="date" required value={form.date} onChange={update} /></label><label>Note (optional)<Input name="note" maxLength={100} value={form.note} onChange={update} /></label></div>
                <div className="dialog-actions"><Button type="button" className="button-secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit" className="button-primary">{editingId ? "Save changes" : "Add transaction"}</Button></div>
            </form>
        </dialog>
    </Box>;
};

export default Transactions;
