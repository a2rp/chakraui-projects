import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const root = process.cwd();
const output = resolve(root, "screenshots");
const origin = "http://127.0.0.1:5185";
const server = spawn(process.execPath, [resolve(root, "node_modules/vite/bin/vite.js"), "--host", "127.0.0.1", "--port", "5185", "--strictPort", "--bypass-lock"], { cwd: root, stdio: "ignore" });
let browser;

const waitForServer = async () => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
        try {
            const response = await fetch(origin);
            if (response.ok) return;
        } catch { /* server is still starting */ }
        await new Promise((resolveWait) => setTimeout(resolveWait, 250));
    }
    throw new Error("Vite server did not start at 127.0.0.1:5185");
};

const capture = async (page, name) => {
    await page.screenshot({ path: resolve(output, name), fullPage: true, animations: "disabled" });
    process.stdout.write(`Captured ${name}\n`);
};

try {
    await mkdir(output, { recursive: true });
    await waitForServer();
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    await page.goto(origin, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Good morning, Ashish" }).waitFor();
    await capture(page, "01-overview.png");

    await page.goto(`${origin}/courses`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Courses", exact: true }).waitFor();
    await capture(page, "02-courses.png");
    await page.getByRole("button", { name: "Add course" }).click();
    await page.getByRole("heading", { name: "Create course" }).waitFor();
    await page.screenshot({ path: resolve(output, "03-create-course.png"), fullPage: true, animations: "disabled" });

    await page.goto(`${origin}/courses/course-01`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Product Design Essentials" }).waitFor();
    await capture(page, "04-course-details.png");

    await page.goto(`${origin}/students`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Students", exact: true }).waitFor();
    await capture(page, "05-students.png");
    await page.getByRole("button", { name: "Add student" }).click();
    await page.getByRole("heading", { name: "Add student" }).waitFor();
    await page.screenshot({ path: resolve(output, "06-enroll-student.png"), fullPage: true, animations: "disabled" });

    await page.goto(`${origin}/students/student-01`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Ava Thompson" }).waitFor();
    await page.getByRole("button", { name: "+10%" }).click();
    await capture(page, "07-student-progress.png");

    await page.goto(`${origin}/reports`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Reports", exact: true }).waitFor();
    await capture(page, "08-reports.png");
    await page.goto(`${origin}/settings`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Settings", exact: true }).waitFor();
    await capture(page, "09-settings.png");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("navigation", { name: "Main navigation" }).last().waitFor({ state: "visible" });
    await page.screenshot({ path: resolve(output, "10-mobile-menu.png"), fullPage: true, animations: "disabled" });
} finally {
    await browser?.close();
    server.kill();
}
