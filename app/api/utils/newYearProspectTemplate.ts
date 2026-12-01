import { escapeHolidayEmailText, renderHolidayEmailShell, type HolidayEmailOptions } from "./holidayEmailShared";

export function getNewYearProspectEmailTemplate(options: HolidayEmailOptions = {}): string {
  const name = escapeHolidayEmailText(options.recipientName?.trim() || "Business Leader");
  const year = options.year ?? 2027;
  const bodyHtml = `
    <p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#172033">Dear <strong style="color:#8b6b16">${name}</strong>,</p>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#475569">As we step into ${year}, thank you for the conversations and engagement we have shared so far.</p>
    <p style="margin:0;font-size:15px;line-height:1.7;color:#475569">Wishing you and your team a Happy New Year filled with clarity, progress, and new opportunities. We look forward to staying connected and exploring how AGSuite can support your journey.</p>`;

  return renderHolidayEmailShell({
    occasion: "new-year",
    year,
    preheader: `Happy New Year ${year} from AGSuite Technologies. Wishing you growth and success.`,
    bodyHtml,
  });
}
