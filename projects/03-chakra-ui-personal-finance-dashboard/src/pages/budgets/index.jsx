import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Flex, Input, Text } from "@chakra-ui/react";
import { AlertTriangle, CircleDollarSign, Pencil, Plus, Trash2, Wallet, X } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import MetricCard from "../../components/ui/MetricCard";
import Panel from "../../components/ui/Panel";
import StatusBadge from "../../components/ui/StatusBadge";
import useFinance from "../../context/useFinance";
import { DEMO_MONTH, categories, formatMoney, getCategory } from "../../data/finance";

const emptyForm = () => ({ category: "food", limit: "10000" });

const Budgets = () => {
    const { budgets, transactions, settings, addBudget, updateBudget, deleteBudget } = useFinance();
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

    const budgetRows = useMemo(() => budgets.map((budget) => {
        const category = getCategory(budget.category);
        const spent = transactions.filter((item) => item.date.startsWith(DEMO_MONTH) && item.type === "expense" && item.category === budget.category).reduce((total, item) => total + item.amount, 0);
        const percent = budget.limit > 0 ? Math.round((spent / budget.limit) * 100) : 0;
        return { ...budget, categoryInfo: category, spent, percent, remaining: Math.max(0, budget.limit - spent) };
    }).sort((a, b) => b.percent - a.percent), [budgets, transactions]);
    const planned = budgetRows.reduce((total, item) => total + item.limit, 0);
    const spent = budgetRows.reduce((total, item) => total + item.spent, 0);
    const nearLimit = budgetRows.filter((item) => item.percent >= 85).length;
    const availableCategories = categories.filter((item) => item.kind === "expense" && !budgets.some((budget) => budget.category === item.id && budget.id !== editingId));

    const openCreate = () => { setEditingId(null); setForm({ category: availableCategories[0]?.id || "food", limit: "10000" }); setModalOpen(true); };
    const openEdit = (budget) => { setEditingId(budget.id); setForm({ category: budget.category, limit: String(budget.limit) }); setModalOpen(true); };
    const submit = (event) => {
        event.preventDefault();
        const updates = { category: form.category, limit: Number(form.limit) };
        if (editingId) updateBudget(editingId, updates);
        else addBudget(updates);
        setModalOpen(false);
    };
    const remove = (budget) => { if (window.confirm(`Remove the ${getCategory(budget.category).label} budget?`)) deleteBudget(budget.id); };

    return <Box className="budgets-page">
        <PageHeading eyebrow="PLAN WITH ROOM TO BREATHE" title="Budgets" description="Set a comfortable limit, then keep an eye on how the month is going." action={<Button className="button-primary" onClick={openCreate} disabled={availableCategories.length === 0}><Plus size={15} /> New budget</Button>} />
        <div className="metric-grid budget-metrics">
            <MetricCard label="Planned this month" value={formatMoney(planned, settings.currency)} note={settings.helpfulNotes ? `${budgets.length} category budgets` : undefined} icon={Wallet} />
            <MetricCard label="Spent so far" value={formatMoney(spent, settings.currency)} note={settings.helpfulNotes ? `${planned ? Math.round((spent / planned) * 100) : 0}% of planned amount` : undefined} icon={CircleDollarSign} tone="blue" />
            <MetricCard label="Still available" value={formatMoney(Math.max(0, planned - spent), settings.currency)} note={settings.helpfulNotes ? "Across your budgets" : undefined} icon={Wallet} tone="violet" />
            <MetricCard label="Near limit" value={String(nearLimit)} note="At 85% or more" icon={AlertTriangle} tone="amber" />
        </div>
        <Panel title="December plan" description={settings.helpfulNotes ? "Your category limits compared with recorded spending" : undefined} className="budget-panel">
            {budgetRows.length ? <div className="budget-list">{budgetRows.map((budget) => <article className="budget-card" key={budget.id}>
                <div className="budget-card-head"><span className="budget-category-icon" style={{ "--category-color": budget.categoryInfo.color }}>{budget.categoryInfo.label.slice(0, 1)}</span><div className="budget-card-name"><strong>{budget.categoryInfo.label}</strong><small>{formatMoney(budget.remaining, settings.currency)} remaining</small></div><div className="budget-card-total"><strong>{formatMoney(budget.spent, settings.currency)}</strong><small>of {formatMoney(budget.limit, settings.currency)}</small></div><div className="budget-card-actions"><Button variant="ghost" className="table-action" aria-label={`Edit ${budget.categoryInfo.label} budget`} onClick={() => openEdit(budget)}><Pencil size={14} /></Button><Button variant="ghost" className="table-action danger-action" aria-label={`Delete ${budget.categoryInfo.label} budget`} onClick={() => remove(budget)}><Trash2 size={14} /></Button></div></div>
                <div className="budget-large-track"><span className={budget.percent >= 100 ? "over-limit" : budget.percent >= 85 ? "near-limit" : ""} style={{ width: `${Math.min(100, budget.percent)}%`, "--category-color": budget.categoryInfo.color }} /></div>
                <Flex justify="space-between" align="center" gap={3}><Text>{budget.percent}% used</Text>{budget.percent >= 100 ? <StatusBadge tone="danger">Over budget</StatusBadge> : budget.percent >= 85 ? <StatusBadge tone="warning">Near limit</StatusBadge> : <StatusBadge tone="success">On track</StatusBadge>}</Flex>
            </article>)}</div> : <div className="budget-empty"><Text>No budgets yet. Add a category budget to start planning.</Text><Button className="button-secondary" onClick={openCreate}><Plus size={14} /> Create a budget</Button></div>}
        </Panel>
        <dialog ref={dialogRef} className="finance-dialog" aria-labelledby="budget-dialog-title" onClose={() => setModalOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
            <form className="finance-form" onSubmit={submit}>
                <div className="dialog-heading"><div><Text className="eyebrow">MONTHLY PLAN</Text><h2 id="budget-dialog-title">{editingId ? "Edit budget" : "Create budget"}</h2></div><Button type="button" variant="ghost" className="dialog-close" aria-label="Close budget form" onClick={() => setModalOpen(false)}><X size={18} /></Button></div>
                <label>Category<select required value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}>{availableCategories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
                <label>Monthly limit (₹)<Input type="number" min="1" step="1" required value={form.limit} onChange={(event) => setForm((current) => ({ ...current, limit: event.target.value }))} /></label>
                <div className="dialog-actions"><Button type="button" className="button-secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit" className="button-primary">{editingId ? "Save changes" : "Create budget"}</Button></div>
            </form>
        </dialog>
    </Box>;
};

export default Budgets;
