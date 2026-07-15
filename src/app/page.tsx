import Hero from "@/components/sections/Hero";
import FeaturedCollections from "@/components/sections/FeaturedCollections";
import CraftsmanshipTeaser from "@/components/sections/CraftsmanshipTeaser";
import PromoBanner from "@/components/sections/PromoBanner";
import StatsCounter from "@/components/sections/StatsCounter";
import NewsletterForm from "@/components/sections/NewsletterForm";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";
import { lifestyleImages } from "@/lib/products";

const tickerItems = [
  "Handcrafted in Small Batches",
  "Ethically Sourced Materials",
  "Lifetime Repair Guarantee",
  "Complimentary Resizing",
];

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee items={tickerItems} />

      <AnimatedSection className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12">
          <SectionHeading
            eyebrow="Collections"
            title="Shop by Category"
            align="left"
          />
        </div>
        <FeaturedCollections />
      </AnimatedSection>

      <PromoBanner
        image={lifestyleImages.bridalModelWhite}
        alt="Bride wearing layered gold necklaces and rings"
        eyebrow="The Wedding Edit"
        title="Engagement rings and bridal sets, made to be heirlooms."
        description="Our wedding collection is built for two dates: the one it's made for, and every anniversary after."
        ctaLabel="Shop Wedding"
        ctaHref="/shop?category=wedding"
      />

      <AnimatedSection className="py-24 md:py-32 bg-ivory-300">
        <CraftsmanshipTeaser />
      </AnimatedSection>

      <StatsCounter />

      <AnimatedSection className="py-24 md:py-32 bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_30%_20%,#C6A15B,transparent_45%)]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6">
          <span className="text-overline uppercase tracking-[0.25em] text-gold">
            Join the Atelier List
          </span>
          <h2 className="font-serif text-display-lg text-text-on-dark leading-tight">
            Be first to know about{" "}
            <span className="text-shimmer italic">new arrivals</span> and
            private viewings.
          </h2>
          <NewsletterForm />
        </div>
      </AnimatedSection>
    </>
  );
}
