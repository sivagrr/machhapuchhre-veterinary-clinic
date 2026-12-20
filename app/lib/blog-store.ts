import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { articles, type Article } from "@/config/articles";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: Article["category"];
  summary: string;
  body: string;
  coverImage?: string;
  published: boolean;
  updatedAt: string;
};

const file = path.join(process.cwd(), "data", "blog-posts.json");
const categories: Article["category"][] = ["Clinic updates", "Visit planning", "Records", "Observation"];

export async function readBlogPosts(): Promise<BlogPost[]> {
  try {
    const value: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!Array.isArray(value)) return [];
    return value.filter((post): post is BlogPost => post && typeof post.id === "string" && typeof post.slug === "string" && typeof post.title === "string" && categories.includes(post.category) && typeof post.summary === "string" && typeof post.body === "string" && typeof post.published === "boolean" && typeof post.updatedAt === "string");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeBlogPosts(posts: BlogPost[]) {
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${crypto.randomUUID()}.tmp`;
  await writeFile(temporary, JSON.stringify(posts, null, 2) + "\n", "utf8");
  await rename(temporary, file);
}

export function postToArticle(post: BlogPost): Article {
  return { slug: post.slug, title: post.title, category: post.category, summary: post.summary, coverImage: post.coverImage, sections: [{ heading: "From the clinic", paragraphs: post.body.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean) }] };
}

export async function getPublishedArticles(): Promise<Article[]> {
  const posts = await readBlogPosts();
  return [...posts.filter((post) => post.published).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map(postToArticle), ...articles];
}

export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  return (await getPublishedArticles()).find((article) => article.slug === slug);
}

export async function upsertBlogPost(input: Omit<BlogPost, "updatedAt">): Promise<BlogPost> {
  const posts = await readBlogPosts();
  const post = { ...input, updatedAt: new Date().toISOString() };
  const index = posts.findIndex((item) => item.id === post.id);
  if (index >= 0) posts[index] = post;
  else posts.unshift(post);
  await writeBlogPosts(posts);
  return post;
}

export async function removeBlogPost(id: string): Promise<void> {
  const posts = await readBlogPosts();
  await writeBlogPosts(posts.filter((post) => post.id !== id));
}

export function validCategory(value: string): value is Article["category"] { return categories.includes(value as Article["category"]); }
