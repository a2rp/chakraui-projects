/* eslint-disable react-refresh/only-export-components -- Context exposes a provider, seeded data, and its consumer hook together. */
import { createContext, useContext, useMemo, useState } from "react";

const STORAGE_KEY = "northstar-crm-demo-v1";

export const seedCRMData = {
    customers: [
        { id: "CUS-1001", name: "Maya Chen", email: "maya.chen@example.com", company: "Acme Studio", plan: "Growth", status: "Active", joined: "2026-08-12", value: 12400, owner: "Jordan Lee", phone: "+1 415 555 0101", notes: "Primary contact for the design team." },
        { id: "CUS-1002", name: "Noah Patel", email: "noah.patel@example.com", company: "Northwind Labs", plan: "Pro", status: "Active", joined: "2026-07-03", value: 18600, owner: "Priya Shah", phone: "+1 415 555 0102", notes: "Prefers email for product updates." },
        { id: "CUS-1003", name: "Olivia Martin", email: "olivia.martin@example.com", company: "Bright Path", plan: "Starter", status: "At risk", joined: "2026-05-26", value: 4200, owner: "Jordan Lee", phone: "+1 415 555 0103", notes: "Asked for onboarding follow-up." },
        { id: "CUS-1004", name: "Ethan Brooks", email: "ethan.brooks@example.com", company: "Fieldwork Co.", plan: "Growth", status: "Active", joined: "2026-04-19", value: 9800, owner: "Sam Rivera", phone: "+1 415 555 0104", notes: "Two active workspace teams." },
        { id: "CUS-1005", name: "Ava Thompson", email: "ava.thompson@example.com", company: "Paper Plane", plan: "Pro", status: "Active", joined: "2026-03-07", value: 22100, owner: "Priya Shah", phone: "+1 415 555 0105", notes: "Renewal due next quarter." },
        { id: "CUS-1006", name: "Liam Wilson", email: "liam.wilson@example.com", company: "Cedar & Coast", plan: "Starter", status: "Inactive", joined: "2026-01-14", value: 1800, owner: "Sam Rivera", phone: "+1 415 555 0106", notes: "Account paused by request." },
        { id: "CUS-1007", name: "Isabella Garcia", email: "isabella.garcia@example.com", company: "Juniper Works", plan: "Growth", status: "Active", joined: "2025-12-18", value: 14750, owner: "Jordan Lee", phone: "+1 415 555 0107", notes: "Interested in advanced reporting." },
        { id: "CUS-1008", name: "Lucas Kim", email: "lucas.kim@example.com", company: "Orbit Supply", plan: "Pro", status: "At risk", joined: "2025-11-02", value: 16300, owner: "Priya Shah", phone: "+1 415 555 0108", notes: "Waiting on a billing clarification." },
    ],
    tickets: [
        { id: "TKT-2048", subject: "Unable to invite a teammate", customerId: "CUS-1001", priority: "High", status: "Open", category: "Account access", assignee: "Jordan Lee", createdAt: "2026-12-24T09:12:00", updatedAt: "2026-12-25T08:40:00", description: "The invitation link expires before the new teammate can accept it." },
        { id: "TKT-2047", subject: "Invoice has the wrong company name", customerId: "CUS-1002", priority: "Medium", status: "In progress", category: "Billing", assignee: "Priya Shah", createdAt: "2026-12-24T08:32:00", updatedAt: "2026-12-25T07:15:00", description: "Please update the company details on the latest invoice." },
        { id: "TKT-2046", subject: "Request for onboarding session", customerId: "CUS-1003", priority: "Low", status: "Waiting", category: "Onboarding", assignee: "Jordan Lee", createdAt: "2026-12-23T15:40:00", updatedAt: "2026-12-24T10:00:00", description: "The customer would like help setting up their first project." },
        { id: "TKT-2045", subject: "Dashboard totals do not match export", customerId: "CUS-1004", priority: "High", status: "In progress", category: "Technical", assignee: "Sam Rivera", createdAt: "2026-12-23T12:05:00", updatedAt: "2026-12-25T06:20:00", description: "A filtered dashboard total differs from the CSV export." },
        { id: "TKT-2044", subject: "How do I change the billing owner?", customerId: "CUS-1005", priority: "Low", status: "Resolved", category: "Billing", assignee: "Priya Shah", createdAt: "2026-12-22T14:20:00", updatedAt: "2026-12-23T08:52:00", description: "Need to transfer billing notifications to a new administrator." },
        { id: "TKT-2043", subject: "Workspace access after plan pause", customerId: "CUS-1006", priority: "Medium", status: "Open", category: "Account access", assignee: "Sam Rivera", createdAt: "2026-12-22T09:51:00", updatedAt: "2026-12-24T11:18:00", description: "The account owner needs read-only access to archived workspace data." },
        { id: "TKT-2042", subject: "Can I add a second reporting team?", customerId: "CUS-1007", priority: "Medium", status: "Waiting", category: "Product question", assignee: "Jordan Lee", createdAt: "2026-12-21T16:04:00", updatedAt: "2026-12-24T13:30:00", description: "Checking available team permissions before renewal." },
        { id: "TKT-2041", subject: "Charge appears twice this month", customerId: "CUS-1008", priority: "Urgent", status: "Open", category: "Billing", assignee: "Priya Shah", createdAt: "2026-12-21T10:26:00", updatedAt: "2026-12-25T08:05:00", description: "Customer sees two charges and needs a billing review." },
    ],
    activities: [
        { id: "ACT-1", text: "Priya Shah replied to invoice question", time: "Today, 8:42 AM", type: "ticket" },
        { id: "ACT-2", text: "Maya Chen was added to Growth plan", time: "Yesterday, 4:18 PM", type: "customer" },
        { id: "ACT-3", text: "Sam Rivera updated a technical ticket", time: "Yesterday, 2:06 PM", type: "ticket" },
    ],
};

const readInitialData = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed.customers) && Array.isArray(parsed.tickets)) return parsed;
        }
    } catch {
        // The demo remains usable when browser storage is blocked or malformed.
    }
    return seedCRMData;
};

const CRMContext = createContext(null);

export function CRMProvider({ children }) {
    const [data, setData] = useState(readInitialData);

    const replaceData = (next) => {
        setData((current) => {
            const updated = typeof next === "function" ? next(current) : next;
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch { /* Storage is optional. */ }
            return updated;
        });
    };

    const value = useMemo(() => ({
        ...data,
        addCustomer: (customer) => replaceData((current) => ({ ...current, customers: [{ ...customer, id: customer.id || `CUS-${Date.now()}` }, ...current.customers] })),
        updateCustomer: (id, changes) => replaceData((current) => ({ ...current, customers: current.customers.map((item) => item.id === id ? { ...item, ...changes } : item) })),
        deleteCustomer: (id) => replaceData((current) => ({ ...current, customers: current.customers.filter((item) => item.id !== id) })),
        addTicket: (ticket) => replaceData((current) => ({ ...current, tickets: [{ ...ticket, id: ticket.id || `TKT-${Date.now()}` }, ...current.tickets] })),
        updateTicket: (id, changes) => replaceData((current) => ({ ...current, tickets: current.tickets.map((item) => item.id === id ? { ...item, ...changes, updatedAt: new Date().toISOString() } : item) })),
        deleteTicket: (id) => replaceData((current) => ({ ...current, tickets: current.tickets.filter((item) => item.id !== id) })),
        resetDemoData: () => replaceData(seedCRMData),
    }), [data]);

    return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>;
}

export function useCRM() {
    const context = useContext(CRMContext);
    if (!context) throw new Error("useCRM must be used inside CRMProvider");
    return context;
}
