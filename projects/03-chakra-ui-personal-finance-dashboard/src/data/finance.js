export const DEMO_MONTH = "2026-12";

export const categories = [
    { id: "housing", label: "Home & rent", color: "#57826b", kind: "expense" },
    { id: "food", label: "Groceries", color: "#7c9a68", kind: "expense" },
    { id: "dining", label: "Dining", color: "#d39a55", kind: "expense" },
    { id: "transport", label: "Transport", color: "#6686ad", kind: "expense" },
    { id: "shopping", label: "Shopping", color: "#aa7c9c", kind: "expense" },
    { id: "utilities", label: "Utilities", color: "#8792a3", kind: "expense" },
    { id: "health", label: "Health", color: "#c17b72", kind: "expense" },
    { id: "salary", label: "Salary", color: "#3c8064", kind: "income" },
    { id: "freelance", label: "Freelance", color: "#6d8ec0", kind: "income" },
    { id: "travel", label: "Travel", color: "#9981b7", kind: "expense" },
];

export const initialAccounts = [
    { id: "acc-checking", name: "Everyday checking", institution: "HDFC Bank", type: "checking", balance: 86450, accountNumber: "•• 4821", color: "green", updatedAt: "2026-12-24" },
    { id: "acc-savings", name: "Rainy day savings", institution: "ICICI Bank", type: "savings", balance: 324000, accountNumber: "•• 1906", color: "blue", updatedAt: "2026-12-24" },
    { id: "acc-investments", name: "Long-term investments", institution: "Zerodha", type: "investment", balance: 285500, accountNumber: "•• 0448", color: "violet", updatedAt: "2026-12-23" },
    { id: "acc-credit", name: "Everyday rewards", institution: "Axis Bank", type: "credit", balance: 23700, accountNumber: "•• 7320", color: "amber", updatedAt: "2026-12-24" },
];

export const initialTransactions = [
    { id: "txn-124", merchant: "December salary", category: "salary", type: "income", amount: 120000, accountId: "acc-checking", date: "2026-12-24", note: "Monthly pay", status: "cleared" },
    { id: "txn-123", merchant: "Green Basket Market", category: "food", type: "expense", amount: 2840, accountId: "acc-checking", date: "2026-12-23", note: "Weekly groceries", status: "cleared" },
    { id: "txn-122", merchant: "Metro commute pass", category: "transport", type: "expense", amount: 1800, accountId: "acc-checking", date: "2026-12-22", note: "Monthly metro pass", status: "cleared" },
    { id: "txn-121", merchant: "Studio North freelance", category: "freelance", type: "income", amount: 18500, accountId: "acc-checking", date: "2026-12-20", note: "Brand illustration", status: "cleared" },
    { id: "txn-120", merchant: "December rent", category: "housing", type: "expense", amount: 28000, accountId: "acc-checking", date: "2026-12-18", note: "Home", status: "cleared" },
    { id: "txn-119", merchant: "Sunday Table", category: "dining", type: "expense", amount: 1460, accountId: "acc-credit", date: "2026-12-17", note: "Dinner with friends", status: "cleared" },
    { id: "txn-118", merchant: "Power & light", category: "utilities", type: "expense", amount: 2340, accountId: "acc-checking", date: "2026-12-16", note: "Electricity bill", status: "cleared" },
    { id: "txn-117", merchant: "Everyday pharmacy", category: "health", type: "expense", amount: 890, accountId: "acc-credit", date: "2026-12-14", note: "Prescription refill", status: "cleared" },
    { id: "txn-116", merchant: "Cloudline mobile", category: "utilities", type: "expense", amount: 799, accountId: "acc-checking", date: "2026-12-13", note: "Phone plan", status: "cleared" },
    { id: "txn-115", merchant: "Home & Hearth", category: "shopping", type: "expense", amount: 3280, accountId: "acc-credit", date: "2026-12-12", note: "Kitchen storage", status: "cleared" },
    { id: "txn-114", merchant: "Fresh Fields", category: "food", type: "expense", amount: 3210, accountId: "acc-checking", date: "2026-12-10", note: "Groceries", status: "cleared" },
    { id: "txn-113", merchant: "Ride share", category: "transport", type: "expense", amount: 640, accountId: "acc-credit", date: "2026-12-09", note: "Airport drop", status: "pending" },
    { id: "txn-112", merchant: "Weekend stay deposit", category: "travel", type: "expense", amount: 7800, accountId: "acc-credit", date: "2026-12-08", note: "Coorg weekend", status: "pending" },
    { id: "txn-111", merchant: "Brightside Café", category: "dining", type: "expense", amount: 920, accountId: "acc-checking", date: "2026-12-07", note: "Coffee and brunch", status: "cleared" },
    { id: "txn-110", merchant: "Savings transfer", category: "housing", type: "transfer", amount: 15000, accountId: "acc-savings", date: "2026-12-05", note: "Monthly savings", status: "cleared" },
    { id: "txn-109", merchant: "December salary", category: "salary", type: "income", amount: 115000, accountId: "acc-checking", date: "2026-11-24", note: "Monthly pay", status: "cleared" },
    { id: "txn-108", merchant: "Weekend market", category: "food", type: "expense", amount: 2190, accountId: "acc-checking", date: "2026-11-21", note: "Groceries", status: "cleared" },
    { id: "txn-107", merchant: "Studio North freelance", category: "freelance", type: "income", amount: 12400, accountId: "acc-checking", date: "2026-11-18", note: "Editorial work", status: "cleared" },
    { id: "txn-106", merchant: "City rides", category: "transport", type: "expense", amount: 1140, accountId: "acc-credit", date: "2026-11-16", note: "Local travel", status: "cleared" },
    { id: "txn-105", merchant: "Thoughtful Goods", category: "shopping", type: "expense", amount: 4780, accountId: "acc-credit", date: "2026-11-14", note: "Winter layers", status: "cleared" },
    { id: "txn-104", merchant: "Home & Hearth", category: "housing", type: "expense", amount: 28000, accountId: "acc-checking", date: "2026-11-01", note: "Home rent", status: "cleared" },
];

export const initialBudgets = [
    { id: "budget-housing", category: "housing", limit: 32000 },
    { id: "budget-food", category: "food", limit: 18000 },
    { id: "budget-dining", category: "dining", limit: 8000 },
    { id: "budget-transport", category: "transport", limit: 9000 },
    { id: "budget-shopping", category: "shopping", limit: 15000 },
    { id: "budget-utilities", category: "utilities", limit: 6000 },
    { id: "budget-health", category: "health", limit: 5000 },
    { id: "budget-travel", category: "travel", limit: 12000 },
];

export const monthlyTrend = [
    { month: "Jan", income: 126000, expenses: 72400 },
    { month: "Feb", income: 132000, expenses: 78600 },
    { month: "Mar", income: 129500, expenses: 69100 },
    { month: "Apr", income: 143000, expenses: 81400 },
    { month: "May", income: 137000, expenses: 79200 },
    { month: "Jun", income: 151000, expenses: 88200 },
    { month: "Jul", income: 145000, expenses: 83400 },
    { month: "Aug", income: 139000, expenses: 81700 },
    { month: "Sep", income: 156000, expenses: 86500 },
    { month: "Oct", income: 148000, expenses: 91400 },
    { month: "Nov", income: 127400, expenses: 59820 },
    { month: "Dec", income: 138500, expenses: 53979 },
];

const currencyRates = { INR: 1, USD: 1 / 83, EUR: 1 / 90, GBP: 1 / 105 };
const currencyFormatters = new Map();
const shortDateFormatter = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });

export const formatMoney = (value, currency = "INR") => {
    if (!currencyFormatters.has(currency)) currencyFormatters.set(currency, new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, maximumFractionDigits: currency === "INR" ? 0 : 2 }));
    return currencyFormatters.get(currency).format(value * (currencyRates[currency] || 1));
};
export const formatShortDate = (value) => shortDateFormatter.format(new Date(`${value}T12:00:00`));
export const getCategory = (id) => categories.find((category) => category.id === id) || { id, label: "Other", color: "#8792a3", kind: "expense" };
export const getAccount = (accounts, id) => accounts.find((account) => account.id === id) || null;
export const getMonthTransactions = (transactions, month = DEMO_MONTH) => transactions.filter((transaction) => transaction.date.startsWith(month));

export const getFinanceSummary = (accounts, transactions, month = DEMO_MONTH) => {
    const monthTransactions = getMonthTransactions(transactions, month);
    const income = monthTransactions.filter((item) => item.type === "income").reduce((total, item) => total + item.amount, 0);
    const expenses = monthTransactions.filter((item) => item.type === "expense").reduce((total, item) => total + item.amount, 0);
    const assets = accounts.filter((account) => account.type !== "credit").reduce((total, account) => total + account.balance, 0);
    const debt = accounts.filter((account) => account.type === "credit").reduce((total, account) => total + account.balance, 0);
    return { income, expenses, savings: income - expenses, netWorth: assets - debt, assets, debt };
};
