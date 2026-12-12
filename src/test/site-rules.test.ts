import { describe, expect, it } from "vitest";

import { discountedPrice, toFaDigits, whatsappLink } from "../lib/site-rules";

describe("course price", () => {
  it("a 30 percent discount on 100 dollars gives 70 dollars", () => {
    expect(discountedPrice(100, 30)).toBe(70);
  });

  it("no discount keeps the original price", () => {
    expect(discountedPrice(100, 0)).toBe(100);
  });
});

describe("whatsapp link", () => {
  it("opens the academy number written with a leading 00", () => {
    expect(whatsappLink("0093778529102")).toBe("https://wa.me/93778529102");
  });

  it("carries the prefilled message", () => {
    const message = "سلام، می‌خواهم ثبت‌نام کنم.";
    expect(whatsappLink("0093778529102", message)).toBe(
      `https://wa.me/93778529102?text=${encodeURIComponent(message)}`,
    );
  });
});

describe("persian digits", () => {
  it("shows 21 as ۲۱", () => {
    expect(toFaDigits(21)).toBe("۲۱");
  });
});
