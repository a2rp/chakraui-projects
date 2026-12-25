import { useEffect, useMemo, useState } from "react";
import { FinanceContext } from "./finance-context";
import { initialAccounts, initialBudgets, initialTransactions } from "../data/finance";

const STORAGE_KEY = "northstar-finance-demo-v1";
const initialSettings = { currency: "INR", period: "monthly", showPending: true, helpfulNotes: true };
const createInitialState = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed.accounts) && Array.isArray(parsed.transactions) && Array.isArray(parsed.budgets)) return { ...parsed, settings: { ...initialSettings, ...parsed.settings } };
        }
    } catch {
        // Continue with local sample data when storage is unavailable or invalid.
    }
    return { accounts: initialAccounts, transactions: initialTransactions, budgets: initialBudgets, settings: initialSettings };
};

const FinanceProvider = ({ children }) => {
    const [state, setState] = useState(createInitialState);

    useEffect(() => {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* The demo still works for this session. */ }
    }, [state]);

    const addTransaction = (transaction) => setState((current) => ({ ...current, transactions: [{ ...transaction, id: `txn-${Date.now()}` }, ...current.transactions] }));
    const updateTransaction = (id, updates) => setState((current) => ({ ...current, transactions: current.transactions.map((item) => item.id === id ? { ...item, ...updates } : item) }));
    const deleteTransaction = (id) => setState((current) => ({ ...current, transactions: current.transactions.filter((item) => item.id !== id) }));
    const addBudget = (budget) => setState((current) => ({ ...current, budgets: [...current.budgets, { ...budget, id: `budget-${Date.now()}` }] }));
    const updateBudget = (id, updates) => setState((current) => ({ ...current, budgets: current.budgets.map((item) => item.id === id ? { ...item, ...updates } : item) }));
    const deleteBudget = (id) => setState((current) => ({ ...current, budgets: current.budgets.filter((item) => item.id !== id) }));
    const updateAccount = (id, updates) => setState((current) => ({ ...current, accounts: current.accounts.map((item) => item.id === id ? { ...item, ...updates } : item) }));
    const addAccount = (account) => setState((current) => ({ ...current, accounts: [...current.accounts, { ...account, id: `acc-${Date.now()}` }] }));
    const updateSettings = (settings) => setState((current) => ({ ...current, settings: { ...current.settings, ...settings } }));
    const resetDemo = () => setState({ accounts: initialAccounts, transactions: initialTransactions, budgets: initialBudgets, settings: initialSettings });

    const value = useMemo(() => ({ ...state, addTransaction, updateTransaction, deleteTransaction, addBudget, updateBudget, deleteBudget, updateAccount, addAccount, updateSettings, resetDemo }), [state]);
    return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export default FinanceProvider;
