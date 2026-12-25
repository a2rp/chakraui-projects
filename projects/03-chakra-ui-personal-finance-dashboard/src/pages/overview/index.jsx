import { useMemo, useState } from "react";
import { Box, Button, Flex, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, CreditCard, PiggyBank, Wallet } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import MetricCard from "../../components/ui/MetricCard";
import Panel from "../../components/ui/Panel";
import StatusBadge from "../../components/ui/StatusBadge";
import CashflowChart from "../../components/ui/CashflowChart";
import { DEMO_MONTH, formatMoney, formatShortDate, getAccount, getCategory, getFinanceSummary, monthlyTrend } from "../../data/finance";
import useFinance from "../../context/useFinance";

const Overview = () => {
    const { accounts, budgets: savedBudgets, transactions, settings } = useFinance();
    const [range, setRange] = useState(settings.period === "yearly" ? "12" : "6");
    const summary = getFinanceSummary(accounts, transactions, DEMO_MONTH);
    const chartData = monthlyTrend.slice(range === "6" ? -6 : 0);
    const categorySpend = useMemo(() => {
        const totals = new Map();
        transactions.filter((item) => item.date.startsWith(DEMO_MONTH) && item.type === "expense").forEach((item) => totals.set(item.category, (totals.get(item.category) || 0) + item.amount));
        return [...totals.entries()].map(([id, amount]) => ({ ...getCategory(id), amount })).sort((a, b) => b.amount - a.amount).slice(0, 4);
    }, [transactions]);
    const budgets = savedBudgets.slice(0, 4).map((budget) => {
        const spent = transactions.filter((item) => item.date.startsWith(DEMO_MONTH) && item.type === "expense" && item.category === budget.category).reduce((total, item) => total + item.amount, 0);
        return { ...budget, spent, category: getCategory(budget.category) };
    });

    return <Box className="overview-page">
        <PageHeading eyebrow="DECEMBER 2026 SNAPSHOT" title="Good morning, Ashish" description="Hereâ€™s your financial picture at a glance." action={<Button className="button-primary" asChild><RouterLink to="/transactions">View transactions <ArrowRight size={15} /></RouterLink></Button>} />
        <SimpleGrid className="metric-grid" columns={{ base: 2, lg: 4 }} gap={3}>
            <MetricCard label="Net worth" value={formatMoney(summary.netWorth, settings.currency)} change="+4.8%" note={settings.helpfulNotes ? "vs. last month" : undefined} icon={Wallet} />
            <MetricCard label="Income this month" value={formatMoney(summary.income, settings.currency)} change="+6.2%" note={settings.helpfulNotes ? "vs. last month" : undefined} icon={ArrowDownLeft} tone="blue" />
            <MetricCard label="Spending this month" value={formatMoney(summary.expenses, settings.currency)} change="-8.1%" note={settings.helpfulNotes ? "vs. last month" : undefined} icon={ArrowUpRight} tone="amber" />
            <MetricCard label="Saved this month" value={formatMoney(summary.savings, settings.currency)} change="61%" note={settings.helpfulNotes ? "of income saved" : undefined} icon={PiggyBank} tone="violet" />
        </SimpleGrid>
        <div className="overview-main-grid">
            <Panel title="Cash flow" description="Income and expenses across your accounts" action={<label className="range-control"><span className="sr-only">Chart date range</span><select value={range} onChange={(event) => setRange(event.target.value)} aria-label="Chart date range"><option value="6">Last 6 months</option><option value="12">Last 12 months</option></select></label>}>
                <CashflowChart data={chartData} currency={settings.currency} />
            </Panel>
            <Panel title="Spending by category" description="Where your money went this month" action={<Link as={RouterLink} to="/reports" className="panel-link">See report <ArrowRight size={14} /></Link>}>
                <div className="category-spend-list">{categorySpend.map((item) => <div className="category-spend-row" key={item.id}>
                    <span className="category-dot" style={{ "--category-color": item.color }} />
                    <span className="category-spend-name">{item.label}</span><strong>{formatMoney(item.amount, settings.currency)}</strong>
                    <div className="category-track"><span style={{ width: `${(item.amount / summary.expenses) * 100}%`, "--category-color": item.color }} /></div>
                </div>)}</div>
            </Panel>
        </div>
        <div className="overview-bottom-grid">
            <Panel title="Recent transactions" description="Your latest account activity" action={<Link as={RouterLink} to="/transactions" className="panel-link">All activity <ArrowRight size={14} /></Link>}>
                <div className="recent-transactions">{transactions.filter((item) => settings.showPending !== false || item.status !== "pending").slice(0, 5).map((item) => {
                    const category = getCategory(item.category);
                    const account = getAccount(accounts, item.accountId);
                    return <div className="recent-transaction-row" key={item.id}>
                        <span className="transaction-symbol" style={{ "--category-color": category.color }}>{item.type === "income" ? <ArrowDownLeft size={16} /> : item.type === "transfer" ? <ArrowRight size={16} /> : <CreditCard size={16} />}</span>
                        <span className="recent-transaction-main"><strong>{item.merchant}</strong><small>{category.label} Â· {account?.name}</small></span>
                        <span className="recent-transaction-date">{formatShortDate(item.date)}</span>
                        <strong className={item.type === "income" ? "amount-positive" : "recent-amount"}>{item.type === "income" ? "+" : item.type === "transfer" ? "" : "âˆ’"}{formatMoney(item.amount, settings.currency)}</strong>
                    </div>;
                })}</div>
            </Panel>
            <Panel title="Budget check-in" description="A few categories to keep an eye on" action={<Link as={RouterLink} to="/budgets" className="panel-link">Manage budgets <ArrowRight size={14} /></Link>}>
                <div className="budget-preview-list">{budgets.map((budget) => {
                    const percent = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
                    return <div className="budget-preview" key={budget.id}><Flex justify="space-between" gap={3}><Text>{budget.category.label}</Text><Text><strong>{formatMoney(budget.spent, settings.currency)}</strong> / {formatMoney(budget.limit, settings.currency)}</Text></Flex><div className="budget-track"><span className={percent >= 85 ? "near-limit" : ""} style={{ width: `${percent}%` }} /></div><Flex justify="space-between" align="center"><Text>{percent}% used</Text>{percent >= 85 && <StatusBadge tone="warning">Near limit</StatusBadge>}</Flex></div>;
                })}</div>
            </Panel>
        </div>
    </Box>;
};

export default Overview;
