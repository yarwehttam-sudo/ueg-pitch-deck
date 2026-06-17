"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { fadeUp, stagger } from "@/lib/animations";

const advantages = [
  { icon: "📱", title: "AI-powered iPad app", detail: "The app does the math for you. Proposals generated in real-time at the door." },
  { icon: "⚡", title: "Real-time MPU detection", detail: "Know before you sign whether a panel upgrade is needed. No margin surprises." },
  { icon: "📐", title: "Site survey done at the door", detail: "No second visit. No lost deals waiting for an inspector to show up." },
  { icon: "📋", title: "Notion CRM", detail: "Every lead tracked. Nothing falls through the cracks. Your pipeline is always visible." },
];

const evSegs = [
  { seg: "A", hook: "Free charger + locked rate", comp: "$200/kW", benefit: "$250/kW EV reimbursement" },
  { seg: "B", hook: "Lock in before Tier 2 hits", comp: "$300/kW", benefit: "$150/kW first-year credit" },
  { seg: "C", hook: "Stop the bleeding", comp: "$450/kW", benefit: "Pain felt — close rate higher" },
];

export default function RecruitEnding() {
  return (
    <>
      {/* Section 13: Rep advantage */}
      <Section id="advantage" soft>
        <div className="text-center mb-10">
          <p className="label mb-3">The rep advantage</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#04342C" }}>
            Tools most solar reps have never seen.
          </h2>
          <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
            Standard Utah commission: $450/kW.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {advantages.map((a) => (
            <motion.div
              key={a.title}
              variants={fadeUp}
              className="rounded-2xl p-6"
              style={{ background: "#fff", border: "1px solid #E1F5EE" }}
            >
              <div className="text-2xl mb-3">{a.icon}</div>
              <h3 className="font-bold text-base mb-1.5" style={{ color: "#04342C" }}>
                {a.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                {a.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 14: EV channel */}
      <Section id="ev-channel">
        <div className="text-center mb-10">
          <p className="label mb-3">The 3-segment EV channel</p>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#04342C" }}>
            Most reps cold-knock random homes.
          </h2>
          <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "#555" }}>
            UEG reps get pre-qualified EV-buyer leads that convert at multiples
            of cold doors. Three distinct segments, each with a purpose-built hook.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="flex flex-col gap-4"
        >
          {evSegs.map((seg) => (
            <motion.div
              key={seg.seg}
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 rounded-2xl p-6 items-center"
              style={{ background: "#FAFAF8", border: "1px solid #E1F5EE" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ background: "#04342C", color: "#9FE1CB" }}
                >
                  {seg.seg}
                </div>
                <div>
                  <p className="text-xs font-semibold label">Hook</p>
                  <p className="text-sm font-medium" style={{ color: "#1a1a1a" }}>{seg.hook}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold label mb-1">Your comp</p>
                <p className="text-lg font-bold" style={{ color: "#04342C" }}>{seg.comp}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold label mb-1">Customer gets</p>
                <p className="text-sm" style={{ color: "#555" }}>{seg.benefit}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Section 15: What success looks like */}
      <Section id="success" dark>
        <div className="max-w-2xl mx-auto text-center">
          <p className="label mb-4" style={{ color: "#9FE1CB" }}>What success looks like</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: "#fff" }}>
            If you're a closer, this is the best setup in solar.
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-8 mb-8"
            style={{
              background: "rgba(159,225,203,0.1)",
              border: "1px solid rgba(159,225,203,0.25)",
            }}
          >
            <div className="text-4xl font-bold mb-2" style={{ color: "#9FE1CB" }}>
              $24K+/month
            </div>
            <p className="text-sm" style={{ color: "#C0E8DA" }}>
              3 deals/week at $2K avg commission — realistic with the EV channel
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col gap-4 text-left mb-8"
          >
            {[
              "Tools, training, and leads — all provided",
              "AI app means faster closes and fewer deal-killers",
              "Career path: rep → team lead → regional manager → partner",
              "First reps in get the best territory and the most deal flow",
            ].map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                className="flex items-start gap-3"
              >
                <div
                  className="shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "#9FE1CB", color: "#04342C" }}
                >
                  ✓
                </div>
                <p className="text-sm" style={{ color: "#C0E8DA" }}>
                  {item}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm"
            style={{ color: "#9FE1CB", opacity: 0.7 }}
          >
            — Matthew Ray, Founder, United Energy Group
          </motion.p>
        </div>
      </Section>
    </>
  );
}
