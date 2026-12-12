import { describe, expect, it } from "vitest";
import { buildInquiry } from "./inquiryData";
import type { InquiryFields } from "./inquiryData";

const fields: InquiryFields = {
  name: "Sam", email: "", kind: "", description: "I would like to build a shop.",
  timeline: "", website: "",
};
const recipient = "hello@example.org";

describe("project inquiry", () => {
  it("encodes an editable email draft and keeps user content out of mail headers", () => {
    const result = buildInquiry({ ...fields, description: "Research & development?\nSome details &bcc=other@example.org" }, recipient);
    const mail = new URL(result.href);
    expect(result.errors).toEqual({});
    expect(mail.pathname).toBe(recipient);
    expect(mail.searchParams.get("subject")).toBe("Project inquiry from Sam");
    expect(mail.searchParams.get("body")).toBe(result.draft);
    expect(mail.searchParams.has("bcc")).toBe(false);
    expect(result.draft).not.toContain("Timing");
  });

  it("identifies invalid fields, including whitespace-only content", () => {
    const result = buildInquiry({ ...fields, name: "  ", email: "sam@", description: " " }, recipient);
    expect(Object.keys(result.errors)).toEqual(["name", "email", "description"]);
  });

  it("rejects extra headers and automated honeypot submissions", () => {
    expect(buildInquiry({ ...fields, name: "Sam\nBcc: example" }, recipient).errors.name).toBeTruthy();
    expect(buildInquiry({ ...fields, website: "filled" }, recipient).errors.description).toBeTruthy();
  });
});
