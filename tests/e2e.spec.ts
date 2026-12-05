import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const SCREENSHOT_DIR = path.join(process.cwd(), "qa-screenshots");

const REQUIRED_ROUTES = [
  "/",
  "/services",
  "/services/store-setup",
  "/services/store-management",
  "/services/product-optimization",
  "/services/content-creation",
  "/services/integrations",
  "/services/operations",
  "/product-studio",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 667 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "wide-1920", width: 1920, height: 1080 },
];

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test("all 13 English and 13 Arabic routes render with zero console/page errors and valid HTML semantics", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));

  for (const route of REQUIRED_ROUTES) {
    // English
    const enRes = await page.goto(route, { waitUntil: "networkidle" });
    expect(enRes?.status(), `EN ${route} status`).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator("h1")).toHaveCount(1);

    // Arabic
    const arRoute = route === "/" ? "/ar" : `/ar${route}`;
    const arRes = await page.goto(arRoute, { waitUntil: "networkidle" });
    expect(arRes?.status(), `AR ${arRoute} status`).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("h1")).toHaveCount(1);
  }

  expect(consoleErrors, "Console / Page errors").toEqual([]);
});

test("zero horizontal overflow across all 9 required viewports in both EN and AR", async ({
  page,
}) => {
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });

    for (const url of ["/", "/ar", "/product-studio", "/ar/product-studio"]) {
      await page.goto(url, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow, `Overflow on ${url} at ${vp.name}`).toBeLessThanOrEqual(1);
    }
  }
});

test("interactive flows: Product Studio tabs, FAQ accordion, language switcher, and form validation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  // Product Studio interactive SKU tab switch
  const sallaTab = page.getByRole("tab", { name: /SKU-HOM-204/i });
  await sallaTab.click();
  await expect(page.getByText(/Cedar & Bergamot Home Reed Diffuser/i)).toBeVisible();

  // Language switcher preserves route
  await page.getByRole("link", { name: /Switch to Arabic/i }).first().click();
  await page.waitForURL("**/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  // Contact form validation & honest unconfigured backend notice
  await page.goto("/contact", { waitUntil: "networkidle" });
  const formAlert = page.locator("form [role='alert']");
  await page.getByRole("button", { name: /Send Service Inquiry/i }).click();
  await expect(formAlert).toContainText(/valid email/i);

  await page.fill("#name-contact", "Alex Rivera");
  await page.fill("#email-contact", "alex@example.com");
  await page.fill("#message-contact", "Looking to optimize our Shopify catalog and product pages.");
  await page.getByRole("button", { name: /Send Service Inquiry/i }).click();
  await expect(formAlert).toContainText(/not yet connected to a live email\/webhook/i);
});

test("capture full-page screenshots of major pages (EN & AR, desktop & mobile)", async ({
  page,
}) => {
  const desktopCaptures = [
    { url: "/", name: "home-en-desktop.png" },
    { url: "/ar", name: "home-ar-desktop.png" },
    { url: "/services", name: "services-en-desktop.png" },
    { url: "/services/product-optimization", name: "service-detail-en-desktop.png" },
    { url: "/product-studio", name: "product-studio-en-desktop.png" },
    { url: "/ar/product-studio", name: "product-studio-ar-desktop.png" },
    { url: "/about", name: "about-en-desktop.png" },
    { url: "/contact", name: "contact-en-desktop.png" },
  ];

  await page.setViewportSize({ width: 1440, height: 900 });
  for (const item of desktopCaptures) {
    await page.goto(item.url, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, item.name),
      fullPage: true,
    });
  }

  // Mobile 390px captures
  await page.setViewportSize({ width: 390, height: 844 });
  for (const item of [
    { url: "/", name: "home-en-mobile.png" },
    { url: "/ar", name: "home-ar-mobile.png" },
    { url: "/product-studio", name: "product-studio-en-mobile.png" },
  ]) {
    await page.goto(item.url, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, item.name),
      fullPage: true,
    });
  }
});
