import { chromium } from "playwright";

declare const require: (id: string) => unknown;
declare const process: { env: Record<string, string | undefined> };

const { readFileSync } = require("node:fs") as {
    readFileSync(path: string, encoding: string): string;
};

function loadEnvFile(path = ".env") {
    try {
        for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
            const match = line.match(/^\s*([^#=\s]+)\s*=\s*["']?(.*?)["']?\s*$/);
            if (match && process.env[match[1]] === undefined) {
                process.env[match[1]] = match[2];
            }
        }
    } catch {
        // Environment variables may already be provided by the shell.
    }
}

loadEnvFile();

const env = (globalThis as typeof globalThis & {
    process: { env: Record<string, string | undefined> };
}).process.env;

function requireEnv(name: string): string {
    const value = env[name];
    return value!;
}

const VWO_USER = requireEnv('VWO_USER');
const VWO_PASS = requireEnv('VWO_PASS');

async function saveSession() {
     let browser = await chromium.launch({ headless: false });
     let context = await browser.newContext();
     let page = await context.newPage();
     await page.goto("https://app.wingify.com/#/login");

    await page.fill("#login-username", VWO_USER);
    await page.fill("#login-password", VWO_PASS);

    await page.click("#js-login-btn");
    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });

    await context.storageState({ path: "./user-session.json" });
    console.log("Session saved to user-session.json ✅");

    await browser.close();
}
saveSession();