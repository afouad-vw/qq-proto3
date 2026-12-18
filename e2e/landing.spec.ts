// The landing page: accessible in both modes, nothing invisible, the two-step form, the speed budget.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const mode of ["dark", "light"] as const) {
  test(`landing ${mode}: loads, accessible, matches snapshot`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
    await page.goto("/landing?still", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toHaveText("Capital formation, run with your own specialised team of AI agents.");
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
    expect(errors).toEqual([]);
    await expect(page).toHaveScreenshot(`landing-${mode}.png`, { fullPage: true });
  });
}

test("words the page must never use", async ({ page }) => {
  await page.goto("/landing?still");
  const text = ((await page.locator("main").textContent()) ?? "").toLowerCase() + ((await page.locator("header").textContent()) ?? "").toLowerCase();
  for (const w of ["waiting list", "waitlist", "free plan", "free trial", "free tier", "24/7", "verified by quidquo", "mvp", "seniors", "sub-agents"]) expect(text).not.toContain(w);
  expect(text.match(/\$\d+/g) ?? []).toEqual(["$79"]); // the only price, in the cost answer
});

test("the hero's stage lights up How it works and fills the form; both steps send", async ({ page }) => {
  await page.goto("/landing?still");
  await page.getByRole("button", { name: "Idea", exact: true }).click();
  await expect(page.locator("#how ul li", { hasText: "Shaping the idea" })).toContainText("(where you are)");
  await page.getByRole("button", { name: "Request access" }).first().click();
  await page.getByLabel("Work email").fill("founder@example.com");
  await expect(page.getByLabel("Stage")).toHaveValue("Idea");
  await page.locator("#join").getByRole("button", { name: "Request access" }).click();
  await expect(page.getByText("These questions are needed to be considered")).toBeVisible();
  await page.getByLabel("Name", { exact: true }).fill("Test Founder");
  await page.getByRole("button", { name: "Let's QuidQuo" }).click();
  await expect(page.locator("#err-ticks")).toContainText("Both ticks are needed");
  await page.getByLabel("I can share real documents during the beta").check();
  await page.getByLabel("I can join a short interview").check();
  await page.getByRole("button", { name: "Let's QuidQuo" }).click();
  await expect(page.getByText("Request received.")).toBeVisible();
});

test("the privacy page shows its draft banner until counsel confirms, in English and Arabic", async ({ page }) => {
  await page.goto("/landing/privacy");
  await expect(page.getByRole("note")).toContainText("Draft for counsel");
  await expect(page.getByRole("heading", { name: "Who we are" })).toBeVisible();
  await expect(page.locator('section[lang="ar"]')).toContainText("من نحن");
  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
});

test("the page switches mode, slides from today to with QuidQuo, and shares with an image", async ({ page, request }) => {
  await page.goto("/landing?still");
  const before = await page.evaluate(() => document.documentElement.dataset.mode ?? "system");
  await page.getByRole("button", { name: "Switch light or dark mode" }).click();
  expect(await page.evaluate(() => document.documentElement.dataset.mode)).not.toBe(before);
  const slider = page.getByRole("slider", { name: "Slide from today to with QuidQuo" });
  await slider.fill("0");
  await expect(slider).toHaveAttribute("aria-valuetext", "Today");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toBeTruthy();
  const r = await request.get(new URL(og!).pathname);
  expect(r.headers()["content-type"]).toContain("image/png");
});

test("landing speed budget on a throttled phone over 4G", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.6, isMobile: true });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (9 * 1024 * 1024) / 8, uploadThroughput: (1.5 * 1024 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.goto("/landing", { waitUntil: "load" });
  const m = await p.evaluate(() => new Promise<{ lcp: number; cls: number }>((res) => {
    let lcp = -1, cls = 0;
    new PerformanceObserver((l) => { const e = l.getEntries(); lcp = e[e.length - 1].startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!e.hadRecentInput) cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    setTimeout(() => res({ lcp, cls }), 3000);
  }));
  console.log(`landing LCP ${Math.round(m.lcp)} ms, CLS ${m.cls.toFixed(3)}`);
  expect(m.lcp).toBeGreaterThan(0); expect(m.lcp).toBeLessThan(2500); expect(m.cls).toBeLessThan(0.1);
  // On phone, Request access stays fixed at the bottom after the hero.
  await p.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5)); await p.waitForTimeout(300);
  await expect(p.locator("div.fixed.bottom-0 button", { hasText: "Request access" })).toBeVisible();
  await ctx.close();
});
