import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ArticleGrid from "@/components/journal/ArticleGrid";
import { articles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal — Maison Averil",
  description:
    "Styling guides, craft stories, and care tips from the Maison Averil atelier.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function JournalPage() {
  const [featured, ...rest] = articles;

  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-16">
        <Eyebrow>Journal</Eyebrow>
        <TextReveal
          as="h1"
          className="font-serif text-display-lg leading-[1.05] mt-3 max-w-xl"
        >
          Stories from the atelier.
        </TextReveal>
      </div>

      <AnimatedSection className="mx-auto max-w-7xl px-6 md:px-10 mb-20">
        <Link
          href={`/journal/${featured.slug}`}
          className="group grid md:grid-cols-2 gap-8 md:gap-12 items-center"
        >
          <ImageReveal className="aspect-[4/3]">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </ImageReveal>
          <div className="flex flex-col gap-4">
            <span className="text-overline uppercase tracking-[0.2em] text-gold-dark">
              {featured.category} &middot; {formatDate(featured.date)}
            </span>
            <h2 className="font-serif text-display-lg leading-[1.05] group-hover:text-gold-dark transition-colors">
              {featured.title}
            </h2>
            <p className="text-body-lg text-muted leading-relaxed max-w-lg">
              {featured.excerpt}
            </p>
            <span className="text-caption uppercase tracking-[0.15em] text-text-on-light underline underline-offset-4">
              Read the Story
            </span>
          </div>
        </Link>
      </AnimatedSection>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ArticleGrid articles={rest} />
      </div>
    </div>
  );
}
