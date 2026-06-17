"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  soft?: boolean;
  green?: boolean;
}

export default function Section({
  id,
  children,
  className = "",
  dark = false,
  soft = false,
  green = false,
}: SectionProps) {
  const bg = dark
    ? "bg-ueg-primary"
    : soft
    ? "bg-ueg-soft"
    : green
    ? "bg-ueg-lightest"
    : "bg-white";

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={`py-20 px-6 md:px-12 lg:px-20 ${bg} ${className}`}
    >
      <div className="max-w-5xl mx-auto">{children}</div>
    </motion.section>
  );
}
