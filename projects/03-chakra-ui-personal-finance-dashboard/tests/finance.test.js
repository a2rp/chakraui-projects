import test from "node:test";
import assert from "node:assert/strict";
import { DEMO_MONTH, formatMoney, getFinanceSummary, getMonthTransactions, initialAccounts, initialTransactions } from "../src/data/finance.js";

test("demo month transactions are isolated from earlier records", () => {
    const currentMonth = getMonthTransactions(initialTransactions);
    assert.ok(currentMonth.length > 0);
    assert.ok(currentMonth.every((transaction) => transaction.date.startsWith(DEMO_MONTH)));
    assert.ok(currentMonth.length < initialTransactions.length);
});

test("finance summary calculates monthly cash flow and account net worth", () => {
    const summary = getFinanceSummary(initialAccounts, initialTransactions);
    assert.equal(summary.income, 138500);
    assert.equal(summary.expenses, 53979);
    assert.equal(summary.savings, 84521);
    assert.equal(summary.assets, 695950);
    assert.equal(summary.debt, 23700);
    assert.equal(summary.netWorth, 672250);
});

test("currency formatting keeps values readable in supported display currencies", () => {
    assert.match(formatMoney(120000, "INR"), /₹/);
    assert.match(formatMoney(8300, "USD"), /\$100\.00/);
    assert.match(formatMoney(9000, "EUR"), /€100\.00/);
    assert.match(formatMoney(10500, "GBP"), /£100\.00/);
});
