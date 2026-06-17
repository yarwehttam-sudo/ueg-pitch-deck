"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, viewportOnce } from "@/lib/animations";

const stages = [
  {
    key: "setup",
    label: "Stage 1",
    content: (
      <div>
        <p
          className="text-lg md:text-xl font-medium leading-relaxed"
          style={{ color: "#1a1a1a" }}
        >
          Most Utah homes use{" "}
          <span style={{ color: "#04342C", fontWeight: 700 }}>
            700–1,000 kWh/month
          </span>
          . The first 400 kWh are charged at one rate. Everything after that
          is charged at a{" "}
          <span style={{ color: "#A32D2D", fontWeight: 700 }}>higher rate</span>
          .
        </p>
        <p className="text-sm mt-4" style={{ color: "#888" }}>
          Most homeowners have never heard of this. It's buried in the tariff
          schedule — not printed on the bill.
        </p>
      </div>
    ),
  },
  {
    key: "table",
    label: "Stage 2",
    content: (
      <div>
        <p className="text-sm font-semibold mb-4 label">
          Rocky Mountain Power Schedule 1 — Effective Jan 1, 2026
        </p>
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #E1F5EE" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#04342C", color: "#fff" }}>
                <th className="text-left px-5 py-3 font-semibold">Tier</th>
                <th className="text-right px-5 py-3 font-semibold">
                  Summer Rate
                </th>
                <th className="text-right px-5 py-3 font-semibold">
                  Winter Rate
                </th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ background: "#E1F5EE" }}>
                <td className="px-5 py-3 font-medium" style={{ color: "#04342C" }}>
                  Tier 1 — First 400 kWh
                </td>
                <td
                  className="px-5 py-3 text-right font-mono"
                  style={{ color: "#1a1a1a" }}
                >
                  9.32¢/kWh
                </td>
                <td
                  className="px-5 py-3 text-right font-mono"
                  style={{ color: "#1a1a1a" }}
                >
                  8.25¢/kWh
                </td>
              </tr>
              <tr style={{ background: "#FCEBEB" }}>
                <td className="px-5 py-3 font-medium" style={{ color: "#A32D2D" }}>
                  Tier 2 — All additional
                </td>
                <td
                  className="px-5 py-3 text-right font-mono font-bold"
                  style={{ color: "#A32D2D" }}
                >
                  12.01¢/kWh
                </td>
                <td
                  className="px-5 py-3 text-right font-mono font-bold"
                  style={{ color: "#A32D2D" }}
                >
                  10.63¢/kWh
                </td>
              </tr>
              <tr style={{ background: "#fff", borderTop: "2px solid #E1F5EE" }}>
                <td className="px-5 py-3 font-bold" style={{ color: "#A32D2D" }}>
                  Penalty
                </td>
                <td
                  className="px-5 py-3 text-right font-bold"
                  style={{ color: "#A32D2D" }}
                >
                  +29% more
                </td>
                <td
                  className="px-5 py-3 text-right font-bold"
                  style={{ color: "#A32D2D" }}
                >
                  +29% more
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    key: "ev",
    label: "Stage 3",
    content: (
      <div>
        <p
          className="text-lg md:text-xl font-medium leading-relaxed mb-4"
          style={{ color: "#1a1a1a" }}
        >
          Adding an EV pushes you deep into Tier 2. A typical EV adds{" "}
          <span style={{ color: "#A32D2D", fontWeight: 700 }}>~300 kWh/month</span>{" "}
          — entirely in the expensive tier, plus{" "}
          <span style={{ color: "#A32D2D", fontWeight: 700 }}>
            25%+ in surcharges
          </span>
          .
        </p>
        <div
          className="rounded-2xl p-6 mt-4"
          style={{ background: "#FCEBEB", border: "1px solid #f3d0d0" }}
        >
          <p
            className="text-2xl font-bold mb-1"
            style={{ color: "#A32D2D" }}
          >
            ~$500/year
          </p>
          <p className="text-sm" style={{ color: "#555" }}>
            Just to charge a single EV at home in Utah — and that number
            climbs every time RMP files a rate increase.
          </p>
        </div>
      </div>
    ),
  },
];

export default function HiddenCost() {
  const [active, setActive] = useState(0);

  return (
    <Section id="hidden-cost" soft>
      <div className="max-w-3xl mx-auto">
        <p className="label mb-4 text-center" style={{ color: "#A32D2D" }}>
          The hidden cost
        </p>
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-bold text-center mb-3 leading-tight"
          style={{ color: "#1a1a1a" }}
        >
          Here's something Rocky Mountain Power doesn't tell you on the bill.
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center text-sm mb-10"
          style={{ color: "#888" }}
        >
          Tap through each stage to see how the Tier 2 penalty adds up.
        </motion.p>

        {/* Stage selector */}
        <div className="flex gap-2 mb-8 justify-center">
          {stages.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActive(i)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
              style={{
                background: active === i ? "#04342C" : "#E1F5EE",
                color: active === i ? "#fff" : "#0F6E56",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          className="rounded-2xl p-8 min-h-[200px]"
          style={{ background: "#fff", border: "1px solid #E1F5EE" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {stages[active].content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-5">
          <button
            onClick={() => setActive(Math.max(0, active - 1))}
            disabled={active === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-opacity"
            style={{
              background: "#E1F5EE",
              color: "#0F6E56",
              opacity: active === 0 ? 0.4 : 1,
            }}
          >
            ← Back
          </button>
          <button
            onClick={() => setActive(Math.min(stages.length - 1, active + 1))}
            disabled={active === stages.length - 1}
            className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-opacity"
            style={{
              background: "#04342C",
              color: "#fff",
              opacity: active === stages.length - 1 ? 0.4 : 1,
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </Section>
  );
}
