import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";
import { lifestyleImages, heroImage } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About — Maison Averil",
  description:
    "The story, process, and values behind Maison Averil's fine jewelry atelier.",
};

const process = [
  {
    step: "01",
    title: "Sketch & Design",
    body: "Every piece starts on paper, refined through dozens of iterations before a single tool touches metal.",
  },
  {
    step: "02",
    title: "Wax & Cast",
    body: "A hand-carved wax model is cast in precious metal using the lost-wax method, largely unchanged in a century.",
  },
  {
    step: "03",
    title: "Set & Polish",
    body: "Stones are set by hand under magnification; the piece is polished in stages to a mirror finish.",
  },
  {
    step: "04",
    title: "Inspect & Finish",
    body: "A final quality pass checks every prong and facet before the piece is boxed for its new home.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="relative h-[55vh] min-h-[420px] w-full overflow-hidden bg-ink-900">
        <Image
          src={heroImage}
          alt="Fine jewelry detail"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-ink-900/60" />
        <div className="relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex flex-col justify-end pb-16">
          <Eyebrow light>{siteConfig.founded}</Eyebrow>
          <TextReveal
            as="h1"
            className="font-serif text-display-xl text-text-on-dark mt-3 max-w-2xl leading-[1.02]"
          >
            Made by hand, in an age of machines.
          </TextReveal>
        </div>
      </div>

      <AnimatedSection className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Our Story"
              title="A small atelier, built on a simple idea."
            />
            {/* PLACEHOLDER: replace with real brand story */}
            <p className="text-body-lg text-muted leading-relaxed">
              Maison Averil was founded on the belief that fine jewelry
              shouldn&apos;t need a special occasion. What began as a single
              workbench has grown into a small team of goldsmiths, still
              working from the same principles: honest materials, patient
              craft, and pieces built to outlast trends.
            </p>
            <p className="text-body-lg text-muted leading-relaxed">
              We work in small batches, not seasonal drops — every design
              stays in the collection until it&apos;s replaced by something
              better, not by a calendar.
            </p>
          </div>
          <ImageReveal className="aspect-[4/5]">
            <Image
              src={lifestyleImages.modelHandsBraceletRing}
              alt="Hands wearing gold rings and bracelet"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-24 md:py-32 bg-ink-900" stagger>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Our Process"
            title="From sketch to setting"
            light
            align="center"
            className="mx-auto mb-16"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {process.map((item) => (
              <div key={item.step} className="flex flex-col gap-3">
                <span className="font-serif text-4xl text-gold italic">
                  {item.step}
                </span>
                <h3 className="font-serif text-headline text-text-on-dark">
                  {item.title}
                </h3>
                <p className="text-body text-text-on-dark/60 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow="Visit"
            title="Book a private viewing at our atelier."
            description="Meet with our team to see the full collection in person, or discuss a bespoke commission."
            align="center"
          />
          <Button href="/contact" variant="solid" tone="dark">
            Get in Touch
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
}
