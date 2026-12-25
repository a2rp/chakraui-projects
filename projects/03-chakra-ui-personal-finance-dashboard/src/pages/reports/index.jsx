import { useMemo, useState } from "react";
import { Box, Button, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Download, PieChart } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import MetricCard from "../../components/ui/MetricCard";
import Panel from "../../components/ui/Panel";
import CashflowChart from "../../components/ui/CashflowChart";
import useFinance from "../../context/useFinance";
import { DEMO_MONTH, formatMoney, getCategory, monthlyTrend } from "../../data/finance";

const Reports = () => {
    const { transactions, settings } = useFinance();
    const [range, setRange] = useState(settings.period === "yearly" ? "12" : "3");
    const periodStart = `${Number(DEMO_MONTH.slice(0, 4))}-${String(Number(DEMO_MONTH.slice(5, 7)) - Number(range) + 1).padStart(2, "0")}-01`;
    const periodTransactions = transactions.filter((item) => item.date >= periodStart && item.date <= `${DEMO_MONTH}-31`);
    const reportData = useMemo(() => {
        const expenses = periodTransactions.filter((item) => item.type === "expense");
        const income = periodTransactions.filter((item) => item.type === "income");
        const expenseTotal = expenses.reduce((total, item) => total + item.amount, 0);
        const incomeTotal = income.reduce((total, item) => total + item.amount, 0);
        const grouped = new Map();
        expenses.forEach((item) => grouped.set(item.category, (grouped.get(item.category) || 0) + item.amount));
        return { expenses: expenseTotal, income: incomeTotal, savings: incomeTotal - expenseTotal, categories: [...grouped.entries()].map(([id, amount]) => ({ ...getCategory(id), amount })).sort((a, b) => b.amount - a.amount) };
    }, [periodTransactions]);
    const chart = monthlyTrend.slice(range === "3" ? -3 : 0);
    const exportCsv = () => {
        const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
        const rows = [["Date", "Description", "Type", "Category", `Amount ${settings.currency}`, "Status"], ...periodTransactions.map((item) => [item.date, item.merchant, item.type, getCategory(item.category).label, (item.amount * ({ INR: 1, USD: 1 / 83, EUR: 1 / 90, GBP: 1 / 105 }[settings.currency] || 1)).toFixed(settings.currency === "INR" ? 0 : 2), item.status])];
        const content = rows.map((row) => row.map(escape).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = `northstar-finance-report-${range}m.csv`;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return <Box className="reports-page">
        <PageHeading eyebrow="THE BIGGER PICTURE" title="Reports" description="See how your money moves over time and where it tends to go." action={<Button className="button-primary" onClick={exportCsv}><Download size={15} /> Export CSV</Button>} />
        <div className="report-toolbar"><Text>Reporting period</Text><div role="group" aria-label="Reporting period" className="period-switch"><Button className={range === "3" ? "selected" : ""} onClick={() => setRange("3")}>3 months</Button><Button className={range === "12" ? "selected" : ""} onClick={() => setRange("12")}>12 months</Button></div></div>
        <div className="metric-grid report-metrics">
            <MetricCard label="Income received" value={formatMoney(reportData.income, settings.currency)} change={`${periodTransactions.filter((item) => item.type === "income").length} deposits`} icon={ArrowDownLeft} />
            <MetricCard label="Expenses recorded" value={formatMoney(reportData.expenses, settings.currency)} change={`${periodTransactions.filter((item) => item.type === "expense").length} purchases`} icon={ArrowUpRight} tone="amber" />
            <MetricCard label="Net saved" value={formatMoney(reportData.savings, settings.currency)} note={settings.helpfulNotes ? "Income minus expenses" : undefined} icon={PieChart} tone="blue" />
            <MetricCard label="Savings rate" value={`${reportData.income ? Math.round((reportData.savings / reportData.income) * 100) : 0}%`} note="For selected transactions" icon={ArrowRight} tone="violet" />
        </div>
        <div className="report-grid">
            <Panel title="Income vs. expenses" description={settings.helpfulNotes ? "Monthly totals from your finance snapshot" : undefined}><CashflowChart data={chart} currency={settings.currency} /></Panel>
            <Panel title="Spending mix" description="Categories with the most recorded spending">
                {reportData.categories.length ? <div className="report-category-list">{reportData.categories.slice(0, 6).map((item) => <div className="report-category-row" key={item.id}><span className="category-dot" style={{ "--category-color": item.color }} /><span>{item.label}</span><strong>{formatMoney(item.amount, settings.currency)}</strong><div className="category-track"><span style={{ width: `${reportData.expenses ? (item.amount / reportData.expenses) * 100 : 0}%`, "--category-color": item.color }} /></div></div>)}</div> : <Text className="report-empty">No spending records for this period.</Text>}
            </Panel>
        </div>
        {settings.helpfulNotes && <Panel title="Explore your activity" description="Open your transaction list to review individual entries" action={<Link as={RouterLink} to="/transactions" className="panel-link">View transactions <ArrowRight size={14} /></Link>}><Text className="report-note">CSV export includes date, description, type, category, amount, and status for the selected period. All numbers are sample data stored only in this browser.</Text></Panel>}
    </Box>;
};

export default Reports;
