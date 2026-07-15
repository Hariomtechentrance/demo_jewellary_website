"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { staggerChild, staggerParent } from "@/components/ui/AnimatedSection";
import ImageReveal from "@/components/ui/ImageReveal";
import type { Article } from "@/lib/journal";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerParent}
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
    >
      {articles.map((article) => (
        <motion.div key={article.slug} variants={staggerChild}>
          <Link href={`/journal/${article.slug}`} className="group block">
            <ImageReveal className="aspect-[4/5] mb-5">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </ImageReveal>
            <span className="text-overline uppercase tracking-[0.2em] text-gold-dark">
              {article.category}
            </span>
            <h3 className="font-serif text-headline mt-2 group-hover:text-gold-dark transition-colors">
              {article.title}
            </h3>
            <p className="text-body text-muted mt-2 leading-relaxed">
              {article.excerpt}
            </p>
            <span className="text-caption text-muted mt-3 block">
              {formatDate(article.date)} &middot; {article.readTime}
            </span>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
