import {
    TbArrowUpRight,
    TbClock,
    TbMessageCircle,
    TbUsers,
    TbAlertTriangle,
    TbCircleCheck,
} from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

const statusClass = (status) => styles[status.toLowerCase().replaceAll(" ", "-")];

const Home = () => {
    const { customers, tickets, activities } = useCRM();
    const openTickets = tickets.filter((ticket) => ticket.status !== "Resolved");
    const urgentCount = openTickets.filter((ticket) => ticket.priority === "Urgent" || ticket.priority === "High").length;
    const atRiskCount = customers.filter((customer) => customer.status === "At risk").length;
    const lifetimeValue = customers.reduce((total, customer) => total + Number(customer.value || 0), 0);
    const customerName = (id) => customers.find((customer) => customer.id === id)?.name || "Unknown customer";

    const stats = [
        { label: "Customers", value: customers.length, change: `${customers.filter((item) => item.status === "Active").length} active accounts`, icon: TbUsers, tone: "blue" },
        { label: "Open tickets", value: openTickets.length, change: `${urgentCount} high priority`, icon: TbMessageCircle, tone: "violet" },
        { label: "At-risk accounts", value: atRiskCount, change: "Need a follow-up", icon: TbAlertTriangle, tone: "amber" },
        { label: "Customer value", value: money.format(lifetimeValue), change: "Across demo accounts", icon: TbCircleCheck, tone: "green" },
    ];

    return (
        <section className={styles.page}>
            <div className={styles.heading}>
                <div>
                    <p className={styles.eyebrow}>WORKSPACE / OVERVIEW</p>
                    <h1>Good morning, Ashish <span>👋</span></h1>
                    <p className={styles.subtitle}>Here’s what’s happening with your customers today.</p>
                </div>
                <div className={styles.dateTag}><TbClock aria-hidden="true" /> Demo workspace · Dec 25, 2026</div>
            </div>

            <div className={styles.stats}>
                {stats.map(({ label, value, change, icon: Icon, tone }) => (
                    <article className={styles.statCard} key={label}>
                        <div className={`${styles.statIcon} ${styles[tone]}`}><Icon aria-hidden="true" /></div>
                        <p>{label}</p>
                        <strong>{value}</strong>
                        <span>{change}</span>
                    </article>
                ))}
            </div>

            <div className={styles.contentGrid}>
                <section className={styles.panel}>
                    <div className={styles.panelHeading}>
                        <div><h2>Support queue</h2><p>Tickets that need your team’s attention</p></div>
                        <a href="#ticket-queue">View queue <TbArrowUpRight aria-hidden="true" /></a>
                    </div>
                    <div className={styles.ticketList} id="ticket-queue">
                        {openTickets.slice(0, 5).map((ticket) => (
                            <article className={styles.ticketRow} key={ticket.id}>
                                <div className={styles.ticketSymbol}><TbMessageCircle aria-hidden="true" /></div>
                                <div className={styles.ticketMain}>
                                    <strong>{ticket.subject}</strong>
                                    <span>{ticket.id} · {customerName(ticket.customerId)}</span>
                                </div>
                                <span className={`${styles.priority} ${statusClass(ticket.priority)}`}>{ticket.priority}</span>
                                <span className={`${styles.state} ${statusClass(ticket.status)}`}>{ticket.status}</span>
                            </article>
                        ))}
                        {openTickets.length === 0 && <p className={styles.empty}>All clear. There are no open tickets.</p>}
                    </div>
                </section>

                <aside className={styles.panel}>
                    <div className={styles.panelHeading}><div><h2>Recent activity</h2><p>Latest workspace updates</p></div></div>
                    <div className={styles.activityList}>
                        {activities.map((activity) => (
                            <div className={styles.activityRow} key={activity.id}>
                                <span className={styles.activityMark}><TbCircleCheck aria-hidden="true" /></span>
                                <div><strong>{activity.text}</strong><span>{activity.time}</span></div>
                            </div>
                        ))}
                        {activities.length === 0 && <p className={styles.empty}>New updates will appear here.</p>}
                    </div>
                    <div className={styles.teamCard}>
                        <div className={styles.teamAvatars}><span>JL</span><span>PS</span><span>SR</span></div>
                        <div><strong>Support team</strong><span>3 teammates · all caught up</span></div>
                        <span className={styles.onlineDot} />
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Home;
