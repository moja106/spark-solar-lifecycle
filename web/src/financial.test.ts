import { describe, expect, it } from "vitest";
import { calculateFinancialScenario } from "./financial";
import type { FinancialScenario } from "./consulting";

const base: FinancialScenario = {
  id: "scenario-1", projectId: "project-1", name: "Reference",
  capacityMWp: 1, capexIRR: 100, annualOpexIRR: 0,
  annualGenerationKWh: 30, tariffIRRPerKWh: 1,
  discountRate: 0.1, projectLifeYears: 5, currency: "IRR",
  assumptions: ["Illustrative mathematical reference"],
  createdAt: "2026-12-28T00:00:00.000Z",
  updatedAt: "2026-12-28T00:00:00.000Z"
};

describe("transparent financial screening engine", () => {
  it("calculates revenue, cash flows and NPV against an independent reference", () => {
    const result = calculateFinancialScenario(base);
    expect(result.annualRevenueIRR).toBe(30);
    expect(result.annualNetCashFlowIRR).toBe(30);
    expect(result.cashFlowsIRR).toEqual([-100, 30, 30, 30, 30, 30]);
    expect(result.npvIRR).toBeCloseTo(13.7236, 3);
  });
  it("solves IRR and distinguishes simple from discounted payback", () => {
    const result = calculateFinancialScenario(base);
    expect(result.irr).not.toBeNull();
    expect(result.irr!).toBeCloseTo(0.15238, 4);
    expect(result.simplePaybackYears).toBeCloseTo(100 / 30, 8);
    expect(result.discountedPaybackYears).toBeGreaterThan(4);
    expect(result.discountedPaybackYears).toBeLessThan(5);
  });
  it("reports a mathematically valid negative IRR even when payback is not reached", () => {
    const result = calculateFinancialScenario({ ...base, annualGenerationKWh: 1, projectLifeYears: 2 });
    expect(result.irr).not.toBeNull();
    expect(result.irr!).toBeCloseTo(-0.894875078, 8);
    expect(result.simplePaybackYears).toBeNull();
    expect(result.discountedPaybackYears).toBeNull();
  });
  it("returns null IRR when the cash-flow series has no positive cash flow", () => {
    const result = calculateFinancialScenario({ ...base, annualOpexIRR: 2, annualGenerationKWh: 1, projectLifeYears: 2 });
    expect(result.irr).toBeNull();
    expect(result.simplePaybackYears).toBeNull();
    expect(result.discountedPaybackYears).toBeNull();
  });
  it("does not report payback beyond the project life and treats zero CAPEX as immediate recovery", () => {
    const short = calculateFinancialScenario({ ...base, annualGenerationKWh: 1, projectLifeYears: 2 });
    expect(short.simplePaybackYears).toBeNull();
    expect(short.discountedPaybackYears).toBeNull();
    const zeroCapex = calculateFinancialScenario({ ...base, capexIRR: 0 });
    expect(zeroCapex.simplePaybackYears).toBe(0);
    expect(zeroCapex.discountedPaybackYears).toBe(0);
  });
  it("rejects invalid financial inputs", () => {
    expect(() => calculateFinancialScenario({ ...base, discountRate: 1 })).toThrow(RangeError);
    expect(() => calculateFinancialScenario({ ...base, annualGenerationKWh: 0 })).toThrow(RangeError);
    expect(() => calculateFinancialScenario({ ...base, projectLifeYears: 2.5 })).toThrow(RangeError);
  });
});
