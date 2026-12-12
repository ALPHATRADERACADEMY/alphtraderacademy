const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/** Price after a percentage discount, rounded to cents. */
export function discountedPrice(originalPrice: number, discountPercent: number): number {
  const percent = Math.min(100, Math.max(0, discountPercent));
  return Math.round(originalPrice * (100 - percent)) / 100;
}

/** Digits only, in international form: a leading "00" or "+" is dropped. */
export function normalizeWhatsappNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, "").replace(/^00/, "");
}

/** Link that opens a WhatsApp chat with the number, with an optional prefilled message. */
export function whatsappLink(rawNumber: string, message?: string): string {
  const base = `https://wa.me/${normalizeWhatsappNumber(rawNumber)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Shows Latin digits as Persian digits. */
export function toFaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)] ?? digit);
}
