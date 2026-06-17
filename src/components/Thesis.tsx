"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const badges = [
  { label: "$0 upfront", icon: "◎" },
  { label: "No credit check", icon: "✓" },
  { label: "50 years locked in", icon: "⏱" },
];

export default function Thesis() {
  return (
    <Section id="thesis" soft>
      <div className="text-center max-w-3xl mx-auto">
        <p className="label mb-6" style={{ color: "#888" }}>
          The thesis
        </p>
        <motion.blockquote
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mb-10"
          style={{ color: "#04342C", letterSpacing: "-0.01em" }}
        >
          "We sell electricity, not solar — at a fixed rate, for half a
          century, with no risk to the homeowner."
        </motion.blockquote>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          className="flex flex-wrap justify-center gap-3"
        >
          {badges.map((b) => (
            <motion.div
              key={b.label}
              variants={fadeUp}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{
                background: "#E1F5EE",
                color: "#04342C",
                border: "1px solid #C0E8DA",
              }}
            >
              <span style={{ color: "#0F6E56" }}>{b.icon}</span>
              {b.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
