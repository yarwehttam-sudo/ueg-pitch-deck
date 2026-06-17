"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { computeNYearCost, computeAnnualCost } from "@/lib/rmp-tariff";

const UEG_RATE_MONTHLY = 89; // locked UEG rate equivalent for typical Utah home

export default function EVCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(140);
  const [hasEV, setHasEV] = useState(false);
  const [evKwh, setEvKwh] = useState(300);
  const years = 25;

  const results = useMemo(() => {
    // Estimate kWh from bill (rough: ~$0.117 blended per kWh after surcharges)
    const baseKwh = Math.round(monthlyBill / 0.117);
    const totalKwh = hasEV ? baseKwh + evKwh : baseKwh;

    const utilityTotal = computeNYearCost(totalKwh, years, 0.04);
    const uegMonthly = UEG_RATE_MONTHLY + (hasEV ? 25 : 0); // small adder for EV
    const uegTotal = uegMonthly * 12 * years;
    const savings = utilityTotal - uegTotal;

    const annualUtil = computeAnnualCost(totalKwh);
    const evMonthlyCost = hasEV
      ? computeAnnualCost(baseKwh + evKwh) / 12 -
        computeAnnualCost(baseKwh) / 12
      : 0;

    return {
      baseKwh,
      totalKwh,
      annualUtil,
      evMonthlyCost,
      utilityTotal,
      uegTotal,
      savings,
      uegMonthly,
    };
  }, [monthlyBill, hasEV, evKwh]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #E1F5EE" }}>
      {/* Header */}
      <div className="px-7 py-5" style={{ background: "#04342C" }}>
        <p className="label mb-1" style={{ color: "#9FE1CB" }}>
          Live Utah EV Calculator
        </p>
        <h3 className="text-lg font-bold" style={{ color: "#fff" }}>
          See your real electricity cost
        </h3>
        <p className="text-xs mt-1" style={{ color: "#C0E8DA" }}>
          Uses Rocky Mountain Power Schedule 1 tariff data (effective Jan 1, 2026)
        </p>
      </div>

      <div className="p-7 bg-white">
        {/* Inputs */}
        <div className="flex flex-col gap-6 mb-8">
          {/* Monthly bill */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
                Current avg monthly bill
              </label>
              <span className="text-sm font-bold" style={{ color: "#04342C" }}>
                {fmt(monthlyBill)}/mo
              </span>
            </div>
            <input
              type="range"
              min={60}
              max={400}
              step={5}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full h-2 rounded-full cursor-pointer appearance-none"
              style={{ accentColor: "#04342C" }}
            />
            <div className="flex justify-between text-xs mt-1" style={{ color: "#888" }}>
              <span>$60</span>
              <span>$400</span>
            </div>
          </div>

          {/* EV toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
                Do you own an electric vehicle?
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#888" }}>
                EVs add ~300 kWh/month — entirely in Tier 2
              </p>
            </div>
            <button
              onClick={() => setHasEV(!hasEV)}
              className="relative w-12 h-6 rounded-full transition-colors duration-200 cursor-pointer shrink-0"
              style={{ background: hasEV ? "#04342C" : "#E1F5EE" }}
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 rounded-full"
                style={{ background: hasEV ? "#9FE1CB" : "#888" }}
                animate={{ left: hasEV ? "calc(100% - 22px)" : "2px" }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              />
            </button>
          </div>

          {/* EV kWh slider */}
          {hasEV && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
                  Estimated EV charging (kWh/month)
                </label>
                <span className="text-sm font-bold" style={{ color: "#A32D2D" }}>
                  {evKwh} kWh
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={600}
                step={25}
                value={evKwh}
                onChange={(e) => setEvKwh(Number(e.target.value))}
                className="w-full h-2 rounded-full cursor-pointer appearance-none"
                style={{ accentColor: "#A32D2D" }}
              />
              <div className="flex justify-between text-xs mt-1" style={{ color: "#888" }}>
                <span>100 kWh</span>
                <span>600 kWh</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results */}
        <motion.div
          layout
          className="rounded-2xl overflow-hidden"
          style={{ border: "1px solid #E1F5EE" }}
        >
          {/* Comparison header */}
          <div className="grid grid-cols-2">
            <div className="px-5 py-3 text-center" style={{ background: "#FCEBEB" }}>
              <p className="text-xs font-semibold label" style={{ color: "#A32D2D" }}>
                Utility (RMP)
              </p>
            </div>
            <div className="px-5 py-3 text-center" style={{ background: "#E1F5EE" }}>
              <p className="text-xs font-semibold label" style={{ color: "#04342C" }}>
                UEG Locked Rate
              </p>
            </div>
          </div>

          {/* Monthly comparison */}
          <div className="grid grid-cols-2 border-t" style={{ borderColor: "#E1F5EE" }}>
            <div className="px-5 py-4 text-center border-r" style={{ borderColor: "#E1F5EE" }}>
              <p className="text-2xl font-bold" style={{ color: "#A32D2D" }}>
                {fmt(results.annualUtil / 12)}
              </p>
              <p className="text-xs mt-1" style={{ color: "#888" }}>
                est. monthly
              </p>
              {hasEV && (
                <p className="text-xs mt-1 font-medium" style={{ color: "#A32D2D" }}>
                  incl. {fmt(results.evMonthlyCost)} EV charging
                </p>
              )}
            </div>
            <div className="px-5 py-4 text-center">
              <p className="text-2xl font-bold" style={{ color: "#04342C" }}>
                {fmt(results.uegMonthly)}
              </p>
              <p className="text-xs mt-1" style={{ color: "#888" }}>
                locked monthly — forever
              </p>
            </div>
          </div>

          {/* 25-year comparison */}
          <div
            className="grid grid-cols-2 border-t"
            style={{ borderColor: "#E1F5EE", background: "#FAFAF8" }}
          >
            <div className="px-5 py-4 text-center border-r" style={{ borderColor: "#E1F5EE" }}>
              <p className="text-xl font-bold" style={{ color: "#A32D2D" }}>
                {fmt(results.utilityTotal)}
              </p>
              <p className="text-xs mt-1" style={{ color: "#888" }}>
                25-yr utility cost (4%/yr increase)
              </p>
            </div>
            <div className="px-5 py-4 text-center">
              <p className="text-xl font-bold" style={{ color: "#04342C" }}>
                {fmt(results.uegTotal)}
              </p>
              <p className="text-xs mt-1" style={{ color: "#888" }}>
                25-yr UEG cost (locked)
              </p>
            </div>
          </div>

          {/* Savings banner */}
          <motion.div
            layout
            className="px-6 py-5 text-center"
            style={{ background: "#04342C" }}
          >
            <p className="text-xs font-semibold mb-1" style={{ color: "#9FE1CB" }}>
              TOTAL 25-YEAR SAVINGS WITH UEG
            </p>
            <motion.p
              key={Math.round(results.savings)}
              initial={{ scale: 0.95, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-3xl font-bold"
              style={{ color: "#fff" }}
            >
              {fmt(results.savings)}
            </motion.p>
          </motion.div>
        </motion.div>

        <p className="text-xs text-center mt-4" style={{ color: "#888" }}>
          Estimate based on RMP Schedule 1 rates + 26% surcharge multiplier. Actual savings vary.
        </p>
      </div>
    </div>
  );
}
