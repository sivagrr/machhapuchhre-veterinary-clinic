"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/config/articles";
import { coverFor } from "@/config/article-covers";

const categories = ["All", "Clinic updates", "Visit planning", "Records", "Observation"] as const;
type Category = (typeof categories)[number];

function StoryCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const cover = coverFor(article);
  return <article className={`blog-story ${featured ? "blog-story-featured" : ""}`}>
    <Link className={`blog-story-cover ${cover.art ? "blog-story-cover-art" : ""}`} href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
      <Image src={cover.src} alt={cover.alt} fill sizes={featured ? "(max-width: 800px) 100vw, 700px" : "(max-width: 800px) 100vw, 350px"} />
    </Link>
    <div className="blog-story-copy">
      <p className="blog-category">{article.category}</p>
      <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
      <p>{article.summary}</p>
      <Link className="blog-story-read" href={`/blog/${article.slug}`}>Read guide</Link>
    </div>
  </article>;
}

export default function BlogIndex({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const filtered = articles.filter((article) => (category === "All" || article.category === category) && `${article.title} ${article.summary} ${article.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const [featured, ...rest] = filtered;

  return <>
    <div className="blog-tools">
      <div className="blog-filters" role="group" aria-label="Filter guides by topic">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label htmlFor="blog-search">Search guides<input id="blog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" /></label>
    </div>
    <div className="blog-editorial" aria-live="polite">
      <div className="blog-main-stories">
        {featured ? <><StoryCard article={featured} featured />{rest.length > 0 && <div className="blog-secondary-stories">{rest.map((article) => <StoryCard article={article} key={article.slug} />)}</div>}</> : <div className="blog-empty"><h2>No guides found</h2><p>Try a different word or choose another topic.</p><button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></div>}
      </div>
      <aside className="blog-sidebar" aria-label="More from the clinic">
        <section className="blog-sidebar-list"><h2>Start reading</h2>{articles.slice(0, 4).map((article, index) => <Link href={`/blog/${article.slug}`} key={article.slug}><span>{String(index + 1).padStart(2, "0")}</span><span><small>{article.category}</small><strong>{article.title}</strong></span></Link>)}</section>
        <section className="blog-sidebar-visit"><p className="blog-category">Before you come</p><h2>Have a visit in mind?</h2><p>Collect your questions and the details you want to discuss. The planner is for preparation; it does not book an appointment.</p><Link href="/#plan-a-visit">Plan a visit</Link></section>
      </aside>
    </div>
  </>;
}
