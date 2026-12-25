import { useMemo, useState } from "react";
import { Input } from "@chakra-ui/react";
import { TbSearch, TbMessageCircle, TbFilter, TbArrowUpRight } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const statusOrder = ["All", "Open", "In progress", "Waiting", "Resolved"];
const statusClass = (value) => styles[value.toLowerCase().replaceAll(" ", "-")];

const Tickets = () => {
    const { tickets, customers } = useCRM();
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const [priority, setPriority] = useState("All priorities");
    const [assignee, setAssignee] = useState("All teammates");
    const customerName = (id) => customers.find((customer) => customer.id === id)?.name || "Unknown customer";
    const assignees = [...new Set(tickets.map((ticket) => ticket.assignee).filter(Boolean))];

    const filtered = useMemo(() => tickets.filter((ticket) => {
        const customer = customers.find((item) => item.id === ticket.customerId);
        const searchText = `${ticket.id} ${ticket.subject} ${ticket.category} ${customer?.name || ""} ${customer?.company || ""}`.toLowerCase();
        return searchText.includes(query.trim().toLowerCase()) && (status === "All" || ticket.status === status) && (priority === "All priorities" || ticket.priority === priority) && (assignee === "All teammates" || ticket.assignee === assignee);
    }).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)), [assignee, customers, priority, query, status, tickets]);

    const countFor = (item) => item === "All" ? tickets.length : tickets.filter((ticket) => ticket.status === item).length;

    return (
        <section className={styles.page}>
            <div className={styles.heading}><div><p className={styles.eyebrow}>WORKSPACE / SUPPORT</p><h1>Support tickets</h1><p className={styles.subtitle}>Keep customer questions moving toward a clear answer.</p></div><div className={styles.total}><TbMessageCircle aria-hidden="true" /><strong>{tickets.length}</strong><span>tickets</span></div></div>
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
                        <td><div className={styles.ticketCell}><span className={styles.ticketIcon}><TbMessageCircle aria-hidden="true" /></span><div><strong>{ticket.subject}</strong><span>{ticket.id}</span></div></div></td>
                        <td>{customerName(ticket.customerId)}</td><td>{ticket.category}</td><td><span className={`${styles.priority} ${statusClass(ticket.priority)}`}>{ticket.priority}</span></td><td><span className={`${styles.state} ${statusClass(ticket.status)}`}>{ticket.status}</span></td><td>{ticket.assignee}</td><td>{new Date(ticket.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td><td><button className={styles.openButton} type="button" aria-label={`Open ${ticket.id}`} title="Ticket details"><TbArrowUpRight /></button></td>
                    </tr>)}
                    {filtered.length === 0 && <tr><td colSpan="8"><div className={styles.empty}><TbSearch aria-hidden="true" /><strong>No tickets match these filters</strong><span>Clear a filter or try another search.</span></div></td></tr>}</tbody>
                </table></div>
                <div className={styles.footer}>Showing <strong>{filtered.length}</strong> of <strong>{tickets.length}</strong> tickets <span>Sorted by latest activity</span></div>
            </section>
        </section>
    );
};

export default Tickets;
