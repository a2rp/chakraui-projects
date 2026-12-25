import { Link, useParams } from "react-router-dom";
import { Button } from "@chakra-ui/react";
import { TbArrowLeft, TbBuilding, TbCalendar, TbMail, TbMessageCircle, TbPhone, TbUser } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const statusClass = (value) => styles[value.toLowerCase().replaceAll(" ", "-")];

const CustomerDetails = () => {
    const { customerId } = useParams();
    const { customers, tickets, updateCustomer } = useCRM();
    const customer = customers.find((item) => item.id === customerId);
    const customerTickets = tickets.filter((ticket) => ticket.customerId === customerId);

    if (!customer) return <section className={styles.notFound}><h1>Customer not found</h1><p>This customer may have been removed from the local demo data.</p><Link to="/customers">Back to customers</Link></section>;

    const initials = customer.name.split(" ").map((part) => part[0]).slice(0, 2).join("");
    const openCount = customerTickets.filter((ticket) => ticket.status !== "Resolved").length;

    return (
        <section className={styles.page}>
            <Link className={styles.back} to="/customers"><TbArrowLeft aria-hidden="true" /> Back to customers</Link>
            <div className={styles.profileCard}>
                <div className={styles.profileTop}>
                    <div className={styles.identity}><div className={styles.avatar}>{initials}</div><div><p className={styles.eyebrow}>CUSTOMER PROFILE</p><h1>{customer.name}</h1><p>{customer.company} · {customer.id}</p></div></div>
                    <div className={styles.profileActions}><span className={`${styles.status} ${statusClass(customer.status)}`}>{customer.status}</span><Button variant="outline" onClick={() => updateCustomer(customer.id, { status: customer.status === "Active" ? "At risk" : "Active" })}>{customer.status === "Active" ? "Mark at risk" : "Mark active"}</Button></div>
                </div>
                <div className={styles.metrics}>
                    <div><span>Plan</span><strong>{customer.plan}</strong></div>
                    <div><span>Lifetime value</span><strong>${Number(customer.value || 0).toLocaleString()}</strong></div>
                    <div><span>Open tickets</span><strong>{openCount}</strong></div>
                    <div><span>Account owner</span><strong>{customer.owner}</strong></div>
                </div>
            </div>

            <div className={styles.columns}>
                <section className={styles.panel}>
                    <div className={styles.panelHeading}><h2>Contact information</h2><span>Account details</span></div>
                    <div className={styles.infoList}>
                        <div><TbMail aria-hidden="true" /><span>Email</span><a href={`mailto:${customer.email}`}>{customer.email}</a></div>
                        <div><TbPhone aria-hidden="true" /><span>Phone</span><a href={`tel:${customer.phone}`}>{customer.phone || "Not provided"}</a></div>
                        <div><TbBuilding aria-hidden="true" /><span>Company</span><strong>{customer.company}</strong></div>
                        <div><TbUser aria-hidden="true" /><span>Owner</span><strong>{customer.owner}</strong></div>
                        <div><TbCalendar aria-hidden="true" /><span>Customer since</span><strong>{new Date(`${customer.joined}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</strong></div>
                    </div>
                    <div className={styles.notes}><h3>Account notes</h3><p>{customer.notes || "No account notes have been added."}</p></div>
                </section>

                <section className={styles.panel}>
                    <div className={styles.panelHeading}><div><h2>Support history</h2><span>{customerTickets.length} total tickets</span></div><TbMessageCircle aria-hidden="true" /></div>
                    <div className={styles.ticketList}>
                        {customerTickets.map((ticket) => <article className={styles.ticket} key={ticket.id}><div><strong>{ticket.subject}</strong><span>{ticket.id} · {new Date(ticket.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div><span className={`${styles.status} ${statusClass(ticket.status)}`}>{ticket.status}</span></article>)}
                        {customerTickets.length === 0 && <p className={styles.empty}>No support tickets for this customer yet.</p>}
                    </div>
                </section>
            </div>
        </section>
    );
};

export default CustomerDetails;
