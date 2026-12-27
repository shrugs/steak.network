import { expect, test } from "@playwright/test";

test("renders every section with working images and local links", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Proofs of Steak");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://steak.network/");
  await expect(page.locator("section")).toHaveCount(8);
  await expect(page.getByText("This is a joke project from 2017, kept alive for posterity.")).toBeInViewport();

  const urls = await page.evaluate(() => [
    "/images/hero.jpg",
    "/images/meta.jpg",
    "/assets/easter.mp3",
    ...[...document.images].map((img) => img.getAttribute("src")!),
    ...[...document.querySelectorAll('a[href^="/"], link[rel*="icon"]')].map((el) => el.getAttribute("href")!),
  ]);
  for (const url of new Set(urls)) expect((await request.get(url)).status(), url).toBe(200);

  const anchors = await page.locator('a[href^="#"]').evaluateAll((els) => els.map((el) => el.getAttribute("href")!));
  for (const anchor of anchors) await expect(page.locator(anchor)).toHaveCount(1);
});

test("particles appear in the hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header canvas")).toBeHidden();
  await expect(page.locator("header canvas")).toBeVisible({ timeout: 10_000 });
});

test("clicking the steak token cannot be stopped", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#ico button").click();
  await expect(page.getByTestId("easter-egg")).toBeVisible();
  await expect.poll(() => page.locator("audio").evaluate((audio: HTMLAudioElement) => audio.currentTime)).toBeGreaterThan(0);
  await expect(page.getByText("No, you can't stop this.")).toBeVisible({ timeout: 15_000 });
});

test("fits a phone without sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
