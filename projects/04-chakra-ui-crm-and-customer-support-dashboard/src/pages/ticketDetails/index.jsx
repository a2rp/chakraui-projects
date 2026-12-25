import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@chakra-ui/react";
import { TbArrowLeft, TbBuilding, TbCalendar, TbMessageCircle, TbTrash } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const TicketDetails = () => {
    const { ticketId } = useParams();
    const navigate = useNavigate();
    const { tickets, customers, updateTicket, deleteTicket } = useCRM();
    const ticket = tickets.find((item) => item.id === ticketId);
    const customer = ticket && customers.find((item) => item.id === ticket.customerId);
    const [assignee, setAssignee] = useState(ticket?.assignee || "");
    const [saved, setSaved] = useState(false);

    if (!ticket) return <section className={styles.notFound}><h1>Ticket not found</h1><p>This ticket may have been removed from the local demo data.</p><Link to="/tickets">Back to tickets</Link></section>;

    const save = (event) => {
        const formData = new FormData(event.currentTarget);
        event.preventDefault();
        updateTicket(ticket.id, { status: formData.get("status"), priority: formData.get("priority"), assignee: assignee.trim() || "Unassigned" });
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2200);
    };

    const remove = () => {
        if (window.confirm(`Delete ticket ${ticket.id}?`)) {
            deleteTicket(ticket.id);
            navigate("/tickets");
        }
    };

    return (
        <section className={styles.page}>
            <Link className={styles.back} to="/tickets"><TbArrowLeft aria-hidden="true" /> Back to tickets</Link>
            <div className={styles.layout}>
                <article className={styles.panel}>
                    <div className={styles.ticketHeading}><div className={styles.icon}><TbMessageCircle aria-hidden="true" /></div><div><p className={styles.eyebrow}>{ticket.id} · {ticket.category}</p><h1>{ticket.subject}</h1></div></div>
                    <div className={styles.description}><h2>Customer message</h2><p>{ticket.description || "No description was provided for this ticket."}</p></div>
                    <div className={styles.meta}><span><TbCalendar aria-hidden="true" /> Created {new Date(ticket.createdAt).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</span><span>Last updated {new Date(ticket.updatedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</span></div>
                    <div className={styles.customerBlock}><div className={styles.customerIcon}><TbBuilding aria-hidden="true" /></div><div><span>Customer</span>{customer ? <Link to={`/customers/${customer.id}`}><strong>{customer.name}</strong><small>{customer.company} · {customer.email}</small></Link> : <strong>Unknown customer</strong>}</div></div>
                </article>
                <aside className={styles.panel}>
                    <div className={styles.sideHeading}><h2>Ticket properties</h2><span>Changes are saved in this browser</span></div>
                    <form className={styles.form} onSubmit={save}>
                        <label>Status<select name="status" defaultValue={ticket.status}><option>Open</option><option>In progress</option><option>Waiting</option><option>Resolved</option></select></label>
                        <label>Priority<select name="priority" defaultValue={ticket.priority}><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></label>
                        <label>Assignee<input value={assignee} onChange={(event) => setAssignee(event.target.value)} /></label>
                        <Button colorPalette="blue" type="submit">Save changes</Button>
                        {saved && <p className={styles.saved} role="status">Ticket updated.</p>}
                    </form>
                    <div className={styles.deleteWrap}><Button variant="outline" colorPalette="red" onClick={remove}><TbTrash aria-hidden="true" /> Delete ticket</Button></div>
                </aside>
            </div>
        </section>
    );
};

export default TicketDetails;
