// Every screen: loads without errors, has no WCAG 2.2 AA failure (axe), and matches its visual snapshot.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SEQ: [string, string][] = [["day1","S1"],["day1","S2"],["day1","S3"],["day1","S4"],["day1","S5"],["day1","S6"],["week1","S7"],["week1","S8"],["week1","S9"],["month3","S10"],["month3","S16"],["raise","S11"],["raise","S12"],["raise","S13"],["close","S14"],["between","S15"],["between","S17"]];

for (const mode of ["dark", "light"] as const) {
  for (const [chapter, screen] of SEQ) {
    test(`${screen} ${mode}: loads, accessible, matches snapshot`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("favicon")) errors.push(m.text()); });
      await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
      await page.goto(`/?chapter=${chapter}&screen=${screen}&still`, { waitUntil: "networkidle" });
      await expect(page.locator("main h1")).toContainText(screen);
      // Nothing on the screen may be left transparent (opacity counts as visible to Playwright, not to people).
      await page.waitForTimeout(400);
      const hidden = await page.evaluate(() => [...document.querySelectorAll("main *")]
        .filter((e) => Number(getComputedStyle(e).opacity) < 0.05 && (e as HTMLElement).innerText?.trim())
        .map((e) => (e as HTMLElement).innerText.trim().slice(0, 40)));
      expect(hidden).toEqual([]);
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
      expect(errors).toEqual([]);
      await expect(page).toHaveScreenshot(`${screen}-${mode}.png`, { fullPage: true });
    });
  }
}
