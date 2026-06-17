"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const states = ["AZ", "CA", "CO", "HI", "ID", "NJ", "NY", "TX", "UT"];

const stats = [
  { number: "9", label: "States in operational footprint" },
  { number: "~30M", label: "Households in service area" },
  { number: "100%", label: "All targets with rising utility rates" },
];

export default function Market() {
  return (
    <Section id="market" soft>
      <div className="text-center mb-12">
        <p className="label mb-3">The market</p>
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#04342C" }}
        >
          Where we operate
        </h2>
        <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
          9 states. Rising rates. Clean energy mandates. This is where the
          product lands.
        </p>
      </div>

      {/* US Map placeholder (stylized state grid) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="rounded-2xl p-8 mb-10 overflow-hidden relative"
        style={{ background: "#04342C" }}
      >
        <div className="flex flex-wrap justify-center gap-3">
          {states.map((state) => (
            <motion.div
              key={state}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ delay: states.indexOf(state) * 0.06, duration: 0.4 }}
              className="w-16 h-16 rounded-xl flex items-center justify-center text-lg font-bold"
              style={{ background: "rgba(159,225,203,0.15)", color: "#9FE1CB", border: "1px solid rgba(159,225,203,0.3)" }}
            >
              {state}
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-6">
          <p className="text-sm" style={{ color: "#9FE1CB", opacity: 0.7 }}>
            All states with active solar mandates or rising residential utility rates
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-3 gap-5"
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className="text-center rounded-2xl p-7"
            style={{ background: "#fff", border: "1px solid #E1F5EE" }}
          >
            <div
              className="text-4xl font-bold mb-2"
              style={{ color: "#04342C" }}
            >
              {s.number}
            </div>
            <div className="text-sm font-medium" style={{ color: "#555" }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
