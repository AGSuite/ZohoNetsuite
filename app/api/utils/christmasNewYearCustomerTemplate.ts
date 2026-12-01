import { escapeHolidayEmailText, renderHolidayEmailShell, type HolidayEmailOptions } from "./holidayEmailShared";

export function getChristmasNewYearCustomerEmailTemplate(options: HolidayEmailOptions = {}): string {
  const name = escapeHolidayEmailText(options.recipientName?.trim() || "Valued Customer");
  const year = options.year ?? 2027;
  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#172033">Dear <strong style="color:#8b6b16">${name}</strong>,</p>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#475569">Thank you for the trust and confidence you placed in us this year. It has been a privilege to support your journey, and we truly value our partnership.</p>
    <p style="margin:0;font-size:15px;line-height:1.7;color:#475569">Wishing you and your loved ones a joyful Christmas and a New Year filled with success, happiness, and new opportunities. We look forward to achieving even more together in ${year}.</p>`;

  return renderHolidayEmailShell({
    occasion: "christmas-new-year",
    year,
    preheader: `Warm Christmas and New Year wishes from AGSuite Technologies.`,
    bodyHtml,
  });
}
