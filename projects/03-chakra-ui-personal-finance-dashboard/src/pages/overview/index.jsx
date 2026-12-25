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
    const [range, setRange] = useState("6");
    const { accounts, budgets: savedBudgets, transactions } = useFinance();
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
        <PageHeading eyebrow="DECEMBER 2026 SNAPSHOT" title="Good morning, Ashish" description="Here’s your financial picture at a glance." action={<Button className="button-primary" asChild><RouterLink to="/transactions">View transactions <ArrowRight size={15} /></RouterLink></Button>} />
        <SimpleGrid className="metric-grid" columns={{ base: 2, lg: 4 }} gap={3}>
            <MetricCard label="Net worth" value={formatMoney(summary.netWorth)} change="+4.8%" note="vs. last month" icon={Wallet} />
            <MetricCard label="Income this month" value={formatMoney(summary.income)} change="+6.2%" note="vs. last month" icon={ArrowDownLeft} tone="blue" />
            <MetricCard label="Spending this month" value={formatMoney(summary.expenses)} change="-8.1%" note="vs. last month" icon={ArrowUpRight} tone="amber" />
            <MetricCard label="Saved this month" value={formatMoney(summary.savings)} change="61%" note="of income saved" icon={PiggyBank} tone="violet" />
        </SimpleGrid>
        <div className="overview-main-grid">
            <Panel title="Cash flow" description="Income and expenses across your accounts" action={<label className="range-control"><span className="sr-only">Chart date range</span><select value={range} onChange={(event) => setRange(event.target.value)} aria-label="Chart date range"><option value="6">Last 6 months</option><option value="12">Last 12 months</option></select></label>}>
                <CashflowChart data={chartData} />
            </Panel>
            <Panel title="Spending by category" description="Where your money went this month" action={<Link as={RouterLink} to="/reports" className="panel-link">See report <ArrowRight size={14} /></Link>}>
                <div className="category-spend-list">{categorySpend.map((item) => <div className="category-spend-row" key={item.id}>
                    <span className="category-dot" style={{ "--category-color": item.color }} />
                    <span className="category-spend-name">{item.label}</span><strong>{formatMoney(item.amount)}</strong>
                    <div className="category-track"><span style={{ width: `${(item.amount / summary.expenses) * 100}%`, "--category-color": item.color }} /></div>
                </div>)}</div>
            </Panel>
        </div>
        <div className="overview-bottom-grid">
            <Panel title="Recent transactions" description="Your latest account activity" action={<Link as={RouterLink} to="/transactions" className="panel-link">All activity <ArrowRight size={14} /></Link>}>
                <div className="recent-transactions">{transactions.slice(0, 5).map((item) => {
                    const category = getCategory(item.category);
                    const account = getAccount(accounts, item.accountId);
                    return <div className="recent-transaction-row" key={item.id}>
                        <span className="transaction-symbol" style={{ "--category-color": category.color }}>{item.type === "income" ? <ArrowDownLeft size={16} /> : item.type === "transfer" ? <ArrowRight size={16} /> : <CreditCard size={16} />}</span>
                        <span className="recent-transaction-main"><strong>{item.merchant}</strong><small>{category.label} · {account?.name}</small></span>
                        <span className="recent-transaction-date">{formatShortDate(item.date)}</span>
                        <strong className={item.type === "income" ? "amount-positive" : "recent-amount"}>{item.type === "income" ? "+" : item.type === "transfer" ? "" : "−"}{formatMoney(item.amount)}</strong>
                    </div>;
                })}</div>
            </Panel>
            <Panel title="Budget check-in" description="A few categories to keep an eye on" action={<Link as={RouterLink} to="/budgets" className="panel-link">Manage budgets <ArrowRight size={14} /></Link>}>
                <div className="budget-preview-list">{budgets.map((budget) => {
                    const percent = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
                    return <div className="budget-preview" key={budget.id}><Flex justify="space-between" gap={3}><Text>{budget.category.label}</Text><Text><strong>{formatMoney(budget.spent)}</strong> / {formatMoney(budget.limit)}</Text></Flex><div className="budget-track"><span className={percent >= 85 ? "near-limit" : ""} style={{ width: `${percent}%` }} /></div><Flex justify="space-between" align="center"><Text>{percent}% used</Text>{percent >= 85 && <StatusBadge tone="warning">Near limit</StatusBadge>}</Flex></div>;
                })}</div>
            </Panel>
        </div>
    </Box>;
};

export default Overview;
