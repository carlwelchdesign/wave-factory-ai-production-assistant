import { describe, expect, it } from "vitest";

import { isProductionBrief, validateProductionRequest } from "./validation";

const validRequest = {
  projectName: "Night Drive",
  objective: "Create a clearer chorus lift.",
  stage: "arrangement",
  genre: "Electronic pop",
  constraints: "Keep the lead vocal and current tempo.",
  sourceNotes: "The chorus should feel wider without becoming louder.",
};

describe("validateProductionRequest", () => {
  it("normalizes a valid request", () => {
    const result = validateProductionRequest({
      ...validRequest,
      projectName: "  Night Drive  ",
    });

    expect(result).toEqual({
      ok: true,
      value: validRequest,
    });
  });

  it("rejects missing fields and an unknown stage", () => {
    const result = validateProductionRequest({ stage: "publishing" });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.stage).toMatch(/valid production stage/i);
      expect(result.errors.projectName).toBeDefined();
    }
  });

  it("rejects oversized source notes", () => {
    const result = validateProductionRequest({
      ...validRequest,
      sourceNotes: "x".repeat(8_001),
    });

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.sourceNotes).toMatch(/8,000/);
  });
});

describe("isProductionBrief", () => {
  it("accepts the bounded draft shape", () => {
    expect(
      isProductionBrief({
        title: "Chorus lift plan",
        summary: "Build contrast before adding level.",
        priorities: ["Create contrast"],
        steps: ["Mute the pad in the pre-chorus"],
        risks: [],
        questions: ["Can the bass part change?"],
        sources: [{ label: "General practice", note: "No private corpus used." }],
        status: "draft",
      }),
    ).toBe(true);
  });

  it("rejects a non-draft response", () => {
    expect(
      isProductionBrief({
        title: "Plan",
        summary: "Summary",
        priorities: ["One"],
        steps: ["Two"],
        risks: [],
        questions: [],
        sources: [],
        status: "published",
      }),
    ).toBe(false);
  });
});
