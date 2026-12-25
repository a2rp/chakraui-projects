import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const baseURL = process.env.SCREENSHOT_BASE_URL || "http://127.0.0.1:4173";
const outputDir = fileURLToPath(new URL("../screenshots/", import.meta.url));
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const shots = [
        ["01-overview.png", "/", "Good morning, Ashish"],
        ["02-customers.png", "/customers", "Customers"],
        ["03-customer-details.png", "/customers/CUS-1001", "Maya Chen"],
        ["04-tickets.png", "/tickets", "Support tickets"],
        ["05-ticket-details.png", "/tickets/TKT-2048", "Unable to invite a teammate"],
        ["06-reports.png", "/reports", "Reports"],
        ["07-settings.png", "/settings", "Settings"],
    ];

    for (const [file, route, heading] of shots) {
        await page.goto(new URL(route, baseURL).href, { waitUntil: "networkidle" });
        await page.getByRole("heading", { name: new RegExp(heading, "i") }).first().waitFor();
        await page.screenshot({ path: join(outputDir, file), fullPage: true });
        process.stdout.write(`Captured ${file}\n`);
    }

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    await mobile.goto(baseURL, { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "Open navigation" }).click();
    await mobile.getByRole("dialog", { name: "Mobile navigation" }).waitFor();
    await mobile.screenshot({ path: join(outputDir, "08-mobile-navigation.png"), fullPage: true });
    process.stdout.write("Captured 08-mobile-navigation.png\n");
} finally {
    await browser.close();
}
