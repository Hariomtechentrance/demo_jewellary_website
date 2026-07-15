import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import {
  categoryLabels,
  lifestyleImages,
  products,
  type ProductCategory,
} from "@/lib/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop All Collections — Maison Averil",
  description:
    "Browse rings, necklaces, earrings, bracelets, and wedding jewelry from Maison Averil's fine jewelry collection.",
};

const categories = Object.keys(categoryLabels) as ProductCategory[];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = categories.includes(category as ProductCategory)
    ? (category as ProductCategory)
    : undefined;

  const filtered = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <div>
      <div className="relative h-[45vh] min-h-[380px] w-full overflow-hidden bg-ink-900">
        <Image
          src={lifestyleImages.earringsDramaticLight}
          alt="Gold jewelry in dramatic light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-ink-900/60" />
        <div className="relative z-10 h-full mx-auto max-w-7xl px-6 md:px-10 flex flex-col justify-end pb-14">
          <Eyebrow light>The Collection</Eyebrow>
          <TextReveal
            as="h1"
            className="font-serif text-display-xl text-text-on-dark mt-3 leading-[1.02]"
          >
            {activeCategory ? categoryLabels[activeCategory] : "All Jewelry"}
          </TextReveal>
        </div>
      </div>

      <div className="pt-14 md:pt-16 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 mb-14">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className={cn(
                "px-5 py-2.5 text-caption uppercase tracking-[0.15em] border transition-colors",
                !activeCategory
                  ? "bg-ink-900 text-text-on-dark border-ink-900"
                  : "border-ink-900/20 text-text-on-light/70 hover:border-ink-900"
              )}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/shop?category=${cat}`}
                className={cn(
                  "px-5 py-2.5 text-caption uppercase tracking-[0.15em] border transition-colors",
                  activeCategory === cat
                    ? "bg-ink-900 text-text-on-dark border-ink-900"
                    : "border-ink-900/20 text-text-on-light/70 hover:border-ink-900"
                )}
              >
                {categoryLabels[cat]}
              </Link>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}
