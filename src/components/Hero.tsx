"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { type Audience, audienceTaglines } from "@/lib/content";

export default function Hero({ audience }: { audience: Audience }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{ background: "#04342C" }}
    >
      {/* Top nav area spacer */}
      <div className="h-[68px]" />

      {/* Logo top-left */}
      <div className="px-8 pt-8 md:px-14">
        <Logo size="md" light />
      </div>

      {/* Centered content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="label mb-6"
            style={{ color: "#9FE1CB" }}
          >
            United Energy Group — Pitch Overview
          </motion.p>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ color: "#fff", letterSpacing: "-0.02em" }}
          >
            Locked-in energy rates.{" "}
            <span style={{ color: "#9FE1CB" }}>For 50 years.</span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto"
            style={{ color: "#C0E8DA" }}
          >
            United Energy Group is rebuilding how homeowners pay for power —
            no credit checks, no upfront cost, no rate hikes.
          </motion.p>

          {/* Audience tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full"
            style={{
              background: "rgba(159,225,203,0.12)",
              border: "1px solid rgba(159,225,203,0.25)",
            }}
          >
            <span className="text-sm font-medium" style={{ color: "#9FE1CB" }}>
              {audienceTaglines[audience]}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="flex justify-center pb-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} style={{ color: "#9FE1CB", opacity: 0.7 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
