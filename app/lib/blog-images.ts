import "server-only";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const directory = path.join(process.cwd(), "data", "blog-images");
const imageName = /^[a-f0-9-]{36}\.(png|jpg|webp)$/;

function imageType(bytes: Uint8Array): { extension: string; mime: string } | undefined {
  if (bytes.length >= 8 && bytes.slice(0, 8).every((byte, index) => byte === [137, 80, 78, 71, 13, 10, 26, 10][index])) return { extension: "png", mime: "image/png" };
  if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return { extension: "jpg", mime: "image/jpeg" };
  if (bytes.length >= 12 && new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" && new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP") return { extension: "webp", mime: "image/webp" };
}

export async function saveBlogImage(file: File): Promise<string> {
  if (file.size > 4 * 1024 * 1024 || file.size === 0) throw new Error("Image must be under 4 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type || file.type !== type.mime) throw new Error("Choose a PNG, JPG, or WebP image.");
  const name = `${crypto.randomUUID()}.${type.extension}`;
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, name), bytes);
  return `/api/blog-images/${name}`;
}

export async function readBlogImage(name: string): Promise<{ bytes: Buffer; mime: string } | undefined> {
  if (!imageName.test(name)) return undefined;
  try {
    const bytes = await readFile(path.join(directory, name));
    const type = imageType(bytes);
    return type ? { bytes, mime: type.mime } : undefined;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

export async function removeBlogImage(url?: string): Promise<void> {
  const name = url?.split("/").pop();
  if (!name || !imageName.test(name) || url !== `/api/blog-images/${name}`) return;
  try { await unlink(path.join(directory, name)); }
  catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
}
