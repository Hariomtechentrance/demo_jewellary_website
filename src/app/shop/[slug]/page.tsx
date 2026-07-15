import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ProductGallery from "@/components/product/ProductGallery";
import ProductGrid from "@/components/product/ProductGrid";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import {
  categoryLabels,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Maison Averil`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <nav className="flex items-center gap-2 text-caption text-muted mb-10">
          <Link href="/shop" className="hover:text-gold-dark transition-colors">
            Shop
          </Link>
          <ChevronRight size={14} />
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-gold-dark transition-colors"
          >
            {categoryLabels[product.category]}
          </Link>
          <ChevronRight size={14} />
          <span className="text-text-on-light">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <ProductGallery images={product.images} alt={product.name} />

          <div className="flex flex-col gap-6 md:pt-4">
            <Eyebrow>{categoryLabels[product.category]}</Eyebrow>
            <h1 className="font-serif text-display-lg leading-[1.05]">
              {product.name}
            </h1>
            <p className="text-headline font-serif text-gold-dark">
              {formatPrice(product.price)}
            </p>
            <p className="text-body-lg text-muted leading-relaxed">
              {product.description}
            </p>

            <div className="border-t border-ink-900/10 pt-6 flex flex-col gap-2">
              <span className="text-overline uppercase tracking-[0.2em] text-muted">
                Materials
              </span>
              <span className="text-body text-text-on-light">
                {product.materials}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mt-2">
              <Button variant="solid" tone="dark">
                Enquire About This Piece
              </Button>
              <Button href="/shop" variant="outline" tone="dark">
                Back to Shop
              </Button>
            </div>

            <p className="text-caption text-muted mt-2">
              Complimentary resizing and a lifetime repair guarantee included
              with every piece.
            </p>
          </div>
        </div>
      </div>

      <AnimatedSection className="mt-28 md:mt-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10 mb-10">
          <h2 className="font-serif text-display-lg">You May Also Like</h2>
        </div>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ProductGrid products={related} />
        </div>
      </AnimatedSection>
    </div>
  );
}
