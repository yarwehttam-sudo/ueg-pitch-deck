"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./ui/Section";
import { fadeUp, viewportOnce } from "@/lib/animations";
import ComparisonChart from "./ComparisonChart";
import EVCalculator from "./EVCalculator";

// Sub-section A: Why we exist
const storyCards = [
  {
    id: "targets",
    label: "STATE TARGETS",
    icon: "🏛",
    title: "Federal + State Mandates",
    body: "9 states have active clean energy requirements pushing homeowners toward solar. Utilities are raising rates annually to fund grid upgrades. The policy tailwind is structural — not a blip.",
  },
  {
    id: "credits",
    label: "FEDERAL CREDITS",
    icon: "💰",
    title: "The Tax Credit Engine",
    body: "The Inflation Reduction Act provides a 30% federal investment tax credit on residential solar installs. For a 10kW system, that's $8,000–$12,000 in credits — enough to make the $0 upfront model work without homeowner financing.",
  },
  {
    id: "delivers",
    label: "UEG DELIVERS",
    icon: "⚡",
    title: "What UEG Does With It",
    body: "We channel the credit into a prepaid lease — so the homeowner pays nothing upfront, gets a locked monthly rate for 50 years, and never worries about utility rate hikes again. The credit doesn't go to a bank. It goes to the customer's benefit.",
  },
];

export default function DoorstepDemo() {
  const [activeStory, setActiveStory] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"why" | "chart" | "calc">("why");

  const tabs = [
    { id: "why" as const, label: "Why We Exist" },
    { id: "chart" as const, label: "50-Year Comparison" },
    { id: "calc" as const, label: "EV Calculator" },
  ];

  return (
    <Section id="demo" soft>
      <div className="text-center mb-10">
        <p className="label mb-3">Live doorstep demo</p>
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-2xl md:text-3xl font-bold"
          style={{ color: "#04342C" }}
        >
          See what reps see at the door.
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-3 text-base max-w-xl mx-auto"
          style={{ color: "#555" }}
        >
          Interactive prototypes of the three tools reps use at every door.
          These run on an iPad in 25–35 minutes, start to close.
        </motion.p>
      </div>

      {/* Tab selector */}
      <div
        className="flex rounded-2xl p-1.5 mb-8 gap-1 max-w-lg mx-auto"
        style={{ background: "#E1F5EE" }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer"
            style={{
              background: activeTab === tab.id ? "#04342C" : "transparent",
              color: activeTab === tab.id ? "#fff" : "#0F6E56",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Sub-section A: Why we exist */}
        {activeTab === "why" && (
          <motion.div
            key="why"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-center text-sm mb-6" style={{ color: "#888" }}>
              Tap each card to reveal the story behind the product.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {storyCards.map((card) => (
                <motion.button
                  key={card.id}
                  onClick={() =>
                    setActiveStory(activeStory === card.id ? null : card.id)
                  }
                  className="text-left rounded-2xl p-6 cursor-pointer transition-all duration-300 w-full"
                  style={{
                    background:
                      activeStory === card.id ? "#04342C" : "#fff",
                    border: `2px solid ${activeStory === card.id ? "#04342C" : "#E1F5EE"}`,
                    boxShadow:
                      activeStory === card.id
                        ? "0 8px 24px rgba(4,52,44,0.15)"
                        : "none",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-2xl mb-3">{card.icon}</div>
                  <p
                    className="label mb-2"
                    style={{
                      color: activeStory === card.id ? "#9FE1CB" : "#888",
                    }}
                  >
                    {card.label}
                  </p>
                  <h3
                    className="font-bold text-sm mb-2"
                    style={{
                      color: activeStory === card.id ? "#fff" : "#04342C",
                    }}
                  >
                    {card.title}
                  </h3>
                  <AnimatePresence>
                    {activeStory === card.id && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs leading-relaxed"
                        style={{ color: "#C0E8DA" }}
                      >
                        {card.body}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {activeStory !== card.id && (
                    <p className="text-xs" style={{ color: "#9FE1CB", opacity: 0 }}>
                      {card.body}
                    </p>
                  )}
                </motion.button>
              ))}
            </div>
            {!activeStory && (
              <p className="text-center text-xs mt-4" style={{ color: "#888" }}>
                ↑ Tap any card above
              </p>
            )}
          </motion.div>
        )}

        {/* Sub-section B: 50-year chart */}
        {activeTab === "chart" && (
          <motion.div
            key="chart"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-center text-sm mb-6" style={{ color: "#888" }}>
              Tap the button to animate the 50-year rate comparison.
            </p>
            <ComparisonChart
              years={50}
              startRate={120}
              annualIncrease={0.04}
              uegRate={85}
            />
          </motion.div>
        )}

        {/* Sub-section C: EV Calculator */}
        {activeTab === "calc" && (
          <motion.div
            key="calc"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <EVCalculator />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
