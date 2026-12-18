// Brand values typed into tokens/tokens.json must keep actions readable (WCAG 2.2 AA, 4.5:1 for text).
import { describe, expect, it } from "vitest";
import t from "../tokens/tokens.json";

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

describe("brand colours", () => {
  it("Lime actions read on Carbon (dark mode)", () => expect(ratio(t.color.lime.value, t.color.carbon.value)).toBeGreaterThanOrEqual(4.5));
  it("Carbon text reads on Lime buttons", () => expect(ratio(t.color.carbon.value, t.color.lime.value)).toBeGreaterThanOrEqual(4.5));
  it("Olive actions read on Bone (light mode)", () => expect(ratio(t.color.olive.value, t.color.bone.value)).toBeGreaterThanOrEqual(4.5));
});
