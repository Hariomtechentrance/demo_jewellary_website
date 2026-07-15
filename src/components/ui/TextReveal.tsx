"use client";

import { motion } from "framer-motion";

type TextRevealProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  delay?: number;
  wordDelay?: number;
};

export default function TextReveal({
  children,
  as: Tag = "span",
  className,
  delay = 0,
  wordDelay = 0.05,
}: TextRevealProps) {
  const words = children.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top pb-[0.15em] -mb-[0.15em]">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * wordDelay,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
