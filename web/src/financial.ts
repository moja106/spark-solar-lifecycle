import type { FinancialScenario } from "./consulting";

export interface FinancialResult {
  currency: "IRR";
  annualRevenueIRR: number;
  annualOpexIRR: number;
  annualNetCashFlowIRR: number;
  cashFlowsIRR: number[];
  npvIRR: number;
  irr: number | null;
  simplePaybackYears: number | null;
  discountedPaybackYears: number | null;
  limitations: string[];
}

function finiteNonNegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(name + " must be a finite non-negative number.");
}

function npvAt(rate: number, flows: number[]): number {
  return flows.reduce((sum, flow, year) => sum + flow / Math.pow(1 + rate, year), 0);
}

function solveIrr(flows: number[]): number | null {
  if (!flows.some(x => x < 0) || !flows.some(x => x > 0)) return null;
  let low = -0.999999;
  let high = 1;
  let lowValue = npvAt(low, flows);
  let highValue = npvAt(high, flows);
  while (highValue > 0 && high < 1_000_000) {
    high = high * 2 + 1;
    highValue = npvAt(high, flows);
  }
  if (lowValue * highValue > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2;
    const value = npvAt(mid, flows);
    if (Math.abs(value) < 1e-8) return mid;
    if (value > 0) { low = mid; lowValue = value; } else { high = mid; highValue = value; }
  }
  return (low + high) / 2;
}

function payback(flows: number[], rate: number): number | null {
  let cumulative = flows[0];
  for (let year = 1; year < flows.length; year++) {
    const contribution = flows[year] / Math.pow(1 + rate, year);
    if (contribution <= 0) continue;
    if (cumulative + contribution >= 0) return (year - 1) + (-cumulative / contribution);
    cumulative += contribution;
  }
  return null;
}

/**
 * Transparent constant-price screening model. It deliberately excludes tax,
 * debt, inflation, degradation, replacements, residual value and working capital.
 * All monetary inputs are IRR and energy is kWh/year.
 */
export function calculateFinancialScenario(s: FinancialScenario): FinancialResult {
  finiteNonNegative(s.capexIRR, "CAPEX");
  finiteNonNegative(s.annualOpexIRR, "Annual OPEX");
  finiteNonNegative(s.tariffIRRPerKWh, "Tariff");
  if (!Number.isFinite(s.annualGenerationKWh) || s.annualGenerationKWh <= 0) throw new RangeError("Annual generation must be positive.");
  if (!Number.isFinite(s.discountRate) || s.discountRate < 0 || s.discountRate >= 1) throw new RangeError("Discount rate must be in [0, 1).");
  if (!Number.isInteger(s.projectLifeYears) || s.projectLifeYears < 1 || s.projectLifeYears > 50) throw new RangeError("Project life must be an integer from 1 to 50 years.");
  const annualRevenueIRR = s.annualGenerationKWh * s.tariffIRRPerKWh;
  const annualNetCashFlowIRR = annualRevenueIRR - s.annualOpexIRR;
  const cashFlowsIRR = [-s.capexIRR, ...Array.from({ length: s.projectLifeYears }, () => annualNetCashFlowIRR)];
  const npvIRR = npvAt(s.discountRate, cashFlowsIRR);
  return {
    currency: "IRR",
    annualRevenueIRR,
    annualOpexIRR: s.annualOpexIRR,
    annualNetCashFlowIRR,
    cashFlowsIRR,
    npvIRR,
    irr: solveIrr(cashFlowsIRR),
    simplePaybackYears: s.capexIRR === 0
      ? 0
      : annualNetCashFlowIRR > 0 && s.capexIRR / annualNetCashFlowIRR <= s.projectLifeYears
        ? s.capexIRR / annualNetCashFlowIRR
        : null,
    discountedPaybackYears: s.capexIRR === 0 ? 0 : payback(cashFlowsIRR, s.discountRate),
    limitations: [
      "Screening calculation only; not a bankability or investment recommendation.",
      "Constant annual generation, tariff and OPEX; no degradation or escalation.",
      "Excludes tax, debt and financing fees, replacement CAPEX, residual value and working capital.",
      "Tariff, generation and all other inputs must be independently sourced and date-stamped before decision use."
    ]
  };
}
