import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicPageHeader } from "@/components/public-page-header";

export const metadata: Metadata = { title: "Gallery | Machhapuchhre Veterinary Clinic" };

const images = [
  { src: "/kitten-and-puppy.webp", alt: "Kitten and puppy sitting together", label: "Companion animals" },
  { src: "/animals/Friendly Holstein Cow on Green Pasture.png", alt: "Illustration of a cow", label: "Farm animals" },
  { src: "/animals/Green Parrot Perched on Leafy Branch.png", alt: "Illustration of a bird", label: "Birds" },
  { src: "/animals/Cute White Rabbit in Green Meadow.png", alt: "Illustration of a rabbit", label: "Small pets" },
];

export default function GalleryPage() {
  return <main className="public-page"><PublicPageHeader eyebrow="GALLERY · तस्बिर" title="Around the clinic" description="A glimpse of the animals featured across this site. Photographs of the clinic will be added after the team provides them." /><div className="shell public-page-content"><div className="public-gallery-grid">{images.map((image) => <figure key={image.src}><div><Image src={image.src} alt={image.alt} fill sizes="(max-width: 650px) 100vw, 45vw" /></div><figcaption>{image.label}</figcaption></figure>)}</div><p className="public-gallery-note">These are website images and illustrations, not photographs of the clinic or its patients.</p><div className="public-page-callout"><div><h2>Looking for the clinic?</h2><p>See the Jarebar location and opening hours on the About Us page.</p></div><Link href="/about#clinic-location">Location and hours</Link></div></div></main>;
}
