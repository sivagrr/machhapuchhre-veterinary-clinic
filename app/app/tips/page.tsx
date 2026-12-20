import type { Metadata } from "next";
import Link from "next/link";
import { PublicPageHeader } from "@/components/public-page-header";
import { articles } from "@/config/articles";

export const metadata: Metadata = { title: "Care Tips | Machhapuchhre Veterinary Clinic", description: "Short guides to help you prepare for a veterinary conversation." };

export default function TipsPage() {
  return <main className="public-page"><PublicPageHeader eyebrow="CARE TIPS · सुझाव" title="Useful notes before a visit" description="Practical ways to organize what you have noticed and bring the right information to a conversation with the clinic." /><div className="shell public-page-content"><div className="public-tips-grid">{articles.map((article, index) => <article key={article.slug}><span>0{index + 1} / {article.category}</span><h2>{article.title}</h2><p>{article.summary}</p><Link href={`/blog/${article.slug}`}>Read guide</Link></article>)}</div><div className="public-page-callout"><div><h2>More from the clinic</h2><p>See all published guides and clinic updates on the blog.</p></div><Link href="/blog">Visit the blog</Link></div></div></main>;
}
