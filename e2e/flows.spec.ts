// The flows the demo depends on, and the speed budget.
import { test, expect } from "@playwright/test";

test("a confirmation confirms, and undo reverses it", async ({ page }) => {
  await page.goto("/?chapter=day1&screen=S5&still");
  await page.getByRole("button", { name: "Staff the team" }).click();
  await expect(page.getByText("Confirmed by Nour Halim")).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByRole("button", { name: "Staff the team" })).toBeVisible();
});

test("Stop pauses a working agent and keeps its work", async ({ page }) => {
  await page.goto("/?chapter=week1&screen=S7&still");
  await page.getByRole("button", { name: "Stop" }).first().click();
  await expect(page.getByText("Stopped. Work so far is kept as a draft.")).toBeVisible();
});

test("the arrow keys step through the year", async ({ page }) => {
  await page.goto("/?chapter=day1&screen=S6&still", { waitUntil: "networkidle" });
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/chapter=week1&screen=S7/);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(/chapter=day1&screen=S6/);
});

test("the raise stays closed until the company is formed", async ({ page }) => {
  await page.goto("/?chapter=month3&screen=S10&still");
  await page.getByRole("button", { name: /Investment readiness/ }).first().click();
  await expect(page.getByText("Blocked: the deck, valuation and data room are not produced")).toBeVisible();
  await expect(page.getByText("The valuation is blocked, and not produced")).toBeVisible();
});

test("the month replays from the record: the verdict chosen on day 60 shows at month 3, and a new one needs a card", async ({ page }) => {
  await page.goto("/?chapter=month3&screen=S10&still");
  await expect(page.getByText(/Chosen by Nour Halim on day 60: Proceed/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "After the pivot" })).toBeVisible();
  await page.getByRole("button", { name: "Pivot", exact: true }).click();
  await page.getByRole("button", { name: "Record verdict" }).click();
  await expect(page.getByText("Verdict recorded: Pivot")).toBeVisible();
});

test("a deal moves with a reason, and undo records a move back", async ({ page }) => {
  await page.goto("/?chapter=raise&screen=S11&still");
  await page.getByRole("button", { name: /Mariam Sobhy/ }).click();
  await page.getByRole("combobox", { name: "Move to" }).selectOption("data_room_shared");
  await page.getByRole("combobox", { name: "Reason for the move" }).selectOption("asked_for_materials");
  await page.getByRole("button", { name: "Move", exact: true }).click();
  await expect(page.getByText("Confirmed by Nour Halim")).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByRole("button", { name: "Move", exact: true })).toBeVisible();
});

test("the assessment is agreed step by step before its one end gate", async ({ page }) => {
  await page.goto("/?chapter=day1&screen=S4&still");
  await expect(page.getByRole("button", { name: "Approve" })).toHaveCount(0);
  for (let k = 0; k < 6; k++) await page.getByRole("button", { name: "Agree and continue" }).first().click();
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expect(page.getByText("Preview: what your team would have done")).toBeVisible();
});

test("the direct door shows its flag, and escalation questions get real answers", async ({ page }) => {
  await page.goto("/?chapter=week1&screen=S9&still");
  await expect(page.getByRole("status")).toContainText("off in Egypt");
  await page.getByLabel("Ask Build").fill("Please delete our record");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText(/Deleting the record is a request to Aether and Support/)).toBeVisible();
});

test("a confirmation counts toward the Human–Machine Index", async ({ page }) => {
  await page.goto("/?chapter=week1&screen=S8&still");
  await page.getByRole("button", { name: "Publish" }).first().click();
  await expect(page.getByText(/1\s*confirmed/)).toBeVisible();
});

test("a logged contact needs the notice, and can be removed on request", async ({ page }) => {
  await page.goto("/?chapter=raise&screen=S11&still");
  await page.getByLabel("Name").fill("Lina Kamal");
  await page.getByLabel("Organisation").fill("An angel network (illustrative)");
  await page.getByRole("button", { name: "Log contact" }).click();
  await expect(page.getByText("Tick that the contact was given the notice.")).toBeVisible();
  await page.getByLabel(/Notice given/).check();
  await page.getByRole("button", { name: "Log contact" }).click();
  await page.getByRole("button", { name: "They asked to be removed" }).click();
  await expect(page.getByText(/Removal requested/)).toBeVisible();
});

test("reduced motion keeps the still; otherwise the 3D twin loads", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?chapter=week1&screen=S7");
  await page.waitForTimeout(800);
  expect(await page.locator("canvas").count()).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/?chapter=week1&screen=S8&live");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
});

test("speed budget: main content within 2.5 s on a throttled mid-range phone over 4G", async ({ page, browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.6, isMobile: true });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (9 * 1024 * 1024) / 8, uploadThroughput: (1.5 * 1024 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.goto("/?chapter=week1&screen=S7", { waitUntil: "load" });
  const lcp = await p.evaluate(() => new Promise<number>((res) => {
    new PerformanceObserver((l) => { const e = l.getEntries(); res(e[e.length - 1].startTime); }).observe({ type: "largest-contentful-paint", buffered: true });
    setTimeout(() => res(-1), 5000);
  }));
  console.log(`LCP ${Math.round(lcp)} ms`);
  expect(lcp).toBeGreaterThan(0);
  expect(lcp).toBeLessThan(2500);
  await ctx.close();
});
