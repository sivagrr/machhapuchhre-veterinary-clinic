import type { Article } from "./articles";

export const articleCovers: Record<Article["category"], { src: string; alt: string; art?: boolean }> = {
  "Visit planning": { src: "/kitten-and-puppy.webp", alt: "A kitten and puppy sitting together" },
  Records: { src: "/animals/Friendly Cat with Paw-Print Collar.png", alt: "Illustration of a cat", art: true },
  Observation: { src: "/animals/Friendly Holstein Cow on Green Pasture.png", alt: "Illustration of a cow", art: true },
  "Clinic updates": { src: "/Chibi Farm Animal Friends.png", alt: "Illustration of farm animals", art: true },
};

export function coverFor(article: Article) {
  return article.coverImage ? { src: article.coverImage, alt: `Cover for ${article.title}`, art: false } : articleCovers[article.category];
}
