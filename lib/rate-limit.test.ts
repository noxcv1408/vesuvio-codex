import { describe, expect, it } from "vitest";
import { __resetRateLimitStore, checkRateLimit } from "@/lib/rate-limit";

describe("checkRateLimit", () => {
  it("blocks once the request limit is exceeded", () => {
    __resetRateLimitStore();
    const key = "ip:test";
    expect(checkRateLimit(key, 2, 1000).ok).toBe(true);
    expect(checkRateLimit(key, 2, 1000).ok).toBe(true);
    expect(checkRateLimit(key, 2, 1000).ok).toBe(false);
  });
});
