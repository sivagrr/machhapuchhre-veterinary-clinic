import Link from "next/link";
import Image from "next/image";

const animals = [
  { name: "Dog", nepali: "कुकुर", group: "PET", href: "/pet-care", image: "/animals/Happy Cartoon Dog on Grass.png" },
  { name: "Cat", nepali: "बिरालो", group: "PET", href: "/pet-care", image: "/animals/Friendly Cat with Paw-Print Collar.png" },
  { name: "Cow", nepali: "गाई", group: "LIVESTOCK", href: "/livestock-care", image: "/animals/Friendly Holstein Cow on Green Pasture.png" },
  { name: "Buffalo", nepali: "भैंसी", group: "LIVESTOCK", href: "/livestock-care", image: "/animals/Cheerful Buffalo with Green Collar.png" },
  { name: "Goat", nepali: "बाख्रा", group: "LIVESTOCK", href: "/livestock-care", image: "/animals/Cute Green-Style Goat Illustration.png" },
  { name: "Bird", nepali: "चरा", group: "PET", href: "/pet-care", image: "/animals/Green Parrot Perched on Leafy Branch.png" },
  { name: "Rabbit", nepali: "खरायो", group: "PET", href: "/pet-care", image: "/animals/Cute White Rabbit in Green Meadow.png" },
  { name: "Fish", nepali: "माछा", group: "PET", href: "/pet-care", image: "/animals/Cheerful Koi Fish Underwater Scene.png" },
];

export default function CareTabs() {
  return (
    <section className="animal-section" id="services" aria-labelledby="animal-heading">
      <div className="animal-section-heading">
        <div>
          <p className="reference-eyebrow">PETS · LIVESTOCK · BIRDS · FISH</p>
          <h2 id="animal-heading">Animals we care for</h2>
          <p>Find a starting point for the animal you look after.</p>
        </div>
        <Link href="/animals">See all animals</Link>
      </div>

      <div className="animal-card-grid">
        {animals.map((animal) => (
          <Link className="animal-card" href={animal.href} key={animal.name}>
            <span className="animal-card-group">{animal.group}</span>
            <Image className="animal-card-image" src={animal.image} alt={`${animal.name} illustration`} width={286} height={220} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 23vw" />
            <strong>{animal.name}</strong>
            <small lang="ne">{animal.nepali}</small>

          </Link>
        ))}
      </div>
      <div className="care-overview">
  <div className="care-overview-heading">
    <div>
      <p className="reference-eyebrow">CARE TOPICS</p>
      <h2>What would you like to discuss?</h2>
      <p>Explore common questions before speaking with the clinic.</p>
    </div>
    <Link href="/services">All care topics</Link>
  </div>

  <div className="care-overview-grid">
    <Link href="/services">General checkups </Link>
    <Link href="/services">Vaccination </Link>
    <Link href="/services">Dental care </Link>
    <Link href="/services">Diagnostics </Link>
  </div>
</div>
    </section>
  );
}
