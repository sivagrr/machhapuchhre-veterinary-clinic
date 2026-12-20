"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isClinicAdmin } from "@/auth";
import { readBlogPosts, removeBlogPost, upsertBlogPost, validCategory } from "@/lib/blog-store";
import { removeBlogImage, saveBlogImage } from "@/lib/blog-images";

export async function saveBlogPost(formData: FormData) {
  if (!(await isClinicAdmin())) redirect("/login");
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const summary = String(formData.get("summary") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const published = formData.get("status") === "published";
  if (title.length < 5 || title.length > 120 || summary.length < 20 || summary.length > 280 || body.length < 40 || body.length > 20000 || !validCategory(category)) redirect("/admin?error=fields");

  const posts = await readBlogPosts();
  const existing = posts.find((post) => post.id === id);
  if (id && !existing) redirect("/admin?error=missing");
  const image = formData.get("coverImage");
  if (image instanceof File && image.size > 4 * 1024 * 1024) redirect("/admin?error=image-size");
  const newId = existing?.id ?? crypto.randomUUID();
  const baseSlug = title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 64) || "clinic-post";
  const slug = existing?.slug ?? `${baseSlug}-${newId.slice(0, 8)}`;
  let coverImage = formData.get("removeCover") === "on" ? undefined : existing?.coverImage;
  if (image instanceof File && image.size > 0) {
    try { coverImage = await saveBlogImage(image); }
    catch { redirect("/admin?error=image-type"); }
  }
  await upsertBlogPost({ id: newId, slug, title, category, summary, body, coverImage, published });
  if (existing?.coverImage && existing.coverImage !== coverImage) await removeBlogImage(existing.coverImage);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  redirect("/admin?status=saved");
}

export async function deleteBlogPost(formData: FormData) {
  if (!(await isClinicAdmin())) redirect("/login");
  const id = String(formData.get("id") ?? "");
  const post = (await readBlogPosts()).find((item) => item.id === id);
  if (!post) redirect("/admin?error=missing");
  await removeBlogPost(id);
  await removeBlogImage(post.coverImage);
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  redirect("/admin?status=deleted");
}
