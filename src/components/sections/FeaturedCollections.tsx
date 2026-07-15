"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { categoryLabels, products, type ProductCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

const collections: { category: ProductCategory; image: string; blurb: string }[] = [
  {
    category: "rings",
    image: products.find((p) => p.category === "rings")!.images[0],
    blurb: "Solitaires, halos, and bands for every hand.",
  },
  {
    category: "necklaces",
    image: products.find((p) => p.category === "necklaces")!.images[0],
    blurb: "Pearls, pendants, and layered gold chains.",
  },
  {
    category: "earrings",
    image: products.find((p) => p.category === "earrings")!.images[0],
    blurb: "Sculpted hoops finished entirely by hand.",
  },
  {
    category: "bracelets",
    image: products.find((p) => p.category === "bracelets")!.images[0],
    blurb: "Tennis lines and bangles in gold and diamond.",
  },
  {
    category: "wedding",
    image: products.find((p) => p.category === "wedding")!.images[0],
    blurb: "Engagement rings and bridal sets, made to last.",
  },
];

const AUTOPLAY_INTERVAL = 2000;

export default function FeaturedCollections() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    skipSnaps: false,
    dragFree: false,
  });
  const reduceMotion = useReducedMotion();
  const direction = useRef<1 | -1>(1);
  const paused = useRef(false);

  useEffect(() => {
    if (!emblaApi || reduceMotion) return;

    const step = () => {
      if (paused.current) return;
      if (direction.current === 1) {
        if (emblaApi.canScrollNext()) {
          emblaApi.scrollNext();
        } else {
          direction.current = -1;
          emblaApi.scrollPrev();
        }
      } else {
        if (emblaApi.canScrollPrev()) {
          emblaApi.scrollPrev();
        } else {
          direction.current = 1;
          emblaApi.scrollNext();
        }
      }
    };

    const id = setInterval(step, AUTOPLAY_INTERVAL);

    const pause = () => (paused.current = true);
    const resume = () => (paused.current = false);
    emblaApi.on("pointerDown", pause);
    emblaApi.on("pointerUp", resume);

    return () => {
      clearInterval(id);
      emblaApi.off("pointerDown", pause);
      emblaApi.off("pointerUp", resume);
    };
  }, [emblaApi, reduceMotion]);

  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-8">
        <p className="text-caption text-muted max-w-xs">
          Browse by category, or view the full collection.
        </p>
      </div>

      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y"
        ref={emblaRef}
      >
        <div className="flex gap-6 px-6 md:px-10">
          {collections.map((c) => (
            <Link
              key={c.category}
              href={`/shop?category=${c.category}`}
              draggable={false}
              className={cn(
                "group relative shrink-0 basis-[78%] sm:basis-[48%] lg:basis-[30%] aspect-[3/4] overflow-hidden bg-ink-800"
              )}
            >
              <Image
                src={c.image}
                alt={categoryLabels[c.category]}
                fill
                draggable={false}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 78vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-1">
                <span className="font-serif text-3xl text-text-on-dark">
                  {categoryLabels[c.category]}
                </span>
                <span className="text-caption text-text-on-dark/70 max-w-[85%]">
                  {c.blurb}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
