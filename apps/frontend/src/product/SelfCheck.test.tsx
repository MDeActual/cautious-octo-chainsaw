import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import SelfCheck from "./SelfCheck";
import { questions, reviewQuestions } from "./selfCheckModel";

describe("credential-free discovery", () => {
  it("treats absent and unknown responses as verification questions, never failures", () => {
    expect(reviewQuestions({})).toHaveLength(5);
    expect(reviewQuestions({ "admin-mfa": "unknown" }).every((q) => q.state === "verify")).toBe(true);
  });
  it("separates reported gaps from unverified positive answers", () => {
    const outcomes = reviewQuestions({ "admin-mfa": "no", "access-review": "partial", "device-protection": "yes" });
    expect(outcomes.map((q) => q.state)).toEqual(["review", "review", "reported", "verify", "verify"]);
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  });
  it("renders an evidence disclaimer and five questions in both languages without sign-in", () => {
    const en = renderToStaticMarkup(<MemoryRouter><SelfCheck lang="en" /></MemoryRouter>);
    const fr = renderToStaticMarkup(<MemoryRouter><SelfCheck lang="fr" /></MemoryRouter>);
    expect(en).toContain("SELF-REPORTED");
    expect(en).toContain("not Microsoft Secure Score");
    expect(fr).toContain("AUTOÉVALUATION");
    expect(fr).toContain("NON VÉRIFIÉE");
    expect(en.match(/<fieldset/g)).toHaveLength(5);
    expect(fr.match(/<fieldset/g)).toHaveLength(5);
    expect(en).not.toContain('type="email"');
  });
});
