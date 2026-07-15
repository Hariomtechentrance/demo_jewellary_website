"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { heroSlides } from "@/lib/products";

const SLIDE_DURATION = 5000;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setTimeout(() => {
      setActive((i) => (i + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearTimeout(id);
  }, [reduceMotion, active]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-900"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[active].image}
              alt={heroSlides[active].alt}
              fill
              priority={active === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-ink-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 via-transparent to-ink-900/40" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col gap-6 max-w-xl"
        >
          <Eyebrow light>Est. 1998 &middot; Fine Jewelry Atelier</Eyebrow>
          <h1 className="font-serif text-display-2xl leading-[0.98] text-text-on-dark">
            Heirlooms,
            <br />
            <span className="text-shimmer italic">reimagined.</span>
          </h1>
          <p className="text-body-lg text-text-on-dark/70 max-w-md">
            Each piece is hand-finished in small batches, designed to be worn
            today and passed down tomorrow.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button href="/shop" variant="solid" tone="light">
              Explore Collections
            </Button>
            <Button href="/about" variant="outline" tone="light">
              Our Craft
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-text-on-dark/50"
      >
        <span className="text-overline uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-text-on-dark/30" />
      </motion.div>
    </div>
  );
}
