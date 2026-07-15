"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  children: React.ReactNode;
  className?: string;
  curtainClassName?: string;
  delay?: number;
};

export default function ImageReveal({
  children,
  className,
  curtainClassName = "bg-ink-900",
  delay = 0,
}: ImageRevealProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 0.9,
          ease: [0.76, 0, 0.24, 1],
          delay: delay + 0.15,
        }}
        style={{ transformOrigin: "right" }}
        className={cn("absolute inset-0", curtainClassName)}
      />
    </div>
  );
}
