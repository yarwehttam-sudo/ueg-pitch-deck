"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const volume = [
  { yr: "Year 1", installs: "100+", detail: "Utah operations — proof of install rhythm + quality." },
  { yr: "Year 3", installs: "1,000+/yr", detail: "9-state footprint. Consistent volume across regions." },
  { yr: "Ongoing", installs: "50-year", detail: "Bi-annual maintenance per system — compounding service volume." },
];

const terms = [
  { title: "Exclusivity available", detail: "First partners to scale with us get right-of-first-refusal in their region." },
  { title: "Per-install fees + maintenance", detail: "Paid on install. Recurring maintenance contract revenue per system." },
  { title: "Master qualifier opportunity", detail: "Master electrician lead role for panel upgrades across the install base." },
  { title: "Equity discussion", detail: "For partners interested in deeper alignment — equity terms available to discuss." },
];

export default function PartnerEnding() {
  return (
    <>
      {/* Section 13: Operational moat */}
      <Section id="moat" soft>
        <div className="max-w-2xl mx-auto">
          <p className="label mb-4 text-center">The operational moat</p>
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-8"
            style={{ color: "#04342C" }}
          >
            Why partners who scale with us win
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="flex flex-col gap-5"
          >
            <motion.div
              variants={fadeUp}
              className="rounded-2xl p-7"
              style={{ background: "#fff", border: "1px solid #E1F5EE" }}
            >
              <p className="text-base leading-relaxed" style={{ color: "#1a1a1a" }}>
                Most install partners work for solar companies that come and go.
                <strong style={{ color: "#04342C" }}> UEG is built around 50-year customer contracts</strong> — meaning
                consistent, predictable volume for partners who grow with us.
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="rounded-2xl p-7"
              style={{ background: "#E1F5EE" }}
            >
              <p className="text-base leading-relaxed" style={{ color: "#04342C" }}>
                Every customer is a 50-year revenue stream. That stability flows
                downstream — to install partners and maintenance partners alike.
                You're not chasing the next solar company. You're building a base.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* Section 14: Volume trajectory */}
      <Section id="volume">
        <div className="text-center mb-10">
          <p className="label mb-3">Volume trajectory</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#04342C" }}>
            What you're signing up for
          </h2>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {volume.map((v) => (
            <motion.div
              key={v.yr}
              variants={fadeUp}
              className="text-center rounded-2xl p-7"
              style={{ background: "#04342C" }}
            >
              <p className="label mb-2" style={{ color: "#9FE1CB" }}>
                {v.yr}
              </p>
              <p className="text-3xl font-bold mb-2" style={{ color: "#fff" }}>
                {v.installs}
              </p>
              <p className="text-sm" style={{ color: "#C0E8DA" }}>
                {v.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 15: Partnership structure */}
      <Section id="partnership" dark>
        <div className="text-center mb-10">
          <p className="label mb-3" style={{ color: "#9FE1CB" }}>
            Partnership structure
          </p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#fff" }}>
            What working together looks like
          </h2>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {terms.map((t) => (
            <motion.div
              key={t.title}
              variants={fadeUp}
              className="rounded-2xl p-6"
              style={{
                background: "rgba(159,225,203,0.07)",
                border: "1px solid rgba(159,225,203,0.15)",
              }}
            >
              <h3 className="font-bold text-base mb-2" style={{ color: "#9FE1CB" }}>
                {t.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#C0E8DA" }}>
                {t.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-lg font-semibold" style={{ color: "#fff" }}>
            Ready to talk specifics? Let's structure something that works for both of us.
          </p>
        </motion.div>
      </Section>
    </>
  );
}
