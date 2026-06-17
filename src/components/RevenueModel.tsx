"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, slideInLeft, slideInRight, stagger, viewportOnce } from "@/lib/animations";

const day1 = [
  { label: "Customer signs prepaid lease", detail: "No money out of pocket. $0 down." },
  { label: "Participate funds full install cost", detail: "Capital comes from the lease provider — not UEG." },
  { label: "SR Energy paid upfront", detail: "Install company is whole on day one." },
  { label: "Near break-even on install", detail: "Equipment + adders + rep commission covered by federal incentives." },
];

const recurring = [
  { label: "Customer pays UEG monthly", detail: "One bundled payment for 50 years. Locked rate." },
  { label: "UEG keeps the margin spread", detail: "Difference between lease rate and UEG payout = recurring profit." },
  { label: "SR Energy earns maintenance revenue", detail: "Bi-annual visits for 50 years per system." },
  { label: "Per-customer LTV", detail: "Substantial recurring cash flow over a 50-year horizon." },
];

export default function RevenueModel() {
  return (
    <Section id="revenue" dark>
      <div className="text-center mb-12">
        <p className="label mb-3" style={{ color: "#9FE1CB" }}>
          The revenue model
        </p>
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#fff" }}
        >
          Two streams. One customer.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Panel A */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInLeft}
          className="rounded-2xl p-7"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(159,225,203,0.2)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "#9FE1CB", color: "#04342C" }}
            >
              A
            </div>
            <div>
              <p className="label" style={{ color: "#9FE1CB" }}>Panel A</p>
              <h3 className="font-bold text-lg" style={{ color: "#fff" }}>Day 1 — Cash Flow</h3>
            </div>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger}
            className="flex flex-col gap-4"
          >
            {day1.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="flex gap-3 items-start"
              >
                <div
                  className="shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "rgba(159,225,203,0.15)", color: "#9FE1CB" }}
                >
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#fff" }}>
                    {item.label}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#9FE1CB", opacity: 0.8 }}>
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Panel B */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInRight}
          className="rounded-2xl p-7"
          style={{ background: "rgba(159,225,203,0.08)", border: "1px solid rgba(159,225,203,0.2)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "#C0E8DA", color: "#04342C" }}
            >
              B
            </div>
            <div>
              <p className="label" style={{ color: "#C0E8DA" }}>Panel B</p>
              <h3 className="font-bold text-lg" style={{ color: "#fff" }}>
                Months 1–600 — Recurring Revenue
              </h3>
            </div>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger}
            className="flex flex-col gap-4"
          >
            {recurring.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="flex gap-3 items-start"
              >
                <div
                  className="shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "rgba(192,232,218,0.15)", color: "#C0E8DA" }}
                >
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#fff" }}>
                    {item.label}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#C0E8DA", opacity: 0.8 }}>
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom tag */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="text-center mt-10"
      >
        <div
          className="inline-block px-8 py-4 rounded-2xl text-lg font-bold"
          style={{
            background: "rgba(159,225,203,0.1)",
            border: "1px solid rgba(159,225,203,0.3)",
            color: "#9FE1CB",
          }}
        >
          Every customer is a 50-year cash flow.
        </div>
      </motion.div>
    </Section>
  );
}
