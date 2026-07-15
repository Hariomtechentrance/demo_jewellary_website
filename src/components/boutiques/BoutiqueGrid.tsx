"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Phone } from "lucide-react";
import { staggerChild, staggerParent } from "@/components/ui/AnimatedSection";

export type Boutique = {
  city: string;
  address: string;
  phone: string;
  hours: string;
  note: string;
};

export default function BoutiqueGrid({ boutiques }: { boutiques: Boutique[] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerParent}
      className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-3 gap-8"
    >
      {boutiques.map((b) => (
        <motion.div
          key={b.city}
          variants={staggerChild}
          className="flex flex-col gap-5 p-8 bg-ivory-300"
        >
          <h2 className="font-serif text-headline">{b.city}</h2>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold-dark mt-0.5 shrink-0" />
              <span className="text-body text-muted">{b.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-gold-dark mt-0.5 shrink-0" />
              <span className="text-body text-muted">{b.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="text-gold-dark mt-0.5 shrink-0" />
              <span className="text-body text-muted">{b.hours}</span>
            </li>
          </ul>
          <p className="text-caption uppercase tracking-[0.15em] text-gold-dark mt-auto pt-4 border-t border-ink-900/10">
            {b.note}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
