"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const entities = [
  {
    name: "United Energy Group",
    abbr: "UEG",
    role: "Customer-facing brand",
    sub: "Marketing, sales, relationship, and long-term customer ownership. The brand homeowners sign with and trust for 50 years.",
    color: "#04342C",
    textColor: "#fff",
  },
  {
    name: "SR Energy",
    abbr: "SR Energy",
    role: "Wholly-owned subsidiary",
    sub: "Installation company. Handles full installs across ~30 states and provides bi-annual maintenance for the 50-year life of each system.",
    color: "#0F6E56",
    textColor: "#fff",
  },
  {
    name: "Participate Energy",
    abbr: "Participate",
    role: "Strategic partner",
    sub: "Prepaid lease provider and system owner of record. Provides capital, regulatory structure, and owns the asset — UEG manages the relationship.",
    color: "#E1F5EE",
    textColor: "#04342C",
  },
];

export default function Structure() {
  return (
    <Section id="structure" soft>
      <div className="text-center mb-12">
        <p className="label mb-3">The structure</p>
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#04342C" }}
        >
          How it's built
        </h2>
        <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
          Three entities. Clear roles. Aligned incentives.
        </p>
      </div>

      {/* Org chart */}
      <div className="flex flex-col items-center gap-0 mb-12">
        {/* UEG top */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="rounded-2xl px-8 py-5 text-center w-full max-w-xs"
          style={{ background: "#04342C", color: "#fff" }}
        >
          <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "#9FE1CB" }}>
            Parent Company
          </div>
          <div className="text-xl font-bold">United Energy Group</div>
          <div className="text-sm mt-1" style={{ color: "#C0E8DA" }}>
            Customer-facing brand · Marketing · Relationship
          </div>
        </motion.div>

        {/* Connector lines */}
        <div className="flex w-full max-w-xl relative h-10">
          <div className="absolute left-1/2 top-0 w-px h-5" style={{ background: "#C0E8DA" }} />
          <div className="absolute left-1/4 right-1/4 top-5 h-px" style={{ background: "#C0E8DA" }} />
          <div className="absolute left-1/4 top-5 w-px h-5" style={{ background: "#C0E8DA" }} />
          <div className="absolute right-1/4 top-5 w-px h-5" style={{ background: "#C0E8DA" }} />
        </div>

        {/* Two subsidiaries */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-xl"
        >
          <motion.div
            variants={fadeUp}
            className="rounded-2xl px-6 py-5 text-center"
            style={{ background: "#0F6E56", color: "#fff" }}
          >
            <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "#9FE1CB" }}>
              Subsidiary
            </div>
            <div className="text-lg font-bold">SR Energy</div>
            <div className="text-sm mt-1" style={{ color: "#C0E8DA" }}>
              Install + 50-yr maintenance
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-2xl px-6 py-5 text-center"
            style={{
              background: "#E1F5EE",
              border: "1.5px solid #C0E8DA",
            }}
          >
            <div className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "#0F6E56" }}>
              Strategic Partner
            </div>
            <div className="text-lg font-bold" style={{ color: "#04342C" }}>
              Participate Energy
            </div>
            <div className="text-sm mt-1" style={{ color: "#555" }}>
              Prepaid lease provider · Capital · Owner of record
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Role captions */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {entities.map((e) => (
          <motion.div
            key={e.name}
            variants={fadeUp}
            className="rounded-xl p-5"
            style={{ background: "#fff", border: "1px solid #E1F5EE" }}
          >
            <div
              className="inline-block px-2.5 py-1 rounded-lg text-xs font-bold mb-3"
              style={{ background: e.color, color: e.textColor }}
            >
              {e.abbr}
            </div>
            <h3 className="font-semibold text-sm mb-1" style={{ color: "#1a1a1a" }}>
              {e.role}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
              {e.sub}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
