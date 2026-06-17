"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, slideInLeft, slideInRight, stagger, viewportOnce } from "@/lib/animations";

const frictions = [
  {
    num: "01",
    title: "Credit checks shut out 40% of homeowners",
    body: "Traditional solar loans require a 650+ credit score. Nearly half of potential customers are disqualified before they hear a word.",
  },
  {
    num: "02",
    title: "25-year loans feel like forever",
    body: "Asking a homeowner to sign a 25-year financial instrument tied to their house is a hard ask. The objection is real.",
  },
  {
    num: "03",
    title: '"Another solar guy at the door" fatigue',
    body: "The industry has a reputation problem. Most reps lead with the panel — we lead with the electric bill. Different conversation entirely.",
  },
];

export default function Problem() {
  return (
    <Section id="problem">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16">
        {/* Left */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInLeft}
        >
          <p className="label mb-4">The problem</p>
          <h2
            className="text-2xl md:text-3xl font-bold mb-8 leading-tight"
            style={{ color: "#04342C" }}
          >
            The Solar Industry's Three Friction Points
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger}
            className="flex flex-col gap-6"
          >
            {frictions.map((f) => (
              <motion.div
                key={f.num}
                variants={fadeUp}
                className="flex gap-4"
              >
                <div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "#E1F5EE", color: "#0F6E56" }}
                >
                  {f.num}
                </div>
                <div>
                  <h3
                    className="font-semibold text-base mb-1"
                    style={{ color: "#1a1a1a" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                    {f.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideInRight}
        >
          <p className="label mb-4" style={{ color: "#A32D2D" }}>
            Universal pain
          </p>
          <h2
            className="text-2xl md:text-3xl font-bold mb-8 leading-tight"
            style={{ color: "#1a1a1a" }}
          >
            The Pain That Never Goes Away
          </h2>
          <div
            className="rounded-2xl p-8"
            style={{ background: "#FCEBEB", border: "1px solid #f3d0d0" }}
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div
                  className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "#A32D2D", color: "#fff" }}
                >
                  ↑
                </div>
                <div>
                  <p className="font-semibold" style={{ color: "#1a1a1a" }}>
                    Utility rates rise every year
                  </p>
                  <p className="text-sm mt-1" style={{ color: "#555" }}>
                    Rocky Mountain Power has filed multiple rate increase
                    requests since 2022 — and been approved on all of them.
                  </p>
                </div>
              </div>
              <div
                className="h-px"
                style={{ background: "rgba(163,45,45,0.15)" }}
              />
              <div className="flex items-start gap-3">
                <div
                  className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "#A32D2D", color: "#fff" }}
                >
                  ⚡
                </div>
                <div>
                  <p className="font-semibold" style={{ color: "#1a1a1a" }}>
                    No homeowner is protected
                  </p>
                  <p className="text-sm mt-1" style={{ color: "#555" }}>
                    Every household on grid power absorbs every approved rate
                    hike — automatically, silently, forever.
                  </p>
                </div>
              </div>
              <div
                className="h-px"
                style={{ background: "rgba(163,45,45,0.15)" }}
              />
              <div className="flex items-start gap-3">
                <div
                  className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "#A32D2D", color: "#fff" }}
                >
                  🚗
                </div>
                <div>
                  <p className="font-semibold" style={{ color: "#1a1a1a" }}>
                    EVs are making it worse
                  </p>
                  <p className="text-sm mt-1" style={{ color: "#555" }}>
                    Every EV on the road pushes usage deeper into Tier 2
                    pricing — the expensive tier that most homeowners don't
                    even know exists.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
