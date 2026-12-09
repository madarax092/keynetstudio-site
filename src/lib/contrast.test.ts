import { describe, it, expect } from "vitest";
import { contrastRatio } from "./contrast";

describe("contrastRatio", () => {
  it("body text on ink passes AAA", () => {
    expect(contrastRatio("#ece8e0", "#111214")).toBeGreaterThanOrEqual(7);
  });
  it("gold-light on ink passes AA", () => {
    expect(contrastRatio("#c4a574", "#111214")).toBeGreaterThanOrEqual(4.5);
  });
  it("muted on ink passes AA", () => {
    expect(contrastRatio("#9a968d", "#111214")).toBeGreaterThanOrEqual(4.5);
  });
  it("gold on paper fails AA, so gold is not used for text on light", () => {
    expect(contrastRatio("#a98a57", "#efebe4")).toBeLessThan(4.5);
  });
});
