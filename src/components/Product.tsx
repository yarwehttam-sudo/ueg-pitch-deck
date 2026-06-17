"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import { stagger, fadeUp, viewportOnce } from "@/lib/animations";

const cards = [
  {
    icon: "📋",
    title: "Prepaid lease, not a loan",
    body: "Customer pays a single locked-in monthly payment. No interest, no escalator, no refinancing risk.",
  },
  {
    icon: "◎",
    title: "$0 upfront",
    body: "Federal tax credits cover the full install cost. Customer pays nothing to start — not a dollar.",
  },
  {
    icon: "✓",
    title: "No credit check",
    body: "Income and credit aren't qualifiers. Homeownership and roof condition are. We open the door to 40% more households.",
  },
  {
    icon: "⏱",
    title: "Locked for 50 years",
    body: "Same monthly payment for half a century. No utility rate hike applies. Ever.",
  },
];

export default function Product() {
  return (
    <Section id="product">
      <div className="text-center mb-12">
        <p className="label mb-3">The product</p>
        <h2
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#04342C" }}
        >
          What we're selling
        </h2>
        <p className="mt-3 text-base" style={{ color: "#555" }}>
          The simplest possible offer for the homeowner.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
      >
        {cards.map((c, i) => (
          <motion.div key={c.title} variants={fadeUp}>
            <div
              className="h-full rounded-2xl p-6 transition-all duration-300 hover:shadow-md"
              style={{
                background: i % 2 === 0 ? "#E1F5EE" : "#04342C",
              }}
            >
              <div
                className="text-2xl mb-4"
                style={{ filter: "saturate(1.2)" }}
              >
                {c.icon}
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: i % 2 === 0 ? "#04342C" : "#9FE1CB" }}
              >
                {c.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: i % 2 === 0 ? "#555" : "#C0E8DA" }}
              >
                {c.body}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
