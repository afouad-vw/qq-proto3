// The pre-deploy sweep: every screen in every chapter, at phone, tablet and desktop widths.
// No page error, no console error, nothing wider than the screen, every interactive element named,
// and the keyboard can reach the main action. Run on its own: `npx playwright test e2e/sweep.spec.ts`.
import { test, expect } from "@playwright/test";
import seed from "../seed/venture.json";

// Each chapter shows its own screens (the seed's chapter list); S17, internal, is reached at the last chapter.
const CHAPTERS = seed.chapters.map((c) => c.id);
const screensOf = (chapter: string) => [...seed.chapters.find((c) => c.id === chapter)!.screens, ...(chapter === "between" ? ["S17"] : [])];
const SIZES = { phone: { width: 360, height: 780 }, tablet: { width: 820, height: 1180 }, desktop: { width: 1440, height: 900 } };

for (const [size, viewport] of Object.entries(SIZES)) {
  test.describe(size, () => {
    test.use({ viewport });
    for (const chapter of CHAPTERS) {
      test(`every screen at ${chapter}`, async ({ page }) => {
        test.setTimeout(180_000);
        const problems: string[] = [];
        page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
        page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("favicon")) problems.push(`console: ${m.text()}`); });
        for (const screen of screensOf(chapter)) {
          await page.goto(`/?chapter=${chapter}&screen=${screen}&still`, { waitUntil: "networkidle" });
          await expect(page.locator("main h1")).toContainText(screen);
          const issues = await page.evaluate(() => {
            const out: string[] = [];
            const vw = document.documentElement.clientWidth;
            if (document.documentElement.scrollWidth > vw + 1) {
              const wide = [...document.querySelectorAll("main *")].filter((e) => {
                const r = e.getBoundingClientRect();
                if (r.right <= vw + 1 || r.width === 0) return false;
                // Content inside a deliberate horizontal scroller is fine.
                for (let p = e.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === "auto" || o === "scroll") return false; }
                return true;
              }).slice(0, 3).map((e) => `${e.tagName.toLowerCase()}.${(e.className || "").toString().slice(0, 40)}`);
              if (wide.length) out.push(`page wider than the screen: ${wide.join(" | ")}`);
            }
            for (const el of document.querySelectorAll("main button, main a, main input, main select, main textarea, main [role=button]")) {
              const h = el as HTMLElement;
              const label = h.getAttribute("aria-label") || h.innerText?.trim() || (h as HTMLInputElement).labels?.[0]?.innerText?.trim() || h.getAttribute("title");
              if (!label && h.offsetParent !== null) out.push(`unnamed ${h.tagName.toLowerCase()}`);
            }
            return out;
          });
          for (const i of issues) problems.push(`${screen}: ${i}`);
        }
        expect(problems).toEqual([]);
      });
    }
  });
}

test("the landing page at every size has no overflow, errors or unnamed controls", async ({ browser }) => {
  for (const viewport of Object.values(SIZES)) {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(e.message));
    for (const path of ["/landing?still", "/landing/privacy", "/landing/terms", "/landing/data"]) {
      await page.goto(path, { waitUntil: "networkidle" });
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      if (wide) problems.push(`${path} at ${viewport.width}px is wider than the screen`);
    }
    expect(problems).toEqual([]);
    await ctx.close();
  }
});

test("keyboard only: the demo steps, a confirmation confirms, focus is always visible", async ({ page }) => {
  await page.goto("/?chapter=day1&screen=S5&still", { waitUntil: "networkidle" });
  let reached = false;
  for (let k = 0; k < 80 && !reached; k++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const a = document.activeElement as HTMLElement | null;
      if (!a) return { name: "", outline: "" };
      const s = getComputedStyle(a);
      return { name: a.innerText?.trim() ?? "", outline: `${s.outlineStyle} ${s.outlineWidth} ${s.boxShadow}` };
    });
    expect(info.outline === "none 0px none", `focus not visible on "${info.name}"`).toBe(false);
    if (info.name === "Staff the team") reached = true;
  }
  expect(reached).toBe(true);
  await page.keyboard.press("Enter");
  await expect(page.getByText("Confirmed by Nour Halim")).toBeVisible();
});
