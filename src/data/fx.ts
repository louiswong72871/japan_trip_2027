/** JPY→HKD mid-market reference for on-page 港元換算. Do not treat as a bank selling rate. */
export const JPY_TO_HKD = 0.04903;
export const FX_DATE = "2026-11-30";
export const FX_SOURCE = "Wise 中間價";
export const FX_SOURCE_HREF =
  "https://wise.com/gb/currency-converter/jpy-to-hkd-rate?amount=1";
export const FX_AS_OF = "2026-11-30，Wise 頁面寫 as of 11:16 UTC";
export const TRAVELERS = 4;

export function yenToHkd(yen: number): number {
  return Math.round(yen * JPY_TO_HKD);
}

export function formatYen(yen: number): string {
  return `${yen.toLocaleString("zh-HK")} 日圓`;
}

export function formatHkd(yen: number): string {
  return `約 ${yenToHkd(yen).toLocaleString("zh-HK")} 港元`;
}
