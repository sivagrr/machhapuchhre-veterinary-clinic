import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { articles } from "@/config/articles";
import { coverFor } from "@/config/article-covers";
import { getPublishedArticle, getPublishedArticles } from "@/lib/blog-store";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  return article ? { title: `${article.title} | Machhapuchhre Veterinary Clinic`, description: article.summary } : { title: "Guide not found" };
}

async function ArticleContent({ slug }: { slug: string }) {
  await connection();
  const article = await getPublishedArticle(slug);
  if (!article) notFound();
  const cover = coverFor(article);
  const related = (await getPublishedArticles()).filter((item) => item.slug !== slug).slice(0, 2);

  return <main className="article-page">
    <div className="article-top shell">
      <nav className="care-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{article.title}</span></nav>
      <header className="article-hero"><div className="article-hero-copy"><p className="section-overline">{article.category.toUpperCase()} · MACHHAPUCHHRE GUIDES</p><h1>{article.title}</h1><p>{article.summary}</p><a href="#article-content" className="article-start-link">Start reading</a></div><div className={`article-hero-cover ${cover.art ? "article-hero-cover-art" : ""}`}><Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 800px) 100vw, 440px" /></div></header>
    </div>
    <div className="article-layout shell" id="article-content">
      <article className="article-body">{article.sections.map((section, index) => <section key={`${section.heading}-${index}`} id={`section-${index + 1}`}><div className="article-section-marker"><span>{String(index + 1).padStart(2, "0")}</span><span>{article.category}</span></div><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</section>)}<div className="article-note"><strong>A note from the clinic</strong><p>These guides help you prepare for a conversation. They are not a diagnosis or a substitute for veterinary advice.</p></div><div className="article-end"><Link href="/blog">More guides</Link><Link href="/#plan-a-visit">Plan a visit</Link></div></article>
      <aside className="article-aside"><div className="article-aside-inner"><h2>In this guide</h2><nav aria-label="Article sections">{article.sections.map((section, index) => <a href={`#section-${index + 1}`} key={`${section.heading}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.heading}</a>)}</nav><div className="article-aside-related"><h2>Read next</h2>{related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`}><span>{item.category}</span><strong>{item.title}</strong></Link>)}<Link className="article-all-link" href="/blog">Browse all guides</Link></div></div></aside>
    </div>
  </main>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  return <Suspense fallback={<main className="article-page shell"><p>Loading post…</p></main>}><ArticleContent slug={slug} /></Suspense>;
}
