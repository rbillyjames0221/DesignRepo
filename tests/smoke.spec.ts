import { expect, test } from "@playwright/test";

test("homepage and navigation render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Good design is/ })).toBeVisible();
  await page.getByRole("link", { name: /Explore components/ }).first().click();
  await expect(page).toHaveURL(/\/components$/);
  await expect(page.locator(".component-card").first()).toBeVisible();
});

test("component gallery filters and detail code work", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components");
  await page.getByRole("button", { name: "Buttons", exact: true }).click();
  await expect(page.locator(".component-card")).toHaveCount(9);
  await page.getByRole("link", { name: "Primary button" }).first().click();
  await expect(page).toHaveURL(/\/components\/button-primary$/);
  await expect(page.getByRole("heading", { name: "Primary button" })).toBeVisible();
  await page.getByRole("button", { name: "Copy React TSX source code" }).click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toContain("dr-primary");
  await page.getByRole("button", { name: "HTML + CSS" }).click();
  await expect(page.getByText("<style>", { exact: false }).first()).toBeVisible();
});

test("command menu and theme setting work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Search DesignRepo" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Search the repository" }).fill("gradient");
  await page.getByRole("link", { name: /Gradient button/ }).click();
  await expect(page).toHaveURL(/\/components\/button-gradient$/);
});

test("the catalog API returns actual metadata", async ({ request }) => {
  const response = await request.get("/api/catalog");
  expect(response.ok()).toBeTruthy();
  const payload = await response.json();
  expect(payload.count).toBeGreaterThan(20);
  expect(payload.items).toHaveLength(payload.count);
  expect(payload.items.some((item: { id: string }) => item.id === "button-primary")).toBeTruthy();
});

test("integrations expose Node and Rust API samples", async ({ page }) => {
  await page.goto("/integrations");
  await expect(page.getByRole("heading", { name: "One library. Many stacks." })).toBeVisible();
  await page.getByRole("button", { name: /View code/ }).nth(1).click();
  await expect(page.getByText("use axum::{routing::get", { exact: false })).toBeVisible();
});

for (const width of [320, 390, 768, 1280]) {
  test("responsive layout has no horizontal page overflow at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Good design is/ })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    if (width <= 1080) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await expect(page.getByRole("dialog", { name: "Main navigation" })).toBeVisible();
    }
  });
}
