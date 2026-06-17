"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Section from "./ui/Section";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const items = [
  {
    text: "SR Energy install company live",
    detail: "~30 states, active EPC operations",
  },
  {
    text: "Participate Energy partnership",
    detail: "In progress — formalization underway",
  },
  {
    text: "Master electrician partner onboarded",
    detail: "Sam — Mountain Ridge Electric",
  },
  {
    text: "Notion operations infrastructure",
    detail: "UEG Reps, Doorstep Leads, full CRM pipeline",
  },
  {
    text: "Interactive doorstep prototypes",
    detail: "3-screen pitch flow + live EV calculator",
  },
  {
    text: "Hey Again LLC — sister venture",
    detail: "AI-powered SaaS, launching this month",
  },
  {
    text: "Revenue active via Grid Plus Financial",
    detail: "Selling deals today",
  },
];

export default function AlreadyBuilt() {
  return (
    <Section id="built" dark>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="label mb-3" style={{ color: "#9FE1CB" }}>
            Proof points
          </p>
          <h2
            className="text-2xl md:text-3xl font-bold"
            style={{ color: "#fff" }}
          >
            This isn't a pitch deck. Here's what's running today.
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          className="flex flex-col gap-4"
        >
          {items.map((item) => (
            <motion.div
              key={item.text}
              variants={fadeUp}
              className="flex items-start gap-4 rounded-xl p-5"
              style={{
                background: "rgba(159,225,203,0.07)",
                border: "1px solid rgba(159,225,203,0.15)",
              }}
            >
              <div
                className="shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: "#9FE1CB" }}
              >
                <Check size={14} style={{ color: "#04342C" }} strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: "#fff" }}>
                  {item.text}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#9FE1CB", opacity: 0.75 }}>
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center mt-10"
        >
          <p
            className="text-xl font-bold"
            style={{ color: "#9FE1CB" }}
          >
            We're operational. We're refining. Now we scale.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
