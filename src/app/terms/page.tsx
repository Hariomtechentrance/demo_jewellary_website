import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";

export const metadata: Metadata = {
  title: "Terms of Service — Maison Averil",
  description: "The terms that govern use of the Maison Averil website and purchases.",
};

const sections = [
  {
    title: "Orders & Payment",
    // PLACEHOLDER: replace with real terms of service copy before launch.
    body: "All prices are listed in US dollars and are subject to change without notice. Orders are confirmed once payment has been successfully processed. Made-to-order and bespoke pieces may require a non-refundable deposit at the time of order.",
  },
  {
    title: "Shipping & Risk of Loss",
    body: "Risk of loss passes to you upon delivery to the shipping carrier. All shipments are fully insured; in the rare event of loss or damage in transit, contact us immediately so we can file a claim on your behalf.",
  },
  {
    title: "Returns & Warranty",
    body: "Returns are accepted within 14 days of delivery on unworn, unaltered pieces in original packaging, as detailed in our FAQ. All pieces are covered by our lifetime guarantee against manufacturing defects.",
  },
  {
    title: "Intellectual Property",
    body: "All designs, photography, and content on this site are the property of Maison Averil and may not be reproduced without written permission.",
  },
];

export default function TermsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Eyebrow>Legal</Eyebrow>
        <TextReveal as="h1" className="font-serif text-display-lg leading-[1.05] mt-3">
          Terms of Service
        </TextReveal>
        <p className="text-caption text-muted mt-4">Last updated January 2026</p>

        <div className="flex flex-col gap-10 mt-14">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-headline mb-3">{s.title}</h2>
              <p className="text-body-lg text-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
