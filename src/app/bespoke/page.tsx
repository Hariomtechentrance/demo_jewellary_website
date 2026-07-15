import type { Metadata } from "next";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ImageReveal from "@/components/ui/ImageReveal";
import Marquee from "@/components/ui/Marquee";
import Button from "@/components/ui/Button";
import { lifestyleImages, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Bespoke — Maison Averil",
  description:
    "Commission a one-of-a-kind piece with Maison Averil's bespoke design service, from first sketch to final polish.",
};

const steps = [
  {
    step: "01",
    title: "Consultation",
    body: "A private conversation — in person or virtual — about the occasion, budget, and the story the piece should tell.",
  },
  {
    step: "02",
    title: "Design & Render",
    body: "Our designers produce sketches and a 3D render of your piece, revised until every detail is right.",
  },
  {
    step: "03",
    title: "Sourcing & Craft",
    body: "Stones are hand-selected and the piece is cast, set, and polished by the same goldsmith from start to finish.",
  },
  {
    step: "04",
    title: "Delivery",
    body: "Your piece arrives in person or by insured courier, along with its provenance and care documentation.",
  },
];

const gallery = products.slice(0, 3);

export default function BespokePage() {
  return (
    <div>
      <div className="relative h-[60vh] min-h-[460px] w-full overflow-hidden bg-ink-900">
        <Image
          src={lifestyleImages.goldMaterials}
          alt="Gold bars, raw material for bespoke jewelry"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-ink-900/70" />
        <div className="relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex flex-col justify-end pb-16">
          <Eyebrow light>Bespoke Atelier</Eyebrow>
          <TextReveal
            as="h1"
            className="font-serif text-display-xl text-text-on-dark mt-3 max-w-2xl leading-[1.02]"
          >
            One idea, made once, made for you.
          </TextReveal>
          <p className="text-body-lg text-text-on-dark/70 mt-6 max-w-lg">
            From a sketch on a napkin to a piece passed down for
            generations — our bespoke service exists for the jewelry that
            doesn&apos;t exist yet.
          </p>
        </div>
      </div>

      <Marquee
        items={["Private Consultations", "Hand-Selected Stones", "One Goldsmith, Start to Finish"]}
        tone="light"
      />

      <AnimatedSection className="py-24 md:py-32" stagger>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="The Process"
            title="Four steps, no shortcuts"
            align="center"
            className="mx-auto mb-16"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((item) => (
              <div key={item.step} className="flex flex-col gap-3">
                <span className="font-serif text-4xl text-gold-dark italic">
                  {item.step}
                </span>
                <h3 className="font-serif text-headline text-text-on-light">
                  {item.title}
                </h3>
                <p className="text-body text-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-24 md:py-32 bg-ivory-300">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Recent Commissions"
            title="A few pieces we've made once"
            className="mb-12"
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {gallery.map((product) => (
              <ImageReveal key={product.slug} className="aspect-[4/5]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </ImageReveal>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-24 md:py-32 bg-ink-900">
        <div className="mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow="Begin"
            title="Bespoke pieces start at $3,500."
            description="Most commissions take 6–10 weeks from consultation to delivery. Request a consultation to begin the conversation."
            align="center"
            light
          />
          <Button href="/contact" variant="solid" tone="light">
            Request a Consultation
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
}
