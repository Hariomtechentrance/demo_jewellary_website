"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type PromoBannerProps = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  height?: string;
  align?: "left" | "center";
};

export default function PromoBanner({
  image,
  alt,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  height = "h-[65vh] min-h-[480px]",
  align = "left",
}: PromoBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden bg-ink-900", height)}
    >
      <motion.div
        style={reduceMotion ? { scale: 1.1 } : { y: bgY, scale: 1.1 }}
        className="absolute inset-0"
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-ink-900/50" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex flex-col justify-center gap-5",
          align === "center" && "items-center text-center"
        )}
      >
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h2 className="font-serif text-display-lg text-text-on-dark leading-[1.05] max-w-xl">
          {title}
        </h2>
        {description && (
          <p className="text-body-lg text-text-on-dark/70 max-w-md">
            {description}
          </p>
        )}
        <div className="mt-2">
          <Button href={ctaHref} variant="solid" tone="light">
            {ctaLabel}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
