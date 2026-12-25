import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const screenshotDir = join(projectRoot, "screenshots");
const baseUrl = "http://127.0.0.1:4179";
const server = spawn(process.execPath, [join(projectRoot, "node_modules/vite/bin/vite.js"), "--host", "127.0.0.1", "--port", "4179", "--strictPort", "--bypass-lock"], { cwd: projectRoot, stdio: "ignore", windowsHide: true });
let browser;

const waitForServer = async () => {
    for (let attempt = 0; attempt < 60; attempt += 1) {
        try {
            const response = await fetch(baseUrl);
            if (response.ok) return;
        } catch {
            await new Promise((resolve) => setTimeout(resolve, 250));
        }
    }
    throw new Error("Vite did not become ready on port 4179");
};

const capture = async (page, name, fullPage = true) => {
    await page.screenshot({ path: join(screenshotDir, name), fullPage, animations: "disabled" });
};

try {
    await mkdir(screenshotDir, { recursive: true });
    await waitForServer();
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
    await page.locator(".home-hero").waitFor();
    const footerLinks = page.locator(".footer-links").first();
    assert.equal(await footerLinks.getByRole("link", { name: "Home", exact: true }).getAttribute("href"), "/", "footer Home should link to the storefront");
    assert.equal(await footerLinks.getByRole("link", { name: "Shop", exact: true }).getAttribute("href"), "/shop", "footer Shop should link to the full catalog");
    await capture(page, "../screenshot.png");
    await capture(page, "home.png");
    await page.locator(".site-footer").scrollIntoViewIfNeeded();
    await capture(page, "footer.png", false);

    await page.goto(`${baseUrl}/shop?category=home`, { waitUntil: "domcontentloaded" });
    await page.locator(".product-card").first().waitFor();
    assert.equal(await page.locator(".product-card").count(), 4, "home category should show its four products");
    const search = page.getByRole("searchbox", { name: "Search products" });
    await search.fill("mug");
    assert.equal(await page.locator(".product-card").count(), 1, "search should narrow the category results");
    assert.match(await page.locator(".product-card").innerText(), /Quiet morning mug/);
    await search.fill("nothing matches this");
    await page.getByRole("heading", { name: "Nothing found just yet" }).waitFor();
    await page.goto(`${baseUrl}/shop`, { waitUntil: "domcontentloaded" });
    await page.locator(".product-card").first().waitFor();
    await capture(page, "shop.png");

    await page.goto(`${baseUrl}/product/everyday-canvas-tote`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Everyday canvas tote" }).waitFor();
    await capture(page, "product-detail.png");
    await page.getByRole("button", { name: "Add to bag" }).click();
    assert.match(await page.locator("#mobile-menu-trigger").getAttribute("aria-expanded"), /false/);
    assert.match(await page.getByRole("link", { name: /Shopping cart, 1 items/ }).getAttribute("aria-label"), /1 items/);

    await page.goto(`${baseUrl}/shop`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Save Everyday canvas tote to wishlist" }).click();
    assert.equal(await page.getByRole("link", { name: /Wishlist, 1 saved items/ }).count(), 1);
    await page.goto(`${baseUrl}/wishlist`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Your saved things" }).waitFor();
    await capture(page, "wishlist.png");

    await page.goto(`${baseUrl}/cart`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Your bag" }).waitFor();
    await page.getByRole("textbox", { name: "Have a welcome code?" }).fill("WELCOME10");
    await page.getByRole("button", { name: "Apply" }).click();
    assert.match(await page.locator(".promo-message").innerText(), /10%/);
    await capture(page, "cart.png");
    await page.getByRole("button", { name: /Continue to checkout/ }).click();

    await page.getByRole("heading", { name: "Who’s this order for?" }).waitFor();
    await capture(page, "checkout-contact.png");
    await page.getByRole("button", { name: "Continue" }).click();
    assert.equal(await page.locator(".form-grid small").count(), 3, "contact fields should be validated");
    await page.getByLabel("First name").fill("Ashish");
    await page.getByLabel("Last name").fill("Ranjan");
    await page.getByLabel("Email address").fill("ashish@example.com");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("heading", { name: "Where should we send it?" }).waitFor();
    await capture(page, "checkout-delivery.png");
    await page.getByLabel("Street address").fill("18 Garden Lane");
    await page.getByLabel("City").fill("Portland");
    await page.getByLabel("Postal code").fill("97201");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("heading", { name: "One last look" }).waitFor();
    await capture(page, "checkout-review.png");
    await page.getByRole("button", { name: "Place demo order" }).click();
    try {
        await page.getByRole("heading", { name: "Thanks, Ashish." }).waitFor({ timeout: 5000 });
    } catch (error) {
        console.error("Order completion diagnostic:", page.url(), await page.locator("body").innerText(), await page.evaluate(() => localStorage.getItem("northstar-last-order")));
        throw error;
    }
    await capture(page, "order-confirmation.png");
    const orderNumber = await page.locator(".order-meta strong").first().innerText();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Thanks, Ashish." }).waitFor();
    assert.equal(await page.locator(".order-meta strong").first().innerText(), orderNumber, "last order should persist across refresh");

    const themeToggle = page.getByRole("button", { name: "Switch to dark mode" });
    await themeToggle.click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    await page.goto(`${baseUrl}/product/everyday-canvas-tote`, { waitUntil: "domcontentloaded" });
    const darkButtonColor = await page.getByRole("button", { name: "Add to bag" }).evaluate((element) => getComputedStyle(element).color);
    assert.equal(darkButtonColor, "rgb(21, 25, 22)", "dark theme buttons should use dark text");
    await capture(page, "dark-theme.png");
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "theme should persist across refresh");

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const mobile = await mobileContext.newPage();
    await mobile.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
    const trigger = mobile.getByRole("button", { name: "Open navigation menu" });
    await trigger.click();
    await mobile.getByRole("dialog", { name: "Explore" }).waitFor();
    await capture(mobile, "mobile-menu.png", false);
    assert.equal(await trigger.getAttribute("aria-expanded"), "true");
    await mobile.keyboard.press("Escape");
    assert.equal(await trigger.getAttribute("aria-expanded"), "false", "Escape should close the mobile navigation");
    assert.equal(await trigger.evaluate((element) => document.activeElement === element), true, "focus should return to the menu trigger");
    await mobileContext.close();

    const infoPages = [
        ["about", "Useful things. Chosen with care."],
        ["help", "A little help, right here."],
        ["shipping", "Shipping & returns."],
        ["privacy", "Privacy, kept simple."],
    ];
    for (const [path, heading] of infoPages) {
        await page.goto(`${baseUrl}/${path}`, { waitUntil: "domcontentloaded" });
        await page.getByRole("heading", { name: heading }).waitFor();
        await capture(page, `${path}.png`);
    }

    await page.goto(`${baseUrl}/this-route-does-not-exist`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "404" }).waitFor();
    await capture(page, "not-found.png");
    assert.deepEqual(pageErrors, [], "the app should not produce uncaught browser errors");
    console.log("CLI smoke passed: routes, filters, cart, wishlist, checkout validation, confirmation, persistence, theme, mobile menu, info pages, and 404.");
    console.log("Screenshots captured: home, shop, product, wishlist, cart, checkout steps, confirmation, dark theme, mobile menu, info pages, and 404.");
} finally {
    await browser?.close();
    server.kill();
}
