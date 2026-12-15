import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES } from "@/data/blogs";
import { getBlogBySlug } from "@/data/blogDetails";
import { BlogDetailClient } from "@/components/blogs/BlogDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getBlogBySlug(slug);
  if (!result) {
    return { title: "Article Not Found" };
  }
  return {
    title: `${result.article.title} · Blogs`,
    description: result.article.excerpt,
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const result = getBlogBySlug(slug);
  if (!result) {
    notFound();
  }
  return (
    <BlogDetailClient
      article={result.article}
      detail={result.detail}
      nextArticle={result.nextArticle}
      relatedArticles={result.relatedArticles}
    />
  );
}
