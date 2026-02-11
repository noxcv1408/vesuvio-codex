import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validators";

describe("contactSchema", () => {
  it("accepts valid payload", () => {
    const payload = {
      name: "Mario Rossi",
      email: "mario@example.com",
      company: "Acme",
      message: "We need a website redesign and SEO strategy for local visibility.",
      serviceInterest: "seo",
      budget: "5k-15k",
      website: "",
    };
    expect(contactSchema.safeParse(payload).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const payload = {
      name: "A",
      email: "bad-email",
      message: "short",
      serviceInterest: "seo",
      website: "",
    };
    expect(contactSchema.safeParse(payload).success).toBe(false);
  });
});
