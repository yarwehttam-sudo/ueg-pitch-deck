// Rocky Mountain Power Schedule 1 — Residential Service
// In effect January 1, 2026
export const RMP_TARIFF = {
  customerCharge: 12.0, // $/month single-family

  rates: {
    summer: {
      // June–September
      tier1: 0.093199, // first 400 kWh
      tier2: 0.12013, // all additional
    },
    winter: {
      // October–May
      tier1: 0.082477,
      tier2: 0.106309,
    },
  },

  surchargeMultiplier: 1.26, // ~26% adders (EBA, REC, DSM, WBA, Lifeline)
};

export function computeMonthlyCost(
  kwhUsed: number,
  season: "summer" | "winter"
): number {
  const tier1Cap = 400;
  const tier1Cost =
    Math.min(kwhUsed, tier1Cap) * RMP_TARIFF.rates[season].tier1;
  const tier2Cost =
    Math.max(0, kwhUsed - tier1Cap) * RMP_TARIFF.rates[season].tier2;
  const baseCost = tier1Cost + tier2Cost;
  return baseCost * RMP_TARIFF.surchargeMultiplier + RMP_TARIFF.customerCharge;
}

export function computeAnnualCost(kwhPerMonth: number): number {
  // 4 summer months, 8 winter months
  const summerMonthly = computeMonthlyCost(kwhPerMonth, "summer");
  const winterMonthly = computeMonthlyCost(kwhPerMonth, "winter");
  return summerMonthly * 4 + winterMonthly * 8;
}

export function computeNYearCost(
  kwhPerMonth: number,
  years: number,
  annualRateIncrease = 0.04
): number {
  let total = 0;
  for (let y = 0; y < years; y++) {
    const multiplier = Math.pow(1 + annualRateIncrease, y);
    total += computeAnnualCost(kwhPerMonth) * multiplier;
  }
  return total;
}
