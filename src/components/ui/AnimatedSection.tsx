"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

type AnimatedSectionProps = {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div";
  stagger?: boolean;
  delay?: number;
};

export default function AnimatedSection({
  children,
  className,
  as = "section",
  stagger = false,
  delay = 0,
}: AnimatedSectionProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={stagger ? staggerParent : revealVariants}
      transition={stagger ? undefined : { delay }}
    >
      {children}
    </MotionTag>
  );
}
