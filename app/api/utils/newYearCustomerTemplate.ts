import { escapeHolidayEmailText, renderHolidayEmailShell, type HolidayEmailOptions } from "./holidayEmailShared";

export function getNewYearCustomerEmailTemplate(options: HolidayEmailOptions = {}): string {
  const name = escapeHolidayEmailText(options.recipientName?.trim() || "Valued Customer");
  const year = options.year ?? 2027;
  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#172033">Dear <strong style="color:#8b6b16">${name}</strong>,</p>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#475569">As we welcome ${year}, thank you for your continued trust and partnership. Being part of your business journey has been a privilege.</p>
    <p style="margin:0;font-size:15px;line-height:1.7;color:#475569">Wishing you and your team a Happy New Year filled with growth, success, and new opportunities. We look forward to supporting your continued progress in the year ahead.</p>`;

  return renderHolidayEmailShell({
    occasion: "new-year",
    year,
    preheader: `Happy New Year ${year} from AGSuite Technologies. Thank you for your partnership.`,
    bodyHtml,
  });
}
