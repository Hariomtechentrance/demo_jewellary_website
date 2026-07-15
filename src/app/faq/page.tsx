import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Accordion, { type AccordionItem } from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "FAQ — Maison Averil",
  description:
    "Answers to common questions about sizing, shipping, care, and warranty at Maison Averil.",
};

const faqGroups: { group: string; items: AccordionItem[] }[] = [
  {
    group: "Sizing & Fit",
    items: [
      {
        question: "How do I find my ring size?",
        answer:
          "Every product page links to a printable sizing guide. If you're between sizes, we recommend sizing up — rings are easier to take in than let out. Every ring includes one complimentary resize within the first year.",
      },
      {
        question: "Can bracelets and necklaces be adjusted?",
        answer:
          "Most of our chain bracelets include a two-inch extender for a more flexible fit. Necklace lengths are noted on each product page; bespoke length adjustments can be arranged through our atelier for a small fee.",
      },
    ],
  },
  {
    group: "Shipping & Returns",
    items: [
      {
        question: "How long does shipping take?",
        answer:
          "In-stock pieces ship within 2–3 business days via fully insured courier. Made-to-order and bespoke pieces vary — estimated timelines are provided at checkout or during your consultation.",
      },
      {
        question: "What is your return policy?",
        answer:
          "Unworn pieces in original packaging may be returned within 14 days of delivery for a full refund. Bespoke and engraved pieces are final sale, as they're made specifically for you.",
      },
    ],
  },
  {
    group: "Care & Warranty",
    items: [
      {
        question: "How should I care for my jewelry?",
        answer:
          "Store pieces separately to avoid scratching, remove before swimming or exercising, and avoid direct contact with perfume or lotion. We recommend a professional polish once a year — complimentary at our atelier.",
      },
      {
        question: "What does the lifetime guarantee cover?",
        answer:
          "Every Maison Averil piece includes a lifetime guarantee against manufacturing defects, along with complimentary cleaning, prong tightening, and rhodium replating for white gold pieces.",
      },
    ],
  },
  {
    group: "Materials & Sourcing",
    items: [
      {
        question: "Where do your diamonds and gemstones come from?",
        answer:
          "All diamonds are conflict-free and sourced in accordance with the Kimberley Process. Colored gemstones are traced to small-scale, ethically audited mines wherever possible, with full documentation available on request.",
      },
      {
        question: "Do you offer recycled or lab-grown options?",
        answer:
          "Yes — recycled gold is our default for most pieces, and lab-grown diamonds are available on any design as a substitute for mined stones at a reduced price. Ask your consultant for details.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-4xl px-6 md:px-10 mb-16">
        <Eyebrow>Support</Eyebrow>
        <TextReveal
          as="h1"
          className="font-serif text-display-lg leading-[1.05] mt-3"
        >
          Frequently Asked Questions
        </TextReveal>
        <p className="text-body-lg text-muted mt-6 max-w-xl">
          Can&apos;t find what you&apos;re looking for? Our team is always
          happy to help directly.
        </p>
      </div>

      <div className="mx-auto max-w-4xl px-6 md:px-10 flex flex-col gap-16">
        {faqGroups.map((group) => (
          <AnimatedSection key={group.group}>
            <h2 className="text-overline uppercase tracking-[0.25em] text-gold-dark mb-2">
              {group.group}
            </h2>
            <Accordion items={group.items} />
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="mx-auto max-w-4xl px-6 md:px-10 mt-20 pt-16 border-t border-ink-900/10 flex flex-col items-start gap-6">
        <h2 className="font-serif text-headline">Still have questions?</h2>
        <Button href="/contact" variant="solid" tone="dark">
          Contact Our Team
        </Button>
      </AnimatedSection>
    </div>
  );
}
