"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, slideInLeft, slideInRight, stagger, viewportOnce } from "@/lib/animations";

const evSegments = [
  {
    seg: "A",
    customer: "EV owner, no home charger",
    hook: '"Free charger + locked energy rate"',
    repComp: "$200/kW",
    custBenefit: "$250/kW EV reimbursement",
    color: "#04342C",
  },
  {
    seg: "B",
    customer: "Has charger (installed <12 months ago)",
    hook: '"Lock in before Tier 2 destroys you"',
    repComp: "$300/kW",
    custBenefit: "$150/kW first-year credit",
    color: "#0F6E56",
  },
  {
    seg: "C",
    customer: "Has charger (12+ months)",
    hook: '"Stop the bleeding — your rate is climbing"',
    repComp: "$450/kW",
    custBenefit: "None — pain already felt",
    color: "#1a5c47",
  },
];

export default function DualLeadEngine() {
  return (
    <Section id="leads" soft>
      <div className="text-center mb-12">
        <p className="label mb-3">The lead engine</p>
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#04342C" }}
        >
          Two channels, one moat.
        </h2>
        <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
          Traditional canvassing augmented by a purpose-built EV channel that
          targets homeowners already feeling Tier 2 pain.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {/* D2D channel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInLeft}
          className="rounded-2xl p-7"
          style={{ background: "#fff", border: "1px solid #E1F5EE" }}
        >
          <p className="label mb-3">Channel 1</p>
          <h3 className="text-xl font-bold mb-2" style={{ color: "#04342C" }}>
            Door-to-Door
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "#555" }}>
            Traditional canvassing — AI-augmented. Every rep carries the
            doorstep app. Every lead captured. Standard Utah comp structure.
          </p>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
            style={{ background: "#E1F5EE", color: "#04342C" }}
          >
            $450/kW rep commission
          </div>
        </motion.div>

        {/* EV channel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInRight}
          className="rounded-2xl p-7"
          style={{ background: "#04342C" }}
        >
          <p className="label mb-3" style={{ color: "#9FE1CB" }}>Channel 2</p>
          <h3 className="text-xl font-bold mb-2" style={{ color: "#fff" }}>
            3-Segment EV Channel
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "#C0E8DA" }}>
            Pre-qualified EV-buyer leads. Three distinct segments, each with a
            tailored hook and comp structure. Converts at multiples of cold
            doors.
          </p>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
            style={{ background: "rgba(159,225,203,0.15)", color: "#9FE1CB", border: "1px solid rgba(159,225,203,0.3)" }}
          >
            Firecrawl + Facebook Ads + Inbound
          </div>
        </motion.div>
      </div>

      {/* EV Segment table */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="flex flex-col gap-4"
      >
        <p className="label text-center mb-2">EV Channel — Segment Breakdown</p>
        {evSegments.map((seg) => (
          <motion.div
            key={seg.seg}
            variants={fadeUp}
            className="rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-start"
            style={{ background: "#fff", border: "1px solid #E1F5EE" }}
          >
            {/* Segment badge */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                style={{ background: seg.color, color: "#fff" }}
              >
                {seg.seg}
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "#888" }}>Segment {seg.seg}</p>
                <p className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>{seg.customer}</p>
              </div>
            </div>

            {/* Hook */}
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: "#888" }}>Rep Hook</p>
              <p className="text-sm italic" style={{ color: "#555" }}>{seg.hook}</p>
            </div>

            {/* Rep comp */}
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: "#888" }}>Rep Comp</p>
              <p className="text-sm font-bold" style={{ color: "#04342C" }}>{seg.repComp}</p>
            </div>

            {/* Customer benefit */}
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: "#888" }}>Customer Benefit</p>
              <p className="text-sm" style={{ color: "#555" }}>{seg.custBenefit}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="text-xs text-center mt-6"
        style={{ color: "#888" }}
      >
        Lead sources: Firecrawl-powered web scraper · Facebook Ads · Future inbound from unitedenergy.group
      </motion.p>
    </Section>
  );
}
