import { escapeHolidayEmailText, renderHolidayEmailShell, type HolidayEmailOptions } from "./holidayEmailShared";

export function getChristmasNewYearProspectEmailTemplate(options: HolidayEmailOptions = {}): string {
  const name = escapeHolidayEmailText(options.recipientName?.trim() || "Business Leader");
  const year = options.year ?? 2027;
  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#172033">Dear <strong style="color:#8b6b16">${name}</strong>,</p>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#475569">Thank you for the conversations and engagement we have shared this year. We appreciate the opportunity to stay connected and learn more about your business goals.</p>
    <p style="margin:0;font-size:15px;line-height:1.7;color:#475569">Wishing you and your team a joyful Christmas and a successful New Year. We look forward to exploring how AGSuite can support your journey in ${year}.</p>`;

  return renderHolidayEmailShell({
    occasion: "christmas-new-year",
    year,
    preheader: `Season's greetings and warm wishes from AGSuite Technologies.`,
    bodyHtml,
  });
}
