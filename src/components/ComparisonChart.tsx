"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ComparisonChartProps {
  years?: number;
  startRate?: number;
  annualIncrease?: number;
  uegRate?: number;
}

export default function ComparisonChart({
  years = 50,
  startRate = 120,
  annualIncrease = 0.04,
  uegRate = 85,
}: ComparisonChartProps) {
  const [animated, setAnimated] = useState(false);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const utilityData = Array.from({ length: years + 1 }, (_, i) =>
    startRate * Math.pow(1 + annualIncrease, i)
  );
  const uegData = Array.from({ length: years + 1 }, () => uegRate);

  const maxVal = utilityData[years];
  const minVal = uegRate;
  const range = maxVal - minVal * 0.9;

  const W = 600;
  const H = 220;
  const PAD = { top: 20, right: 20, bottom: 40, left: 52 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const toX = (i: number) => PAD.left + (i / years) * chartW;
  const toY = (val: number) =>
    PAD.top + chartH - ((val - minVal * 0.9) / range) * chartH;

  const utilityPath = utilityData
    .map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`)
    .join(" ");
  const uegPath = uegData
    .map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`)
    .join(" ");

  const fillPath = [
    ...utilityData.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`),
    ...uegData
      .map((v, i) => `L${toX(years - i)},${toY(v)}`)
      .reverse()
      .map((p, i) => (i === 0 ? p.replace("L", "L") : p)),
    "Z",
  ].join(" ");

  const endUtility = utilityData[years];
  const savings = endUtility - uegRate;

  return (
    <div className="w-full">
      <div className="relative rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid #E1F5EE" }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ display: "block" }}
        >
          {/* Y-axis gridlines */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const val = minVal * 0.9 + range * frac;
            const y = toY(val);
            return (
              <g key={frac}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={y}
                  y2={y}
                  stroke="#E1F5EE"
                  strokeWidth={1}
                />
                <text
                  x={PAD.left - 6}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="#888"
                >
                  ${Math.round(val)}
                </text>
              </g>
            );
          })}

          {/* X-axis labels */}
          {[0, 10, 20, 30, 40, 50].map((yr) => (
            <text
              key={yr}
              x={toX(yr)}
              y={H - 10}
              textAnchor="middle"
              fontSize={10}
              fill="#888"
            >
              Yr {yr}
            </text>
          ))}

          {/* Fill area (savings gap) */}
          <motion.path
            d={fillPath}
            fill="rgba(163,45,45,0.06)"
            initial={{ opacity: 0 }}
            animate={{ opacity: animated ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />

          {/* UEG flat line */}
          <motion.path
            d={uegPath}
            fill="none"
            stroke="#04342C"
            strokeWidth={2.5}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: animated ? 1 : 0,
              opacity: animated ? 1 : 0,
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* Utility rising line */}
          <motion.path
            d={utilityPath}
            fill="none"
            stroke="#A32D2D"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray="6 3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: animated ? 1 : 0,
              opacity: animated ? 1 : 0,
            }}
            transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
          />

          {/* End labels */}
          {animated && (
            <>
              <motion.text
                x={toX(years) + 4}
                y={toY(endUtility) + 4}
                fontSize={10}
                fill="#A32D2D"
                fontWeight="600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                ${Math.round(endUtility)}/mo
              </motion.text>
              <motion.text
                x={toX(years) + 4}
                y={toY(uegRate) + 4}
                fontSize={10}
                fill="#04342C"
                fontWeight="600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                ${uegRate}/mo
              </motion.text>
            </>
          )}
        </svg>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 px-4 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 rounded" style={{ background: "#A32D2D", borderTop: "2px dashed #A32D2D" }} />
            <span className="text-xs font-medium" style={{ color: "#555" }}>
              Utility rate (4%/yr increase)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 rounded" style={{ background: "#04342C" }} />
            <span className="text-xs font-medium" style={{ color: "#555" }}>
              UEG locked rate
            </span>
          </div>
        </div>
      </div>

      {/* Trigger button */}
      {!animated && (
        <motion.div className="text-center mt-4">
          <button
            onClick={() => setAnimated(true)}
            className="px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: "#04342C", color: "#fff" }}
          >
            Show 50-Year Comparison →
          </button>
        </motion.div>
      )}

      {animated && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-4 text-center"
        >
          <div
            className="inline-block px-6 py-3 rounded-xl text-sm font-bold"
            style={{ background: "#FCEBEB", color: "#A32D2D" }}
          >
            Savings gap at Year 50: ${Math.round(savings)}/month more on utility
          </div>
        </motion.div>
      )}
    </div>
  );
}
