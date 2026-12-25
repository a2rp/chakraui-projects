import { Box, Flex, Text } from "@chakra-ui/react";
import { formatMoney } from "../../data/finance";

const CashflowChart = ({ data, currency = "INR" }) => {
    if (!data.length) return <Box className="cashflow-chart"><Text>No cash flow data for this period.</Text></Box>;
    const max = Math.max(...data.flatMap((item) => [item.income, item.expenses])) * 1.16;
    const chartHeight = 190;
    const top = 8;
    const baseline = top + chartHeight;
    const chartLeft = 60;
    const chartWidth = 640;
    const groupWidth = chartWidth / data.length;
    const barWidth = Math.min(18, groupWidth * .24);
    const heightFor = (value) => (value / max) * chartHeight;
    const axisUnit = currency === "INR" ? 1000 : 10;

    return <Box className="cashflow-chart">
        <Flex className="chart-legend" gap={4}><Text><span className="legend-dot income" />Income</Text><Text><span className="legend-dot expense" />Expenses</Text></Flex>
        <svg viewBox="0 0 700 240" role="img" aria-label={`Income and expense comparison across ${data.length} months`} preserveAspectRatio="none">
            {[0, 1, 2, 3].map((line) => {
                const y = top + (chartHeight / 3) * line;
                return <g key={line}><line x1={chartLeft} x2="700" y1={y} y2={y} className="chart-grid-line" /><text x="0" y={Math.max(9, y - 4)} className="chart-axis-label">{currency} {Math.round(max * (1 - line / 3) / axisUnit)}{currency === "INR" ? "k" : "0"}</text></g>;
            })}
            {data.map((item, index) => {
                const center = chartLeft + groupWidth * index + groupWidth / 2;
                const incomeHeight = heightFor(item.income);
                const expenseHeight = heightFor(item.expenses);
                return <g key={item.month}>
                    <rect x={center - barWidth - 2} y={baseline - incomeHeight} width={barWidth} height={incomeHeight} rx="3" className="chart-income-bar"><title>{item.month}: income {formatMoney(item.income, currency)}</title></rect>
                    <rect x={center + 2} y={baseline - expenseHeight} width={barWidth} height={expenseHeight} rx="3" className="chart-expense-bar"><title>{item.month}: expenses {formatMoney(item.expenses, currency)}</title></rect>
                    <text x={center} y="224" textAnchor="middle" className="chart-month-label">{item.month}</text>
                </g>;
            })}
        </svg>
    </Box>;
};

export default CashflowChart;
