// The generator ran cleanly on the current framework set.
import { describe, expect, it } from "vitest";
import manifest from "../build/manifest.json";
import stepmaps from "../build/stepmaps.json";

describe("generated agent prompts", () => {
  it("has no generator errors", () => expect(manifest.errors).toBe(0));
  it("covers ten agents and every framework", () => { expect(manifest.agents.length).toBe(10); expect(manifest.frameworks.length).toBe(46); });
  it("marks every step code, single call, agent or person", () => {
    for (const steps of Object.values(stepmaps)) for (const s of steps) expect(["code", "single call", "agent", "person"]).toContain(s.runs_as);
  });
});
