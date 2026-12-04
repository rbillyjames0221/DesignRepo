import { expect, test } from "@playwright/test";
import ts from "typescript";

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
  await expect(page.locator(".component-card")).toHaveCount(24);
  await expect(page.getByRole("button", { name: /Load 24 more/ })).toBeVisible();
  await page.getByRole("textbox", { name: "Filter components" }).fill("Primary button");
  await page.locator(".component-title-row").getByRole("link", { name: "Primary button", exact: true }).first().click();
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
  expect(payload.count).toBeGreaterThan(180);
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


test("template filters expose many full-page templates and render a real iframe", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/templates");
  await expect(page.getByRole("heading", { name: "A whole library of templates." })).toBeVisible();
  await expect(page.locator(".component-card")).toHaveCount(24);
  await page.getByRole("button", { name: "Dashboard", exact: true }).click();
  await expect(page.locator(".component-card").first()).toBeVisible();
  await page.getByRole("link", { name: "Open preview" }).first().click();
  await expect(page).toHaveURL(/\/preview\/tpl-/);
  await expect(page.locator("iframe.live-frame")).toBeVisible();
  await expect(page.frameLocator("iframe.live-frame").locator("body")).toBeVisible();
  await page.getByRole("button", { name: "Mobile 390px" }).click();
  await expect(page.locator(".live-screen")).toHaveCSS("max-width", "100%");
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await page.locator("#live-language").selectOption("Vue");
  await expect(page.locator(".live-code-area code")).toContainText("<template>");
  await page.getByRole("button", { name: "Copy code" }).click();
  const value = await page.evaluate(() => navigator.clipboard.readText());
  expect(value).toContain("<template>");
});

test("standalone template viewer is accessible on narrow mobile screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/tpl-hero-ai");
  await expect(page.getByRole("heading", { name: "AI product hero" })).toBeVisible();
  await expect(page.locator("iframe.live-frame")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.frameLocator("iframe.live-frame").getByRole("button", { name: /Try Askwise/ }).click();
  await expect(page.frameLocator("iframe.live-frame").locator("#demo-status")).toContainText("Interactive demo");
});


test("source API returns valid copyable React TSX and guidance for several recipes", async ({ request }) => {
  const ids = ["button-primary","button-electric","card-product","input-otp","pattern-data-table","tpl-hero-ai","tpl-analytics-dashboard","tpl-checkout","tpl-devops-dashboard"];
  for (const id of ids) {
    const response = await request.get("/api/recipes/" + id + "?language=React%20TSX");
    expect(response.ok(), id).toBeTruthy();
    const example = await response.json();
    expect(example.preview).toBe("/preview/" + id);
    expect(example.code).toContain("export default function");
    const output = ts.transpileModule(example.code, {
      fileName: id + ".tsx",
      reportDiagnostics: true,
      compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ES2022 }
    });
    const syntaxErrors = (output.diagnostics || []).filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
    expect(syntaxErrors.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")), id).toEqual([]);
    expect(output.outputText.length).toBeGreaterThan(20);
  }
});
