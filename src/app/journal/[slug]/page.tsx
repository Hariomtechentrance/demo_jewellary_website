import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ImageReveal from "@/components/ui/ImageReveal";
import ArticleGrid from "@/components/journal/ArticleGrid";
import {
  articles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/journal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} — Maison Averil Journal`,
    description: article.excerpt,
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = getRelatedArticles(article);

  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <nav className="flex items-center gap-2 text-caption text-muted mb-8">
          <Link href="/journal" className="hover:text-gold-dark transition-colors">
            Journal
          </Link>
          <ChevronRight size={14} />
          <span className="text-text-on-light">{article.category}</span>
        </nav>

        <span className="text-overline uppercase tracking-[0.2em] text-gold-dark">
          {article.category} &middot; {formatDate(article.date)} &middot;{" "}
          {article.readTime}
        </span>
        <h1 className="font-serif text-display-lg leading-[1.05] mt-4">
          {article.title}
        </h1>
      </div>

      <div className="mx-auto max-w-5xl px-6 md:px-10 mt-12">
        <ImageReveal className="aspect-[16/9]">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>
      </div>

      <AnimatedSection className="mx-auto max-w-3xl px-6 md:px-10 mt-12 flex flex-col gap-6">
        {article.content.map((paragraph, i) => (
          <p key={i} className="text-body-lg text-muted leading-relaxed">
            {paragraph}
          </p>
        ))}
      </AnimatedSection>

      {related.length > 0 && (
        <AnimatedSection className="mt-28 md:mt-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10 mb-10">
            <h2 className="font-serif text-display-lg">More From the Journal</h2>
          </div>
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <ArticleGrid articles={related} />
          </div>
        </AnimatedSection>
      )}
    </div>
  );
}
