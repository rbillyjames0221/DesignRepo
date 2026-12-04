import { chromium } from "@playwright/test";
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
  for (let i = 0; i < 65; i++) {
    try {
      const response = await page.goto(URL + path, { waitUntil: "domcontentloaded", timeout: 15000 });
      if (response?.status() === 200) {
        const root = page.locator("#main-content, .live-page");
        if (await root.count() > 0) {
          await root.first().waitFor({ state: "visible", timeout: 10000 });
          if (path === "/templates") {
            const count = await page.locator(".component-card").count();
            if (count < 15) throw new Error("Updated template catalog is not deployed yet");
            const heading = (await page.locator(".component-card .component-title-row h3").first().textContent()) || "";
            if (!heading.includes("Studio SaaS landing")) throw new Error("New-first curated template order is not deployed yet: " + heading);
          }
          if (path.startsWith("/preview/")) {
            await page.locator("iframe.live-frame").waitFor({ state: "visible", timeout: 15000 });
            await page.frameLocator("iframe.live-frame").locator("body").waitFor({ state: "visible", timeout: 10000 });
          }
          ready = true;
          break;
        }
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
  await shot("/templates", "mobile-templates", {});
  await shot("/preview/tpl-hero-ai", "mobile-ai-template-preview", { fullPage: true });
  await shot("/preview/tpl-analytics-dashboard", "mobile-dashboard-preview", { fullPage: true });
  await shot("/preview/tpl-pricing-full", "mobile-pricing-preview", { fullPage: true });
  await shot("/components/button-primary", "mobile-button-code", {});
  await shot("/", "mobile-dark", { dark: true });
  await shot("/", "desktop-home", { width: 1440, height: 900 });
  await shot("/templates", "desktop-templates", { width: 1440, height: 900 });
  await shot("/preview/tpl-analytics-dashboard", "desktop-dashboard-preview", { width: 1440, height: 900, fullPage: true });
  await shot("/preview/tpl-commerce-home", "desktop-store-preview", { width: 1440, height: 900, fullPage: true });
} finally { await browser.close(); }
