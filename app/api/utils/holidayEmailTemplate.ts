import type { HolidayEmailOptions } from "./holidayEmailShared";
import { getChristmasNewYearCustomerEmailTemplate } from "./christmasNewYearCustomerTemplate";
import { getChristmasNewYearProspectEmailTemplate } from "./christmasNewYearProspectTemplate";
import { getNewYearCustomerEmailTemplate } from "./newYearCustomerTemplate";
import { getNewYearProspectEmailTemplate } from "./newYearProspectTemplate";

export type { HolidayAudience, HolidayEmailOptions, HolidayOccasion } from "./holidayEmailShared";
export { getChristmasNewYearCustomerEmailTemplate } from "./christmasNewYearCustomerTemplate";
export { getChristmasNewYearProspectEmailTemplate } from "./christmasNewYearProspectTemplate";
export { getNewYearCustomerEmailTemplate } from "./newYearCustomerTemplate";
export { getNewYearProspectEmailTemplate } from "./newYearProspectTemplate";

export function getHolidayEmailTemplate(options: HolidayEmailOptions = {}): string {
  const occasion = options.occasion ?? "christmas-new-year";
  const audience = options.audience ?? "customer";

  if (occasion === "new-year") {
    return audience === "prospect"
      ? getNewYearProspectEmailTemplate(options)
      : getNewYearCustomerEmailTemplate(options);
  }

  return audience === "prospect"
    ? getChristmasNewYearProspectEmailTemplate(options)
    : getChristmasNewYearCustomerEmailTemplate(options);
}
