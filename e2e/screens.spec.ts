// Every screen: loads without errors, has no WCAG 2.2 AA failure (axe), and matches its visual snapshot.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Pharma Cold Chain Record, the deepest record, on all 17 screens; the original's other ventures on the screens their record carries.
const SEQ: [string, string][] = [...Array.from({ length: 17 }, (_, k) => ["pharma_cold_chain", `S${k + 1}`] as [string, string]),
  ["haulvine", "S7"], ["haulvine", "S11"], ["approqa", "S14"], ["harfora", "S7"], ["routanza", "S10"], ["crunavi_foods", "S15"]];

for (const mode of ["dark", "light"] as const) {
  for (const [venture, screen] of SEQ) {
    const name = venture === "pharma_cold_chain" ? screen : `${venture}-${screen}`;
    test(`${name} ${mode}: loads, accessible, matches snapshot`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("favicon")) errors.push(m.text()); });
      await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
      await page.goto(`/?venture=${venture}&screen=${screen}&still`, { waitUntil: "networkidle" });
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
      await expect(page).toHaveScreenshot(`${name}-${mode}.png`, { fullPage: true });
    });
  }
}
