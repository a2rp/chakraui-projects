import { TbDownload, TbChartBar, TbUsers, TbMessageCircle } from "react-icons/tb";

import { useCRM } from "../../context/CRMContext";
import styles from "./styles.module.css";

const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;

const Reports = () => {
    const { customers, tickets } = useCRM();
    const ticketStatuses = ["Open", "In progress", "Waiting", "Resolved"].map((status) => ({ status, count: tickets.filter((ticket) => ticket.status === status).length }));
    const plans = ["Starter", "Growth", "Pro"].map((plan) => ({ plan, count: customers.filter((customer) => customer.plan === plan).length, value: customers.filter((customer) => customer.plan === plan).reduce((total, customer) => total + Number(customer.value || 0), 0) }));
    const maxValue = Math.max(...plans.map((plan) => plan.value), 1);
    const resolved = tickets.filter((ticket) => ticket.status === "Resolved").length;
    const resolutionRate = tickets.length ? Math.round((resolved / tickets.length) * 100) : 0;

    const exportCsv = () => {
        const rows = [["Record type", "ID", "Name / subject", "Customer / company", "Status / plan", "Priority / value", "Owner / assignee"]];
        customers.forEach((customer) => rows.push(["Customer", customer.id, customer.name, customer.company, customer.status + " · " + customer.plan, customer.value, customer.owner]));
        tickets.forEach((ticket) => {
            const customer = customers.find((item) => item.id === ticket.customerId);
            rows.push(["Ticket", ticket.id, ticket.subject, customer?.name || "", ticket.status, ticket.priority, ticket.assignee]);
        });
        const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "northstar-crm-report.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section className={styles.page}>
            <div className={styles.heading}><div><p className={styles.eyebrow}>WORKSPACE / REPORTS</p><h1>Reports</h1><p className={styles.subtitle}>A quick read on account value and support performance.</p></div><button className={styles.export} type="button" onClick={exportCsv}><TbDownload aria-hidden="true" /> Export CSV</button></div>
            <div className={styles.summary}>
                <article><span className={`${styles.icon} ${styles.blue}`}><TbUsers aria-hidden="true" /></span><div><p>Customer accounts</p><strong>{customers.length}</strong><small>{customers.filter((item) => item.status === "Active").length} active</small></div></article>
                <article><span className={`${styles.icon} ${styles.purple}`}><TbMessageCircle aria-hidden="true" /></span><div><p>Support tickets</p><strong>{tickets.length}</strong><small>{tickets.filter((item) => item.status !== "Resolved").length} currently open</small></div></article>
                <article><span className={`${styles.icon} ${styles.green}`}><TbChartBar aria-hidden="true" /></span><div><p>Resolution rate</p><strong>{resolutionRate}%</strong><small>{resolved} resolved tickets</small></div></article>
            </div>
            <div className={styles.grid}>
                <section className={styles.panel}><div className={styles.panelHeading}><div><h2>Customer value by plan</h2><p>Lifetime value in the current demo data</p></div></div><div className={styles.planList}>{plans.map(({ plan, count, value }) => <article className={styles.plan} key={plan}><div className={styles.planTop}><div><strong>{plan}</strong><span>{count} {count === 1 ? "account" : "accounts"}</span></div><b>${value.toLocaleString()}</b></div><div className={styles.track}><span style={{ width: `${Math.max(value ? 6 : 0, (value / maxValue) * 100)}%` }} /></div></article>)}</div><div className={styles.chartFoot}>Total customer value <strong>${customers.reduce((total, customer) => total + Number(customer.value || 0), 0).toLocaleString()}</strong></div></section>
                <section className={styles.panel}><div className={styles.panelHeading}><div><h2>Ticket status</h2><p>Current queue distribution</p></div></div><div className={styles.statusList}>{ticketStatuses.map(({ status, count }) => <div className={styles.statusRow} key={status}><span className={`${styles.dot} ${styles[status.toLowerCase().replaceAll(" ", "-")]}`} /><span>{status}</span><div className={styles.statusTrack}><i style={{ width: `${tickets.length ? Math.max(count ? 6 : 0, (count / tickets.length) * 100) : 0}%` }} /></div><strong>{count}</strong></div>)}</div><p className={styles.note}>Reports update automatically when you change customers or tickets.</p></section>
            </div>
            <p className={styles.disclaimer}>This dashboard uses local sample data only. CSV exports are generated in your browser.</p>
        </section>
    );
};

export default Reports;
