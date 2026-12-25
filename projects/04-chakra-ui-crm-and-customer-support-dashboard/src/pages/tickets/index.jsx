import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Input } from "@chakra-ui/react";
import { TbSearch, TbMessageCircle, TbFilter, TbArrowUpRight, TbPlus, TbX } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const statusOrder = ["All", "Open", "In progress", "Waiting", "Resolved"];
const statusClass = (value) => styles[value.toLowerCase().replaceAll(" ", "-")];

const Tickets = () => {
    const { tickets, customers, addTicket } = useCRM();
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const [priority, setPriority] = useState("All priorities");
    const [assignee, setAssignee] = useState("All teammates");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [form, setForm] = useState({ subject: "", customerId: "", priority: "Medium", category: "Product question", assignee: "Jordan Lee", description: "" });
    const [error, setError] = useState("");
    const customerName = (id) => customers.find((customer) => customer.id === id)?.name || "Unknown customer";
    const assignees = [...new Set(tickets.map((ticket) => ticket.assignee).filter(Boolean))];

    const filtered = useMemo(() => tickets.filter((ticket) => {
        const customer = customers.find((item) => item.id === ticket.customerId);
        const searchText = `${ticket.id} ${ticket.subject} ${ticket.category} ${customer?.name || ""} ${customer?.company || ""}`.toLowerCase();
        return searchText.includes(query.trim().toLowerCase()) && (status === "All" || ticket.status === status) && (priority === "All priorities" || ticket.priority === priority) && (assignee === "All teammates" || ticket.assignee === assignee);
    }).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)), [assignee, customers, priority, query, status, tickets]);

    const countFor = (item) => item === "All" ? tickets.length : tickets.filter((ticket) => ticket.status === item).length;
    const changeForm = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    const createTicket = (event) => {
        event.preventDefault();
        if (!form.subject.trim() || !form.customerId) { setError("Add a subject and choose a customer."); return; }
        const now = new Date().toISOString();
        addTicket({ ...form, subject: form.subject.trim(), status: "Open", createdAt: now, updatedAt: now });
        setDialogOpen(false);
        setForm({ subject: "", customerId: "", priority: "Medium", category: "Product question", assignee: "Jordan Lee", description: "" });
        setError("");
    };

    return (
        <section className={styles.page}>
            <div className={styles.heading}><div><p className={styles.eyebrow}>WORKSPACE / SUPPORT</p><h1>Support tickets</h1><p className={styles.subtitle}>Keep customer questions moving toward a clear answer.</p></div><div className={styles.headingActions}><div className={styles.total}><TbMessageCircle aria-hidden="true" /><strong>{tickets.length}</strong><span>tickets</span></div><Button colorPalette="blue" onClick={() => setDialogOpen(true)}><TbPlus aria-hidden="true" /> New ticket</Button></div></div>
            <section className={styles.panel}>
                <div className={styles.statusTabs} role="tablist" aria-label="Ticket status">
                    {statusOrder.map((item) => <button key={item} type="button" role="tab" aria-selected={status === item} className={status === item ? styles.selected : ""} onClick={() => setStatus(item)}>{item}<span>{countFor(item)}</span></button>)}
                </div>
                <div className={styles.filters}>
                    <label className={styles.search}><TbSearch aria-hidden="true" /><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search subject, customer, or ticket ID" aria-label="Search tickets" /></label>
                    <label className={styles.select}><TbFilter aria-hidden="true" /><select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority"><option>All priorities</option><option>Urgent</option><option>High</option><option>Medium</option><option>Low</option></select></label>
                    <select className={styles.assignee} value={assignee} onChange={(event) => setAssignee(event.target.value)} aria-label="Filter by teammate"><option>All teammates</option>{assignees.map((name) => <option key={name}>{name}</option>)}</select>
                </div>
                <div className={styles.tableWrap}><table><thead><tr><th>Ticket</th><th>Customer</th><th>Category</th><th>Priority</th><th>Status</th><th>Assignee</th><th>Updated</th><th></th></tr></thead>
                    <tbody>{filtered.map((ticket) => <tr key={ticket.id}>
                        <td><div className={styles.ticketCell}><span className={styles.ticketIcon}><TbMessageCircle aria-hidden="true" /></span><div><Link to={`/tickets/${ticket.id}`}><strong>{ticket.subject}</strong></Link><span>{ticket.id}</span></div></div></td>
                        <td>{customerName(ticket.customerId)}</td><td>{ticket.category}</td><td><span className={`${styles.priority} ${statusClass(ticket.priority)}`}>{ticket.priority}</span></td><td><span className={`${styles.state} ${statusClass(ticket.status)}`}>{ticket.status}</span></td><td>{ticket.assignee}</td><td>{new Date(ticket.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td><td><Link className={styles.openButton} to={`/tickets/${ticket.id}`} aria-label={`Open ${ticket.id}`} title="Ticket details"><TbArrowUpRight /></Link></td>
                        </tr>)}
                    {filtered.length === 0 && <tr><td colSpan="8"><div className={styles.empty}><TbSearch aria-hidden="true" /><strong>No tickets match these filters</strong><span>Clear a filter or try another search.</span></div></td></tr>}</tbody>
                </table></div>
                <div className={styles.footer}>Showing <strong>{filtered.length}</strong> of <strong>{tickets.length}</strong> tickets <span>Sorted by latest activity</span></div>
            </section>
            {dialogOpen && <div className={styles.modalLayer} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialogOpen(false); }}><section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="ticket-dialog-title" onKeyDown={(event) => { if (event.key === "Escape") setDialogOpen(false); }}><div className={styles.dialogHeading}><div><h2 id="ticket-dialog-title">Create support ticket</h2><p>Start a new customer support conversation.</p></div><button className={styles.close} type="button" aria-label="Close dialog" onClick={() => setDialogOpen(false)}><TbX /></button></div><form onSubmit={createTicket}><div className={styles.formGrid}><label className={styles.full}>Subject *<Input name="subject" value={form.subject} onChange={changeForm} autoFocus /></label><label>Customer *<select name="customerId" value={form.customerId} onChange={changeForm}><option value="">Choose customer</option>{customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name} · {customer.company}</option>)}</select></label><label>Priority<select name="priority" value={form.priority} onChange={changeForm}><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></label><label>Category<select name="category" value={form.category} onChange={changeForm}><option>Product question</option><option>Technical</option><option>Billing</option><option>Account access</option><option>Onboarding</option></select></label><label>Assignee<Input name="assignee" value={form.assignee} onChange={changeForm} /></label><label className={styles.full}>Description<textarea name="description" rows="4" value={form.description} onChange={changeForm} /></label></div>{error && <p className={styles.error} role="alert">{error}</p>}<div className={styles.dialogActions}><Button variant="outline" type="button" onClick={() => setDialogOpen(false)}>Cancel</Button><Button colorPalette="blue" type="submit">Create ticket</Button></div></form></section></div>}
        </section>
    );
};

export default Tickets;
