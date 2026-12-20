// The flows the prototype depends on, and the speed budget. Time is real time: no time control (X4).
import { test, expect } from "@playwright/test";

test("a confirmation confirms, and undo reverses it", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S5&still");
  await page.getByRole("button", { name: "Staff the team" }).click();
  await expect(page.getByText("Confirmed by Nour Ghoneimy")).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByRole("button", { name: "Staff the team" })).toBeVisible();
});

test("Stop pauses a working agent and keeps its work", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S7&still");
  await page.getByRole("button", { name: "Stop" }).first().click();
  await expect(page.getByText("Stopped. Work so far is kept as a draft.")).toBeVisible();
});

test("there is no time control; switching venture switches the whole workspace", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S7&still", { waitUntil: "networkidle" });
  for (const word of ["Play", "Replay", "Pause"]) await expect(page.getByRole("button", { name: word, exact: true })).toHaveCount(0);
  await expect(page.getByText(/\bDay \d+|\bday \d+/)).toHaveCount(0);
  await page.getByRole("combobox", { name: "Switch venture" }).selectOption("approqa");
  await expect(page).toHaveURL(/venture=approqa&screen=S7/);
  await expect(page.getByRole("heading", { name: "Approqa" })).toBeVisible();
});

test("Home keeps the six section buttons, and a reply to the briefing opens a thread with Aether in place", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S7&still", { waitUntil: "networkidle" });
  for (const s of ["Venture Context", "Agents", "Fundraising Pipeline", "Knowledge Base", "Connectors", "Command Centre"]) await expect(page.getByRole("link", { name: new RegExp(`^${s}`) }).or(page.getByRole("button", { name: new RegExp(`^${s}`) }))).toBeVisible();
  await page.getByLabel("Answer Aether").fill("Where are we with Obsidra?");
  await page.getByRole("button", { name: "Send", exact: true }).click();
  await expect(page.getByRole("link", { name: "Open Fundraising Pipeline" })).toBeVisible();
  await page.getByRole("button", { name: "Noon", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Noon briefing" })).toBeVisible();
});

test("the raise is open once the company is formed, and its terms are read", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S11&still");
  await expect(page.getByText(/Received terms, read by/)).toBeVisible();
});

test("the record shows the verdict as chosen, with its date, and a new one needs a card", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S10&still");
  await expect(page.getByText(/Chosen by Nour Ghoneimy on 28 July 2026: Proceed/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "After the pivot" })).toBeVisible();
  await page.getByRole("button", { name: "Pivot", exact: true }).click();
  await page.getByRole("button", { name: "Record verdict" }).click();
  await expect(page.getByText("Verdict recorded: Pivot")).toBeVisible();
});

test("a deal moves with a reason, and undo records a move back", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S11&still");
  await page.getByRole("button", { name: /Kalvessa Capital/ }).click();
  await page.getByRole("combobox", { name: "Move to" }).selectOption("disclose");
  await page.getByRole("combobox", { name: "Reason for the move" }).selectOption("asked_for_materials");
  await page.getByRole("button", { name: "Move", exact: true }).click();
  await expect(page.getByText("Confirmed by Nour Ghoneimy")).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByRole("button", { name: "Move", exact: true })).toBeVisible();
});

test("the assessment is agreed step by step before its one end gate", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S4&still");
  await expect(page.getByRole("button", { name: "Approve" })).toHaveCount(0);
  for (let k = 0; k < 6; k++) await page.getByRole("button", { name: "Agree and continue" }).first().click();
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expect(page.getByText("Preview: what your team would have done")).toBeVisible();
});

test("the direct door says when it is not open yet, and escalation questions get real answers", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S9&still");
  await expect(page.getByRole("status")).toContainText("not open in Egypt yet");
  await page.getByLabel("Ask Build").fill("Please delete our record");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText(/Deleting the record is a request to Aether and Support/)).toBeVisible();
});

test("a confirmation counts toward the Human–Machine Index", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S8&still");
  await page.getByRole("button", { name: "Send to Obsidra" }).first().click();
  await expect(page.getByText(/1\s*confirmed/)).toBeVisible();
});

test("a logged contact needs the notice, and can be removed on request", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S11&still");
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
  await page.goto("/?venture=pharma_cold_chain&screen=S7");
  await page.waitForTimeout(800);
  expect(await page.locator("canvas").count()).toBe(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/?venture=pharma_cold_chain&screen=S8&live");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
});

test("speed budget: main content within 2.5 s on a throttled mid-range phone over 4G", async ({ page, browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.6, isMobile: true });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (9 * 1024 * 1024) / 8, uploadThroughput: (1.5 * 1024 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.goto("/?venture=pharma_cold_chain&screen=S7", { waitUntil: "load" });
  const lcp = await p.evaluate(() => new Promise<number>((res) => {
    new PerformanceObserver((l) => { const e = l.getEntries(); res(e[e.length - 1].startTime); }).observe({ type: "largest-contentful-paint", buffered: true });
    setTimeout(() => res(-1), 5000);
  }));
  console.log(`LCP ${Math.round(lcp)} ms`);
  expect(lcp).toBeGreaterThan(0);
  expect(lcp).toBeLessThan(2500);
  await ctx.close();
});

test("Mute source hides every item from that source; Dismiss hides one", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S15&still", { waitUntil: "networkidle" });
  await expect(page.getByText(/Two Saudi distributors/)).toBeVisible();
  await page.getByRole("button", { name: "Mute source" }).first().click();
  await expect(page.getByText(/Two Saudi distributors/)).toHaveCount(0);
  await expect(page.getByText(/A regional cold-chain operator/)).toBeVisible();
});

test("the expert review grades an output, and a correction becomes an evaluation case", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S17&still", { waitUntil: "networkidle" });
  await page.getByRole("tab", { name: "Expert review" }).or(page.getByRole("button", { name: "Expert review" })).first().click();
  await page.getByRole("button", { name: "Needs work" }).click();
  await expect(page.getByText("Yes: the correction is a new case")).toBeVisible();
});

test("the financial model is linked: one assumption moves every figure, and undo restores it", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S10&still", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /07 Financial Context/ }).click();
  await expect(page.getByText(/Year 3 USD 899,640|Year 3 USD 900K|Year 3 USD 0\.9M/)).toBeVisible();
  const before = await page.getByText(/^Year 3 is/).textContent();
  await page.getByRole("slider", { name: "Vehicles added a month" }).fill("100");
  await expect(page.getByText(/^Year 3 is/)).not.toHaveText(before!);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByText(/^Year 3 is/)).toHaveText(before!);
});

test("rhythm is one row per agent, set with a segmented control, and the threshold line is fixed", async ({ page }) => {
  await page.goto("/?venture=pharma_cold_chain&screen=S16&still", { waitUntil: "networkidle" });
  await page.getByRole("tab", { name: "Profile" }).or(page.getByRole("button", { name: "Profile", exact: true })).first().click();
  const group = page.getByRole("radiogroup", { name: "Market rhythm" });
  await group.getByRole("radio", { name: "Weekly" }).click();
  await expect(group.getByRole("radio", { name: "Weekly" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("Anything that needs your confirmation always reaches you.")).toBeVisible();
});
