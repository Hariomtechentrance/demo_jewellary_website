import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/ui/ImageReveal";
import { lifestyleImages } from "@/lib/products";

export default function CraftsmanshipTeaser() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
      <div className="relative order-2 md:order-1">
        <ImageReveal className="aspect-[4/5]">
          <Image
            src={lifestyleImages.hangingNecklaces}
            alt="Necklaces hanging in the atelier"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>
        <div className="absolute -bottom-6 -right-6 hidden md:block h-32 w-32 border border-gold/40" />
      </div>

      <div className="order-1 md:order-2 flex flex-col gap-6">
        <SectionHeading
          eyebrow="The Atelier"
          title="Every piece begins as a sketch, and ends in someone's hands."
          description="From wax model to final polish, each design passes through the same small team of goldsmiths — a process we've kept deliberately slow since 1998."
        />
        <ul className="flex flex-col gap-4 text-body text-muted">
          <li className="flex gap-3">
            <span className="text-gold-dark font-serif italic">01</span>
            Ethically sourced metals and conflict-free stones.
          </li>
          <li className="flex gap-3">
            <span className="text-gold-dark font-serif italic">02</span>
            Hand-finished and inspected before it ever leaves the bench.
          </li>
          <li className="flex gap-3">
            <span className="text-gold-dark font-serif italic">03</span>
            Backed by a lifetime repair and resizing guarantee.
          </li>
        </ul>
        <div>
          <Button href="/about" variant="outline" tone="dark">
            Read Our Story
          </Button>
        </div>
      </div>
    </div>
  );
}
