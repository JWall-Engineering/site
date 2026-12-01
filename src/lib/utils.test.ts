import { describe, expect, it } from "vitest";
import { copyrightYears, withBase } from "./utils";

describe("withBase", () => {
  it("returns root-relative paths unchanged when base is /", () => {
    expect(withBase("/", "/")).toBe("/");
    expect(withBase("/blog", "/")).toBe("/blog");
    expect(withBase("/#work", "/")).toBe("/#work");
  });

  it("prefixes root-relative paths with the base", () => {
    expect(withBase("/", "/pr-9")).toBe("/pr-9/");
    expect(withBase("/blog", "/pr-9")).toBe("/pr-9/blog");
    expect(withBase("/#work", "/pr-9")).toBe("/pr-9/#work");
    expect(withBase("/jwall-engineering-avatar.png", "/pr-9")).toBe(
      "/pr-9/jwall-engineering-avatar.png",
    );
  });

  it("tolerates a trailing slash on the base", () => {
    expect(withBase("/blog", "/pr-9/")).toBe("/pr-9/blog");
    expect(withBase("/", "/pr-9/")).toBe("/pr-9/");
  });

  it("leaves absolute URLs, mailto links and fragments alone", () => {
    expect(withBase("https://github.com/jwallace145", "/pr-9")).toBe(
      "https://github.com/jwallace145",
    );
    expect(withBase("mailto:a@b.c", "/pr-9")).toBe("mailto:a@b.c");
    expect(withBase("#work", "/pr-9")).toBe("#work");
  });

  it("treats a relative path as root-relative", () => {
    expect(withBase("blog", "/pr-9")).toBe("/pr-9/blog");
  });
});

describe("withBase edge cases", () => {
  it("returns an empty path unchanged so optional media stays empty", () => {
    expect(withBase("", "/pr-9")).toBe("");
  });

  it("leaves protocol-relative URLs alone", () => {
    expect(withBase("//cdn.example.com/a.png", "/pr-9")).toBe("//cdn.example.com/a.png");
  });
});

describe("copyrightYears", () => {
  it("is the first year alone while the build is in that year", () => {
    expect(copyrightYears(2026, new Date("2026-12-01T00:00:00Z"))).toBe("2026");
  });

  it("is a range from the first year to the build's year after that", () => {
    expect(copyrightYears(2026, new Date("2027-06-15T00:00:00Z"))).toBe("2026–2027");
  });

  it("never runs backwards when the clock is behind the first year", () => {
    expect(copyrightYears(2026, new Date("2025-01-01T00:00:00Z"))).toBe("2026");
  });
});
