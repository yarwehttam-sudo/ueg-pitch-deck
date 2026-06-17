"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const pillars = [
  {
    icon: "📱",
    title: "AI-powered doorstep app",
    body: "Reps capture leads, generate proposals, and close deals on a single iPad in 25–35 minutes. No laptop. No follow-up visit.",
  },
  {
    icon: "📄",
    title: "AI utility bill OCR",
    body: "Customer's actual usage extracted from a single photo of their bill. No manual data entry, no transcription errors.",
  },
  {
    icon: "⚡",
    title: "AI MPU detection",
    body: "Main Panel Upgrade need detected from panel photos before the customer signs — no margin surprises after the deal closes.",
  },
  {
    icon: "📐",
    title: "Rep-driven site survey",
    body: "No separate site visit required. Reps capture all install-ready data at the door, cutting cost and deal timeline.",
  },
];

export default function CompetitiveEdge() {
  return (
    <Section id="edge">
      <div className="text-center mb-12">
        <p className="label mb-3">The competitive edge</p>
        <h2
          className="text-2xl md:text-3xl font-bold leading-tight max-w-2xl mx-auto"
          style={{ color: "#04342C" }}
        >
          Most solar companies operate like it's 2005. We don't.
        </h2>
        <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
          AI-augmented operations cut cost, close faster, and eliminate the
          surprises that kill margins.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
      >
        {pillars.map((p) => (
          <motion.div
            key={p.title}
            variants={fadeUp}
            className="rounded-2xl p-6 transition-all duration-300 hover:shadow-md"
            style={{ background: "#FAFAF8", border: "1px solid #E1F5EE" }}
          >
            <div className="text-3xl mb-4">{p.icon}</div>
            <h3 className="font-bold text-base mb-2" style={{ color: "#04342C" }}>
              {p.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
              {p.body}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
