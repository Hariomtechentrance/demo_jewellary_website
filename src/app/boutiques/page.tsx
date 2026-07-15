import type { Metadata } from "next";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import BoutiqueGrid from "@/components/boutiques/BoutiqueGrid";
import { lifestyleImages } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Boutiques — Maison Averil",
  description: "Visit a Maison Averil boutique for a private viewing or fitting.",
};

const boutiques = [
  {
    city: "New York",
    address: siteConfig.address,
    phone: siteConfig.phone,
    hours: "Tue–Sat, 11am–6pm",
    note: "Flagship atelier & workshop",
  },
  {
    city: "Los Angeles",
    address: "8420 Melrose Place, Los Angeles, CA 90069",
    phone: "+1 (323) 555 0142",
    hours: "Mon–Sat, 10am–7pm",
    note: "By appointment for bespoke consultations",
  },
  {
    city: "London",
    address: "14 Mount Street, Mayfair, London W1K 3NF",
    phone: "+44 20 7946 0958",
    hours: "Mon–Sat, 10am–6pm",
    note: "Opened 2019",
  },
];

export default function BoutiquesPage() {
  return (
    <div>
      <div className="relative h-[50vh] min-h-[380px] w-full overflow-hidden bg-ink-900">
        <Image
          src={lifestyleImages.boutiqueInterior}
          alt="Maison Averil boutique interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-ink-900/60" />
        <div className="relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex flex-col justify-end pb-16">
          <Eyebrow light>Visit Us</Eyebrow>
          <TextReveal
            as="h1"
            className="font-serif text-display-xl text-text-on-dark mt-3 max-w-2xl leading-[1.02]"
          >
            Our Boutiques
          </TextReveal>
        </div>
      </div>

      <div className="py-24 md:py-32">
        <BoutiqueGrid boutiques={boutiques} />
      </div>
    </div>
  );
}
