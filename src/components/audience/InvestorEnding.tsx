"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const vision = [
  { yr: "Year 1", text: "Operational in Utah. 100+ deals closed. Proof of model." },
  { yr: "Year 3", text: "All 9 states active. 1,000+ deals/year. Multi-state ops proven." },
  { yr: "Year 5", text: "UEG portal live, replacing Grid Plus dependency. AI orchestration layer mature." },
  { yr: "Year 10", text: "Vertically integrated regional energy provider. Multi-decade recurring revenue base." },
];

const capitalOps = [
  { title: "Marketing acceleration", detail: "Facebook Ads + Firecrawl scraper for EV channel — the highest-ROI unlock today." },
  { title: "Engineering team", detail: "V1 doorstep app + future customer portal. Technology is the moat, long-term." },
  { title: "Working capital", detail: "Install ramp-up buffer as deal volume scales beyond current float capacity." },
  { title: "State-by-state expansion", detail: "Each new state requires operational setup, licensing, and initial marketing costs." },
];

export default function InvestorEnding() {
  return (
    <>
      {/* Section 13: Vision */}
      <Section id="vision" soft>
        <div className="text-center mb-10">
          <p className="label mb-3">Long-term vision</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#04342C" }}>
            Where this goes
          </h2>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="relative"
        >
          {/* Timeline line */}
          <div
            className="absolute left-8 top-6 bottom-6 w-px hidden sm:block"
            style={{ background: "#C0E8DA" }}
          />
          <div className="flex flex-col gap-6">
            {vision.map((v, i) => (
              <motion.div
                key={v.yr}
                variants={fadeUp}
                className="flex gap-5 items-start"
              >
                <div
                  className="shrink-0 w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-center"
                  style={{ background: "#04342C", color: "#9FE1CB" }}
                >
                  <span className="text-xs font-bold">{v.yr}</span>
                </div>
                <div
                  className="flex-1 rounded-2xl p-5"
                  style={{ background: "#fff", border: "1px solid #E1F5EE" }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: "#1a1a1a" }}>
                    {v.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Section 14: Capital */}
      <Section id="capital">
        <div className="text-center mb-10">
          <p className="label mb-3">Capital deployment</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#04342C" }}>
            Where capital goes
          </h2>
          <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
            These are the specific areas where outside capital accelerates the trajectory.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {capitalOps.map((op) => (
            <motion.div
              key={op.title}
              variants={fadeUp}
              className="rounded-2xl p-6"
              style={{ background: "#FAFAF8", border: "1px solid #E1F5EE" }}
            >
              <h3 className="font-bold text-base mb-2" style={{ color: "#04342C" }}>
                {op.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                {op.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 15: Open conversation */}
      <Section id="conversation" dark>
        <div className="max-w-2xl mx-auto text-center">
          <p className="label mb-5" style={{ color: "#9FE1CB" }}>
            Let's talk
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: "#fff" }}>
            Open conversation.
          </h2>
          <div className="flex flex-col gap-6">
            {[
              "I'm not pitching a round today. I'm showing you what I'm building and where it's going.",
              "If you see what I see, I'd like to know what role you'd want to play.",
              "If you don't, I want to know why.",
            ].map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="rounded-2xl px-7 py-5"
                style={{ background: "rgba(159,225,203,0.08)", border: "1px solid rgba(159,225,203,0.15)" }}
              >
                <p className="text-lg font-medium" style={{ color: "#fff" }}>
                  "{quote}"
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-10"
          >
            <p className="text-sm" style={{ color: "#9FE1CB", opacity: 0.7 }}>
              — Matthew Ray, Founder, United Energy Group
            </p>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
