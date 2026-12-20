import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicPageHeader } from "@/components/public-page-header";

export const metadata: Metadata = { title: "Animals We Care For | Machhapuchhre Veterinary Clinic", description: "Find care topics for pets, farm animals, birds, rabbits, and fish." };

const animals = [
  { name: "Dog", local: "कुकुर", group: "Pets", image: "/animals/Happy Cartoon Dog on Grass.png", href: "/pet-care" },
  { name: "Cat", local: "बिरालो", group: "Pets", image: "/animals/Friendly Cat with Paw-Print Collar.png", href: "/pet-care" },
  { name: "Rabbit", local: "खरायो", group: "Pets", image: "/animals/Cute White Rabbit in Green Meadow.png", href: "/pet-care" },
  { name: "Fish", local: "माछा", group: "Pets", image: "/animals/Cheerful Koi Fish Underwater Scene.png", href: "/pet-care" },
  { name: "Cow", local: "गाई", group: "Farm animals", image: "/animals/Friendly Holstein Cow on Green Pasture.png", href: "/livestock-care" },
  { name: "Buffalo", local: "भैंसी", group: "Farm animals", image: "/animals/Cheerful Buffalo with Green Collar.png", href: "/livestock-care" },
  { name: "Goat", local: "बाख्रा", group: "Farm animals", image: "/animals/Cute Green-Style Goat Illustration.png", href: "/livestock-care" },
  { name: "Bird", local: "चरा", group: "Birds", image: "/animals/Green Parrot Perched on Leafy Branch.png", href: "/pet-care" },
];

export default function AnimalsPage() {
  return <main className="public-page"><PublicPageHeader eyebrow="PETS · FARM ANIMALS · BIRDS" title="Animals we care for" description="Choose an animal to find a useful starting point before speaking with the clinic." /><div className="shell public-page-content"><div className="public-animal-grid">{animals.map((animal) => <Link className="public-animal-card" href={animal.href} key={animal.name}><span className="public-animal-picture"><Image src={animal.image} alt="" fill sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 220px" /></span><span className="public-animal-group">{animal.group}</span><strong>{animal.name}</strong><small lang="ne">{animal.local}</small><span className="public-card-action">View care topics</span></Link>)}</div><div className="public-page-callout"><div><h2>Not sure where to begin?</h2><p>Describe what has changed and bring any records you have. The visit planner can help you prepare your questions.</p></div><Link href="/#plan-a-visit">Plan a visit</Link></div></div></main>;
}
