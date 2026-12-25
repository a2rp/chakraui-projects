import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const baseUrl = "http://127.0.0.1:4179";
const server = spawn(process.execPath, [join(root, "node_modules/vite/bin/vite.js"), "--host", "127.0.0.1", "--port", "4179", "--strictPort", "--bypass-lock"], { cwd: root, stdio: "ignore", windowsHide: true });
let browser;

try {
    for (let attempt = 0; attempt < 80; attempt += 1) {
        try { if ((await fetch(baseUrl)).ok) break; } catch { await new Promise((resolve) => setTimeout(resolve, 250)); }
        if (attempt === 79) throw new Error("Vite did not start on port 4179");
    }
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Good morning, Ashish" }).waitFor();
    for (const [path, heading] of [["/transactions", "Transactions"], ["/budgets", "Budgets"], ["/accounts", "Accounts"], ["/reports", "Reports"], ["/settings", "Settings"]]) {
        await page.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded" });
        await page.getByRole("heading", { name: heading, exact: true }).waitFor();
    }

    await page.goto(`${baseUrl}/transactions`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Add transaction" }).click();
    const transactionDialog = page.getByRole("dialog", { name: "Add transaction" });
    await transactionDialog.waitFor();
    await transactionDialog.getByLabel("Description").fill("Smoke test lunch");
    await transactionDialog.locator('input[type="number"]').fill("321");
    await transactionDialog.getByRole("button", { name: "Add transaction" }).click();
    await page.getByText("Smoke test lunch", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Edit Smoke test lunch" }).click();
    await page.getByRole("dialog", { name: "Edit transaction" }).getByLabel("Description").fill("Smoke test lunch edited");
    await page.getByRole("button", { name: "Save changes" }).click();
    await page.getByText("Smoke test lunch edited", { exact: true }).waitFor();
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Delete Smoke test lunch edited" }).click();
    await page.getByText("Smoke test lunch edited", { exact: true }).waitFor({ state: "detached" });

    await page.goto(`${baseUrl}/budgets`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /Edit .* budget/ }).first().click();
    const budgetDialog = page.getByRole("dialog", { name: "Edit budget" });
    await budgetDialog.waitFor();
    const budgetInput = budgetDialog.locator('input[type="number"]');
    const originalLimit = await budgetInput.inputValue();
    await budgetInput.fill(String(Number(originalLimit) + 500));
    await budgetDialog.getByRole("button", { name: "Save changes" }).click();

    await page.goto(`${baseUrl}/accounts`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Add account", exact: true }).click();
    const accountDialog = page.getByRole("dialog", { name: "Add account" });
    await accountDialog.getByLabel("Account name").fill("Smoke savings");
    await accountDialog.getByLabel("Institution").fill("Demo bank");
    await accountDialog.locator('input[type="number"]').fill("5000");
    await accountDialog.getByRole("button", { name: "Add account", exact: true }).click();
    await page.locator(".account-name", { hasText: "Smoke savings" }).waitFor();
    await page.getByRole("button", { name: "Move money" }).click();
    const transferDialog = page.getByRole("dialog", { name: "Move money" });
    await transferDialog.getByLabel("From").selectOption("acc-checking");
    await transferDialog.getByLabel("To").selectOption({ label: "Smoke savings" });
    await transferDialog.locator('input[type="number"]').fill("1000");
    await transferDialog.getByRole("button", { name: "Transfer funds" }).click();
    await page.locator(".account-name", { hasText: "Smoke savings" }).waitFor();
    assert.match(await page.locator(".account-card").filter({ hasText: "Smoke savings" }).locator(".account-balance").innerText(), /6,000/);

    await page.goto(`${baseUrl}/reports`, { waitUntil: "domcontentloaded" });
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /northstar-finance-report-.*\.csv/);

    await page.goto(`${baseUrl}/settings`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("Display currency").selectOption("USD");
    await page.getByLabel("Default reporting period").selectOption("yearly");
    await page.getByLabel("Show pending activity").uncheck();
    await page.getByLabel("Include helpful notes").uncheck();
    await page.goto(`${baseUrl}/transactions`, { waitUntil: "domcontentloaded" });
    const transactionRows = await page.locator(".transaction-table tbody tr").allInnerTexts();
    assert.ok(transactionRows.every((row) => !row.includes("pending")), "pending transactions should be hidden when the preference is off");
    await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Good morning, Ashish" }).waitFor();
    assert.match(await page.locator(".metric-card").first().innerText(), /\$/);
    assert.equal(await page.locator(".recent-transactions .recent-transaction-row").count(), 5);
    await page.goto(`${baseUrl}/reports`, { waitUntil: "domcontentloaded" });
    assert.equal(await page.getByRole("button", { name: "12 months" }).getAttribute("class").then((value) => value.includes("selected")), true);
    await page.getByRole("heading", { name: "Explore your activity" }).waitFor({ state: "detached" });
    await page.goto(`${baseUrl}/settings`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Reset demo data" }).click();
    await page.getByRole("dialog", { name: "Reset demo data?" }).getByRole("button", { name: "Reset demo" }).click();
    assert.equal(await page.getByLabel("Display currency").inputValue(), "INR");
    await page.getByRole("switch", { name: "Dark mode" }).click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobile = await mobileContext.newPage();
    await mobile.goto(baseUrl, { waitUntil: "domcontentloaded" });
    const menuTrigger = mobile.locator("button.mobile-menu-trigger");
    await menuTrigger.click();
    await mobile.getByRole("dialog", { name: "Mobile navigation" }).waitFor();
    assert.equal(await menuTrigger.getAttribute("aria-expanded"), "true");
    await mobile.keyboard.press("Escape");
    assert.equal(await menuTrigger.getAttribute("aria-expanded"), "false");
    assert.equal(await menuTrigger.evaluate((element) => document.activeElement === element), true);
    await mobileContext.close();

    assert.deepEqual(pageErrors, []);
    console.log("E2E smoke passed: routes, transaction CRUD, budget editing, account creation and transfer, CSV export, currency/period/pending/note settings, reset, theme, and accessible mobile navigation.");
} finally {
    await browser?.close();
    server.kill();
}
