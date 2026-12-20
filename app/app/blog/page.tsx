import type { Metadata } from "next";
import BlogIndex from "@/components/blog-index";
import { Suspense } from "react";
import { connection } from "next/server";
import { getPublishedArticles } from "@/lib/blog-store";

export const metadata: Metadata = { title: "Blog & Guides | Machhapuchhre Veterinary Clinic", description: "Practical website guides for preparing a veterinary visit and keeping animal records organized." };

export const instant = false;

async function PublishedPosts() {
  await connection();
  return <BlogIndex articles={await getPublishedArticles()} />;
}

export default function BlogPage() {
  return <main className="blog-page shell"><header className="blog-hero"><p className="section-overline">MACHHAPUCHHRE / RESOURCES</p><h1>From the clinic</h1><p>Practical reading for the people who care for animals in Pokhara. Clinical health articles will appear here after the clinic reviews them.</p></header><Suspense fallback={<p>Loading posts…</p>}><PublishedPosts /></Suspense></main>;
}
