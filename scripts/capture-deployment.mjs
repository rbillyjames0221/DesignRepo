import { chromium, devices } from "@playwright/test";
import fs from "node:fs/promises";

const URL = process.env.DEPLOYED_URL || "https://designrepo-rbillyjames0221s-projects.vercel.app";
const browser = await chromium.launch({ headless: true });
await fs.mkdir("screenshots", { recursive: true });

async function shot(path, filename, options = {}) {
  const width = options.width || 390;
  const height = options.height || 844;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: options.width ? 1 : 2,
    isMobile: !options.width,
    hasTouch: !options.width,
    colorScheme: options.dark ? "dark" : "light"
  });
  const page = await ctx.newPage();
  let ready = false;
  for (let i = 0; i < 15; i++) {
    try {
      const response = await page.goto(URL + path, { waitUntil: "domcontentloaded", timeout: 15000 });
      if (response?.status() === 200 && await page.locator("#main-content").count() > 0) {
        await page.locator("#main-content").waitFor({ state: "visible", timeout: 10000 });
        ready = true;
        break;
      }
    } catch (error) { console.log("Retry", i + 1, path, String(error).slice(0, 80)); }
    await page.waitForTimeout(2500);
  }
  if (!ready) throw new Error("Unable to open public deployment: " + URL + path);
  if (options.dark) {
    const toggle = page.getByRole("button", { name: "Switch to dark mode" });
    if (await toggle.count()) await toggle.click();
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: "screenshots/" + filename + ".png", fullPage: Boolean(options.fullPage), animations: "disabled" });
  console.log("Captured", path, filename, width + "x" + height, await page.title());
  await ctx.close();
}
try {
  await shot("/", "mobile-home", {});
  await shot("/components", "mobile-components", {});
  await shot("/components/button-primary", "mobile-button-code", {});
  await shot("/", "mobile-dark", { dark: true });
  await shot("/", "desktop-home", { width: 1440, height: 900 });
} finally { await browser.close(); }
