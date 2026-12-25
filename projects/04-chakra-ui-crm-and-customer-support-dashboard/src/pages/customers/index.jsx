import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Input } from "@chakra-ui/react";
import { TbSearch, TbPlus, TbPencil, TbTrash, TbArrowUpRight, TbX } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const emptyForm = { name: "", email: "", company: "", plan: "Starter", status: "Active", owner: "Jordan Lee", phone: "", notes: "", value: 0 };

const Customers = () => {
    const { customers, addCustomer, updateCustomer, deleteCustomer } = useCRM();
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("All customers");
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [dialogOpen, setDialogOpen] = useState(false);

    const filtered = useMemo(() => customers.filter((customer) => {
        const text = `${customer.id} ${customer.name} ${customer.email} ${customer.company}`.toLowerCase();
        return text.includes(query.trim().toLowerCase()) && (filter === "All customers" || customer.status === filter);
    }), [customers, filter, query]);

    const openNew = () => { setEditing(null); setForm(emptyForm); setError(""); setDialogOpen(true); };
    const openEdit = (customer) => { setEditing(customer.id); setForm({ ...emptyForm, ...customer }); setError(""); setDialogOpen(true); };
    const closeDialog = () => setDialogOpen(false);
    const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

    const save = (event) => {
        event.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
            setError("Name, email, and company are required.");
            return;
        }
        const normalized = { ...form, name: form.name.trim(), email: form.email.trim(), company: form.company.trim(), value: Number(form.value) || 0 };
        if (editing) updateCustomer(editing, normalized);
        else addCustomer({ ...normalized, joined: new Date().toISOString().slice(0, 10) });
        closeDialog();
    };

    const remove = (customer) => {
        if (window.confirm(`Delete ${customer.name} from this demo workspace?`)) deleteCustomer(customer.id);
    };

    return (
        <section className={styles.page}>
            <div className={styles.heading}>
                <div><p className={styles.eyebrow}>WORKSPACE / CUSTOMERS</p><h1>Customers</h1><p className={styles.subtitle}>Manage customer profiles, account health, and ownership.</p></div>
                <Button colorPalette="blue" onClick={openNew}><TbPlus aria-hidden="true" /> Add customer</Button>
            </div>

            <section className={styles.panel}>
                <div className={styles.toolbar}>
                    <label className={styles.search}><TbSearch aria-hidden="true" /><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search customers, company, or email" aria-label="Search customers" /></label>
                    <div className={styles.filters} aria-label="Filter customers">
                        {["All customers", "Active", "At risk", "Inactive"].map((item) => <button key={item} type="button" className={filter === item ? styles.selected : ""} onClick={() => setFilter(item)}>{item}</button>)}
                    </div>
                </div>
                <div className={styles.tableWrap}>
                    <table>
                        <thead><tr><th>Customer</th><th>Company</th><th>Plan</th><th>Status</th><th>Lifetime value</th><th>Owner</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead>
                        <tbody>
                            {filtered.map((customer) => <tr key={customer.id}>
                                <td><div className={styles.customerCell}><span className={styles.avatar}>{customer.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><div><strong>{customer.name}</strong><span>{customer.email}</span></div></div></td>
                                <td>{customer.company}</td><td>{customer.plan}</td>
                                <td><span className={`${styles.status} ${styles[customer.status.toLowerCase().replaceAll(" ", "-")]}`}>{customer.status}</span></td>
                                <td>${Number(customer.value || 0).toLocaleString()}</td><td>{customer.owner}</td>
                                <td><div className={styles.rowActions}><button type="button" aria-label={`Edit ${customer.name}`} title="Edit customer" onClick={() => openEdit(customer)}><TbPencil /></button><button type="button" aria-label={`Delete ${customer.name}`} title="Delete customer" onClick={() => remove(customer)}><TbTrash /></button><Link to={`/customers/${customer.id}`} aria-label={`View ${customer.name}`} title="Customer details"><TbArrowUpRight /></Link></div></td>
                            </tr>)}
                            {filtered.length === 0 && <tr><td colSpan="7"><div className={styles.empty}><TbSearch aria-hidden="true" /><strong>No customers found</strong><span>Try another search or status filter.</span></div></td></tr>}
                        </tbody>
                    </table>
                </div>
                <div className={styles.tableFooter}>Showing <strong>{filtered.length}</strong> of <strong>{customers.length}</strong> customers <span>Demo data is stored in this browser</span></div>
            </section>

            {dialogOpen && <div className={styles.modalLayer} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(); }}>
                <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="customer-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") closeDialog(); }}>
                    <div className={styles.dialogHeading}><div><h2 id="customer-dialog-title">{editing ? "Edit customer" : "Add customer"}</h2><p>Customer details stay in this browser demo.</p></div><button type="button" className={styles.close} aria-label="Close dialog" onClick={closeDialog}><TbX /></button></div>
                    <form onSubmit={save}>
                        <div className={styles.formGrid}>
                            <label>Name *<Input name="name" value={form.name} onChange={change} autoFocus /></label>
                            <label>Email *<Input name="email" type="email" value={form.email} onChange={change} /></label>
                            <label>Company *<Input name="company" value={form.company} onChange={change} /></label>
                            <label>Phone<Input name="phone" value={form.phone} onChange={change} /></label>
                            <label>Plan<select name="plan" value={form.plan} onChange={change}><option>Starter</option><option>Growth</option><option>Pro</option></select></label>
                            <label>Status<select name="status" value={form.status} onChange={change}><option>Active</option><option>At risk</option><option>Inactive</option></select></label>
                            <label>Account owner<Input name="owner" value={form.owner} onChange={change} /></label>
                            <label>Lifetime value ($)<Input name="value" type="number" min="0" value={form.value} onChange={change} /></label>
                        </div>
                        {error && <p className={styles.error} role="alert">{error}</p>}
                        <div className={styles.dialogActions}><Button variant="outline" type="button" onClick={closeDialog}>Cancel</Button><Button colorPalette="blue" type="submit">{editing ? "Save changes" : "Create customer"}</Button></div>
                    </form>
                </section>
            </div>}
        </section>
    );
};

export default Customers;
