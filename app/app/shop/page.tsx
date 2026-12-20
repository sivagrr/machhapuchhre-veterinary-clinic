import type { Metadata } from "next";
import Image from "next/image";
import { PublicPageHeader } from "@/components/public-page-header";
import { ShopArt } from "@/components/shop-art-icon";
import { clinic } from "@/config/clinic";

export const metadata: Metadata = { title: "Pharmacy & Pet Shop | Machhapuchhre Veterinary Clinic", description: "Explore veterinary pharmacy and pet shop items, then ask the clinic about availability in Jarebar, Pokhara." };

const categories = [
  { id: "medicines", name: "Medicines", local: "औषधि", icon: "medicine", note: "Ask the vet which product and dose suits your animal.", items: [
    { name: "Dewormer bolus for cattle & buffalo", art: "dewormer-bolus" },
    { name: "Dewormer for goats & sheep", art: "dewormer-drench" },
    { name: "Dewormer tablets for dogs & cats", art: "dewormer-tablets" },
    { name: "Tick & flea spot-on for dogs", art: "spot-on" },
    { name: "Tick & flea shampoo for dogs", art: "flea-shampoo" },
    { name: "Povidone-iodine antiseptic solution", art: "iodine-antiseptic" },
    { name: "Wound spray with fly repellent", art: "wound-spray" },
    { name: "Multivitamin drops for pets", art: "multivitamin-drops" },
  ] },
  { id: "pet-food", name: "Pet food", local: "पाल्तु जानावरको खाना", icon: "food", note: "Ask about brands, pack sizes, and food for your pet’s age.", items: [
    { name: "Puppy dry food", art: "puppy-food" },
    { name: "Adult dog dry food", art: "adult-dog-food" },
    { name: "Cat & kitten dry food", art: "cat-food" },
    { name: "Dog treats & chews", art: "dog-treats" },
  ] },
  { id: "accessories", name: "Accessories", local: "सामानहरू", icon: "accessory", note: "Everyday supplies for feeding, walking, and grooming.", items: [
    { name: "Dog collar & leash", art: "collar-leash" },
    { name: "Steel food & water bowls", art: "steel-bowls" },
    { name: "Cat litter", art: "cat-litter" },
    { name: "Grooming brush & nail clipper", art: "grooming-kit" },
    { name: "Dog muzzle", art: "dog-muzzle" },
  ] },
  { id: "farm-supplies", name: "Livestock & poultry", local: "पशुपन्छीका सामान", icon: "farm", note: "Ask the clinic about supplies for your herd or flock.", items: [
    { name: "Mineral mixture for cattle & buffalo", art: "mineral-mixture" },
    { name: "Calcium supplement for milking animals", art: "calcium-supplement" },
    { name: "Liver tonic for livestock & poultry", art: "liver-tonic" },
    { name: "Electrolyte powder", art: "electrolyte-powder" },
    { name: "Water-soluble poultry vitamins", art: "poultry-vitamins" },
    { name: "Teat dip for dairy animals", art: "teat-dip" },
    { name: "Poultry drinker & feeder", art: "poultry-equipment" },
  ] },
] as const;

export default function ShopPage() {
  return <main className="public-page shop-catalog"><PublicPageHeader eyebrow="PHARMACY & PET SHOP · औषधि पसल" title="Ask us at the counter" description="Browse common pharmacy and pet shop items. Message the clinic about a specific item before making the trip." /><div className="shell public-page-content">
    <div className="shop-feature"><div><span className="section-overline">LOCAL CARE, PRACTICAL SUPPLIES</span><h2>For the animal in your care.</h2><p>Tell us what animal you have and what you need. The clinic can confirm current availability and advise on medicines.</p><a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">Find the clinic</a></div><Image src="/art/pharmacy-shelf.svg" alt="Veterinary pharmacy and pet supplies" width={420} height={320} /></div>
    <nav className="shop-category-nav" aria-label="Shop categories">{categories.map((category) => <a key={category.id} href={`#${category.id}`}>{category.name}<span>{category.items.length}</span></a>)}</nav>
    {categories.map((category, categoryIndex) => <section className="shop-category" id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}><div className="shop-category-heading"><div><span className="section-overline">0{categoryIndex + 1} / THE SHOP</span><h2 id={`${category.id}-title`}>{category.name} <span className="heading-nepali" lang="ne">{category.local}</span></h2><p>{category.note}</p></div></div><div className="shop-products">{category.items.map((item, index) => <article className="shop-product" key={item.art}><div className={`shop-product-art shop-product-art-${category.icon}`}><ShopArt kind={item.art}/><span>{String(index + 1).padStart(2, "0")}</span></div><div className="shop-product-body"><h3>{item.name}</h3><p>Ask the clinic about availability and suitability.</p><a href={`https://wa.me/977${(clinic.phone ?? "9846434115").replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I would like to ask about ${item.name}. Is it available at Machhapuchhre Veterinary Clinic?`)}`} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></article>)}</div></section>)}
    <p className="public-shop-note">This is a list of items to ask about, not a live inventory. Follow the vet’s advice before giving any medicine.</p>
  </div></main>;
}
