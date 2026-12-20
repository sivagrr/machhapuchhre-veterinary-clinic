import Image from "next/image";
import Link from "next/link";
import { careTopics, type CareCategory } from "@/config/care-topics";
import { ServiceArtIcon, serviceArtForTitle } from "@/components/service-art-icon";

type Props = { category: CareCategory };

const content = {
  pets: {
    title: "Pet care",
    localTitle: "पाल्तु जनावरको हेरचाह",
    kicker: "DOGS · CATS · SMALL PETS",
    intro: "Every pet has its own routine. Find a starting point for the questions you want to ask about yours.",
    art: "/art/chibi-farm-animal-friends.png",
    artAlt: "Illustrated farm and companion animals including a dog, cat, rabbit, bird, goat, cow, buffalo and fish",
    note: "Notice what has changed, when it started, and whether your pet is eating, drinking, and moving as usual.",
    nearby: { label: "Looking after farm animals?", href: "/livestock-care", action: "See livestock care" },
  },
  livestock: {
    title: "Livestock care",
    localTitle: "पशुपन्छीको हेरचाह",
    kicker: "COWS · BUFFALOES · GOATS · BIRDS",
    intro: "When something changes in a herd or flock, a few clear observations can help start the conversation.",
    art: "/art/livestock-care-scene.svg",
    artAlt: "Line illustration of a cow and goat in a mountain landscape",
    note: "Keep track of the animal affected, the number of animals involved, and any changes in appetite or behaviour.",
    nearby: { label: "Looking after a pet?", href: "/pet-care", action: "See pet care" },
  },
};

function TopicIcon({ title }: { title: string }) {
  const suppliedIcon = serviceArtForTitle(title);
  if (suppliedIcon) return <ServiceArtIcon kind={suppliedIcon} />;
  const props = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const art = /vaccin|preventive/i.test(title) ? <><path d="m5 19 12-12m-8-2 10 10M4 20l3-1-2-2zM15 3l6 6m-8-8 10 10"/></>
    : /dental/i.test(title) ? <><path d="M7 3C4 3 3 6 4 10l3 10c.4 1.3 2.2 1.3 2.6 0l1.3-5c.3-1.2 1.9-1.2 2.2 0l1.3 5c.4 1.3 2.2 1.3 2.6 0l3-10c1-4 0-7-3-7-2 0-3 1-5 1S9 3 7 3z"/></>
    : /groom/i.test(title) ? <><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><path d="m8 8 13 12M8 16 21 4M13 12l8-8"/></>
    : /diagnostic/i.test(title) ? <><path d="M3 5h18v13H3zM7 21h10M12 18v3M5 13h3l2-4 3 7 2-4h4"/></>
    : /parasite/i.test(title) ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M2 12h6m8 0h6M5 5l4 4m6 6 4 4M19 5l-4 4m-6 6-4 4"/></>
    : /urgent/i.test(title) ? <><path d="M12 2 2 20h20L12 2zM12 8v6m0 3v.5"/></>
    : /cow|buffalo|goat/i.test(title) ? <><path d="M4 16V8l3-3 3 3h7l3-2v10M6 16v3m12-3v3M5 11h14"/><circle cx="8" cy="10" r=".7" fill="currentColor"/></>
    : /farm visit/i.test(title) ? <><path d="M3 10 12 3l9 7v11H3zM8 21v-8h8v8"/></>
    : /treatment/i.test(title) ? <><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></>
    : <><path d="M5 3v7a7 7 0 0 0 14 0V3M3 3h4m10 0h4M12 17v3a4 4 0 0 0 8 0v-2"/><circle cx="20" cy="16" r="2"/></>;
  return <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" {...props}>{art}</svg>;
}

export default function CarePage({ category }: Props) {
  const page = content[category];
  const topics = careTopics.filter((topic) => topic.category === category);
  return <main className="care-page-new">
    <section className="care-feature"><div className="shell"><nav className="care-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav><div className="care-feature-layout"><div className="care-feature-copy"><p className="section-overline">{page.kicker}</p><h1>{page.title}</h1><p className="care-feature-nepali" lang="ne">{page.localTitle}</p><p>{page.intro}</p><div className="care-feature-actions"><a href="#care-topics">Explore topics</a><Link href="/#plan-a-visit">Plan a visit</Link></div></div><div className="care-feature-art"><Image src={page.art} alt={page.artAlt} width={580} height={420} priority /></div></div></div></section>
    <div className="shell care-page-new-content"><nav className="care-page-switch" aria-label="Care category"><Link href="/pet-care" aria-current={category === "pets" ? "page" : undefined}>Pet care</Link><Link href="/livestock-care" aria-current={category === "livestock" ? "page" : undefined}>Livestock care</Link></nav><section id="care-topics" className="care-topic-section" aria-labelledby="care-list-heading"><div className="care-topic-heading"><div><p className="section-overline">START A CONVERSATION</p><h2 id="care-list-heading">Things to discuss</h2><p>Pick the question closest to yours. The clinic can help decide what comes next.</p></div><span>{String(topics.length).padStart(2, "0")} topics</span></div><div className="care-topic-cards">{topics.map((topic, index) => <article key={topic.title}><span className="care-topic-card-icon"><TopicIcon title={topic.title} /></span><span className="care-topic-card-number">{String(index + 1).padStart(2, "0")}</span><h3>{topic.title}</h3><p>{topic.description}</p></article>)}</div><p className="care-topic-disclaimer">These topics are conversation starters. Please confirm available services directly with the clinic.</p></section><section className="care-prep-new" aria-labelledby="care-prep-heading"><div><p className="section-overline">BEFORE YOU VISIT</p><h2 id="care-prep-heading">Bring the details that matter.</h2><p>{page.note}</p><Link href="/#plan-a-visit">Prepare a visit plan</Link><small>The planner keeps your notes on this screen and does not send a booking.</small></div><ol><li>Write down when the change began.</li><li>Bring any previous records.</li><li>Keep medication names handy.</li></ol></section><div className="care-nearby"><span>{page.nearby.label}</span><Link href={page.nearby.href}>{page.nearby.action}</Link></div></div>
  </main>;
}
