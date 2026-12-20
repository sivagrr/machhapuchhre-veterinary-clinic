import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ServiceArtIcon, serviceArtForTitle } from "@/components/service-art-icon";

export const metadata: Metadata = {
  title: "Services & Care Topics | Machhapuchhre Veterinary Clinic",
  description: "Explore care topics for pets, livestock, and birds, and prepare questions before visiting the clinic.",
};

const services = [
  { symbol: "🩺", title: "Consultation & treatment", nepali: "जाँच र उपचार", description: "Talk through a new concern, changes in behaviour, or a routine checkup.", animals: ["Dog", "Cat", "Cow", "Buffalo", "Goat", "Bird"], href: "/pet-care", linkText: "Learn more", visit: true },
  { symbol: "💉", title: "Vaccination", nepali: "खोप", description: "Bring past records and ask which preventive care may be appropriate.", animals: ["Dog", "Cat", "Cow", "Buffalo", "Goat", "Bird"], href: "/vaccination-guide", linkText: "View guide", visit: true },
  { symbol: "🧪", title: "Tests & diagnostics", nepali: "परीक्षण र निदान", description: "Describe the symptoms and ask whether a test would be useful.", animals: ["Dog", "Cat", "Cow", "Buffalo", "Goat"], href: "/services#service-note", linkText: "Learn more", visit: true },
  { symbol: "🐄", title: "Farm animals & poultry", nepali: "गाईभैंसी, बाख्रा र कुखुरा", description: "Prepare notes about the animal or flock, its routine, and what has changed.", animals: ["Cow", "Buffalo", "Goat", "Bird"], href: "/livestock-care", linkText: "Learn more", visit: true },
  { symbol: "💊", title: "Pharmacy questions", nepali: "औषधि सम्बन्धी जानकारी", description: "Check directly with the clinic about medicines and current availability.", animals: [], href: "/shop#medicines", linkText: "Browse items", visit: false },
  { symbol: "🥣", title: "Pet food & supplies", nepali: "पाल्तु जनावरका सामान", description: "Ask about food, everyday supplies, and what is currently in stock.", animals: ["Dog", "Cat", "Rabbit", "Fish"], href: "/shop#pet-food", linkText: "Browse items", visit: false },
];

function ServiceIcon({ title }: { title: string }) {
  const suppliedIcon = serviceArtForTitle(title);
  if (suppliedIcon) return <ServiceArtIcon kind={suppliedIcon} />;
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const art = title === "Consultation & treatment" ? <><path d="M5 3v7a7 7 0 0 0 14 0V3M3 3h4m10 0h4M12 17v3a4 4 0 0 0 8 0v-2"/><circle cx="20" cy="16" r="2"/></>
    : title === "Vaccination" ? <><path d="m5 19 12-12m-8-2 10 10M4 20l3-1-2-2zM15 3l6 6m-8-8 10 10M9 10l5 5"/></>
    : title === "Tests & diagnostics" ? <><path d="M3 5h18v13H3zM7 21h10M12 18v3M5 13h3l2-4 3 7 2-4h4"/></>
    : title === "Farm animals & poultry" ? <><path d="M4 16V8l3-3 3 3h7l3-2v10M6 16v3m12-3v3M5 11h14"/><circle cx="8" cy="10" r=".7" fill="currentColor"/></>
    : title === "Pharmacy questions" ? <><path d="m8 4 12 12a4 4 0 0 1-6 6L2 10a4 4 0 0 1 6-6ZM6 14l8-8"/></>
    : <><path d="M3 11h18l-2 9H5zM6 11l2-7h8l2 7M9 15h6"/></>;
  return <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" {...common}>{art}</svg>;
}

export default function ServicesPage() {
  return <main className="services-page">
    <header className="services-hero"><div className="shell"><nav className="care-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav><div className="services-hero-content"><div><p className="section-overline">CARE FOR EVERY ANIMAL · सबै जनावरको हेरचाह</p><h1>Start with what your animal needs.</h1><p className="hero-local" lang="ne">तपाईंको जनावरलाई के चाहिन्छ, त्यहीँबाट सुरु गरौँ।</p><p>Choose a topic, gather the details, and speak with the clinic about the right next step.</p><div className="services-hero-actions"><Link href="/animals">Explore animals</Link><Link href="/#plan-a-visit">Plan a visit</Link></div></div><Image className="services-vet-illustration" src="/art/friendly-veterinarian.png" alt="Friendly illustrated veterinarian holding a green clipboard" width={1024} height={1536} priority /></div></div></header>
    <section className="services-main shell" aria-labelledby="services-list-heading"><div className="services-section-intro"><div><p className="section-overline">HOW WE CAN HELP · हामी कसरी सहयोग गर्छौँ</p><h2 id="services-list-heading">Care, guidance, and supplies</h2></div><p>From a first checkup to questions about a herd, find a useful starting point here.</p></div><div className="services-card-grid">{services.map((service, index) => <article className="services-card" key={service.title}><div className="services-card-top"><span className="services-card-icon"><ServiceIcon title={service.title} /></span><span className="services-card-index">0{index + 1}</span></div><h3>{service.title}</h3><p className="services-card-nepali" lang="ne">{service.nepali}</p><p className="services-card-description">{service.description}</p>{service.animals.length > 0 && <ul aria-label="Animals covered by this topic">{service.animals.map((animal) => <li key={animal}>{animal}</li>)}</ul>}<div className="services-card-links"><Link href={service.href}>{service.linkText}</Link>{service.visit && <Link href="/#plan-a-visit">Plan a visit</Link>}</div></article>)}</div><div className="services-next-step"><div><p className="section-overline">BEFORE YOU COME · आउनुअघि</p><h2>Make the visit easier.</h2><p>Note when the concern began, bring past records if you have them, and tell the clinic which animal needs help.</p></div><Link href="/#plan-a-visit">Prepare for a visit</Link></div><p className="services-disclaimer" id="service-note">Please confirm available services, stock, and appointment arrangements directly with the clinic.</p></section>
  </main>;
}
