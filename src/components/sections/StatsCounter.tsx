"use client";

import { motion } from "framer-motion";
import AnimatedSection, {
  staggerChild,
} from "@/components/ui/AnimatedSection";
import CountUp from "@/components/ui/CountUp";

const stats = [
  { value: 27, suffix: "+", label: "Years of Craft" },
  { value: 12000, suffix: "+", label: "Pieces Delivered" },
  { value: 100, suffix: "%", label: "Ethically Sourced" },
  { value: 3, suffix: "", label: "Boutiques Worldwide" },
];

export default function StatsCounter() {
  return (
    <AnimatedSection
      className="py-20 md:py-24 border-y border-ink-900/10"
      stagger
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={staggerChild}
            className="flex flex-col items-center text-center gap-2"
          >
            <span className="font-serif text-display-lg text-gold-dark">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-caption uppercase tracking-[0.15em] text-muted">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
