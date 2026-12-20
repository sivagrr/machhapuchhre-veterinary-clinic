import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { isClinicAdmin, signOut } from "@/auth";
import { readBlogPosts, type BlogPost } from "@/lib/blog-store";
import { deleteBlogPost, saveBlogPost } from "./actions";

export const instant = false;

function PostForm({ post }: { post?: BlogPost }) {
  return <form className="admin-post-form" action={saveBlogPost}>
    <input type="hidden" name="id" value={post?.id ?? ""} />
    <div className="admin-post-fields"><label>Title<input name="title" defaultValue={post?.title ?? ""} minLength={5} maxLength={120} required /></label><label>Category<select name="category" defaultValue={post?.category ?? "Clinic updates"}><option>Clinic updates</option><option>Visit planning</option><option>Records</option><option>Observation</option></select></label></div>
    <label>Short summary<textarea name="summary" rows={2} defaultValue={post?.summary ?? ""} minLength={20} maxLength={280} required /></label>
    <label>Post body <span>Leave a blank line between paragraphs.</span><textarea name="body" rows={9} defaultValue={post?.body ?? ""} minLength={40} maxLength={20000} required /></label>
    <label>Cover image <span>PNG, JPG, or WebP; up to 4 MB.</span><input name="coverImage" type="file" accept="image/png,image/jpeg,image/webp" /></label>
    {post?.coverImage && <div className="admin-current-cover"><Image src={post.coverImage} alt={`Current cover for ${post.title}`} width={150} height={95} /><label><input type="checkbox" name="removeCover" /> Remove current image</label></div>}
    <div className="admin-post-actions"><button type="submit" name="status" value="draft">Save draft</button><button type="submit" name="status" value="published">{post?.published ? "Update published post" : "Publish post"}</button></div>
  </form>;
}

async function AdminContent({ searchParams }: { searchParams: Promise<{ status?: string; error?: string }> }) {
  if (!(await isClinicAdmin())) redirect("/login");
  const posts = await readBlogPosts();
  const { status, error } = await searchParams;
  const publishedCount = posts.filter((post) => post.published).length;
  return <main className="admin-page shell"><header className="admin-page-heading"><div><p className="section-overline">CLINIC ADMIN</p><h1>Blog dashboard</h1><p>Write a post, add a cover, and choose when it appears on the public blog.</p></div><form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}><button type="submit">Sign out</button></form></header><div className="admin-page-links"><Link href="/blog">View public blog</Link><span>Only published posts are visible to visitors.</span></div>{status && <p className="admin-feedback" role="status">{status === "deleted" ? "Post deleted." : "Post saved."}</p>}{error && <p className="admin-feedback admin-feedback-error" role="alert">{error === "image-size" ? "The image must be under 4 MB." : error === "image-type" ? "Choose a valid PNG, JPG, or WebP image." : error === "missing" ? "That post could not be found." : "Check the title, summary, and body lengths."}</p>}<div className="admin-overview"><div><strong>{posts.length}</strong><span>Total posts</span></div><div><strong>{publishedCount}</strong><span>Published</span></div><div><strong>{posts.length - publishedCount}</strong><span>Drafts</span></div></div><section className="admin-editor" aria-labelledby="new-post-heading"><h2 id="new-post-heading">New post</h2><PostForm /></section><section className="admin-post-list" aria-labelledby="saved-posts-heading"><h2 id="saved-posts-heading">Manage posts</h2>{posts.length ? posts.map((post) => <details key={post.id}><summary><span>{post.title}<small>Updated {new Date(post.updatedAt).toLocaleDateString("en-NP")}</small></span><small className={post.published ? "admin-published" : ""}>{post.published ? "Published" : "Draft"}</small></summary><div className="admin-post-detail"><PostForm post={post} />{post.published && <Link href={`/blog/${post.slug}`}>Read published post</Link>}<form className="admin-delete-form" action={deleteBlogPost}><input type="hidden" name="id" value={post.id} /><label><input type="checkbox" required /> I understand this will permanently delete this post.</label><button type="submit">Delete post</button></form></div></details>) : <p>No posts yet. Start with a draft above.</p>}</section></main>;
}

export default function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string; error?: string }> }) {
  return <Suspense fallback={<main className="admin-page shell"><p>Opening the editor…</p></main>}><AdminContent searchParams={searchParams} /></Suspense>;
}
