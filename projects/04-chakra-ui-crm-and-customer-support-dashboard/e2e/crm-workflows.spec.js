import { expect, test } from "@playwright/test";

test("customer and ticket workflows persist and reports export", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /good morning, ashish/i })).toBeVisible();

    await page.getByRole("link", { name: "Customers" }).click();
    await expect(page.getByRole("heading", { name: "Customers", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Add customer" }).click();
    const customerDialog = page.getByRole("dialog", { name: "Add customer" });
    await customerDialog.locator('input[name="name"]').fill("E2E Customer");
    await customerDialog.locator('input[name="email"]').fill("e2e@example.com");
    await customerDialog.locator('input[name="company"]').fill("Automated QA Co.");
    await customerDialog.getByRole("button", { name: "Create customer" }).click();
    await expect(page.getByText("E2E Customer", { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByText("E2E Customer", { exact: true })).toBeVisible();

    await page.getByRole("link", { name: "Support tickets" }).click();
    await page.getByRole("button", { name: "New ticket" }).click();
    const ticketDialog = page.getByRole("dialog", { name: "Create support ticket" });
    await ticketDialog.locator('input[name="subject"]').fill("E2E ticket status update");
    const customerOption = ticketDialog.locator('select[name="customerId"] option').filter({ hasText: "E2E Customer" });
    await ticketDialog.locator('select[name="customerId"]').selectOption(await customerOption.getAttribute("value"));
    await ticketDialog.getByRole("button", { name: "Create ticket" }).click();
    await page.getByRole("link", { name: "E2E ticket status update" }).click();
    await expect(page.getByRole("heading", { name: "E2E ticket status update" })).toBeVisible();
    await page.locator('select[name="status"]').selectOption("Resolved");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByRole("status")).toHaveText("Ticket updated.");

    await page.getByRole("link", { name: "Reports" }).click();
    await expect(page.getByRole("heading", { name: "Reports", exact: true })).toBeVisible();
    const downloadEvent = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    const download = await downloadEvent;
    expect(download.suggestedFilename()).toBe("northstar-crm-report.csv");
    await expect(download.failure()).resolves.toBeNull();
});

test("mobile navigation opens and closes without changing the viewport layout", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open navigation" });
    await menuButton.click();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Customers" }).last()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toHaveCount(0);
    await expect(menuButton).toBeVisible();
});
