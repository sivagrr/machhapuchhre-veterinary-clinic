import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import CareTabs from "@/components/care-tabs";
import VisitPlanner from "@/components/visit-planner";
import { getPublishedArticles } from "@/lib/blog-store";

const serviceGroups = [
  {
    label: "Pets",
    localName: "घरपालुवा जनावर",
    className: "home-service-pets",
    topics: [
      ["Checkups & treatment", "Discuss changes in appetite, behaviour, or energy."],
      ["Vaccination", "Bring past records and ask what prevention is due."],
      ["Dental & skin care", "Talk through teeth, coat, and skin concerns."],
    ],
    href: "/pet-care",
    action: "Explore pet care",
  },
  {
    label: "Livestock & birds",
    localName: "गाईभैंसी, बाख्रा र चराचुरुङ्गी",
    className: "home-service-livestock",
    topics: [
      ["General health", "Describe symptoms and changes in feeding or movement."],
      ["Prevention", "Review vaccination history and routine care questions."],
      ["Tests & records", "Gather previous results before speaking with a vet."],
    ],
    href: "/livestock-care",
    action: "Explore livestock care",
  },
  {
    label: "Before you visit",
    localName: "भेटको तयारी",
    className: "home-service-visit",
    topics: [
      ["Choose the concern", "Pick the closest topic and add your own notes."],
      ["Set a preference", "Select a date and time of day that suits you."],
      ["Review your plan", "Keep the details together for your conversation."],
    ],
    href: "/#plan-a-visit",
    action: "Plan a visit",
  },
];

const vaccineTopics = [
  { title: "Puppies & kittens", localName: "कुकुर र बिरालोका बच्चा", text: "Bring their age and any vaccine records so the vet can advise on the next steps." },
  { title: "Rabies questions", localName: "रेबिज खोप", text: "Ask when a rabies vaccination or booster is appropriate for your animal." },
  { title: "Farm animals & birds", localName: "गाईभैंसी, बाख्रा र चराचुरुङ्गी", text: "Share the herd or flock history and ask about suitable prevention." },
];

const shopTopics = [
  { title: "Medicines", text: "Ask about current availability.", symbol: "+" },
  { title: "Pet food", text: "Check what is in stock.", symbol: "◒" },
  { title: "Accessories", text: "Ask about everyday supplies.", symbol: "▢" },
  { title: "Livestock & poultry", text: "Confirm farm supplies before visiting.", symbol: "✿" },
];

async function HomeBlogPreview() {
  await connection();
  const articles = (await getPublishedArticles()).slice(0, 3);
  return <section className="reference-updates" aria-labelledby="updates-heading"><div className="reference-updates-heading"><h2 id="updates-heading">Blog & guides</h2><Link href="/blog">View all guides</Link></div><div className="reference-update-grid">{articles.map((article) => <article key={article.slug}><span>{article.category.toUpperCase()}</span><h3><Link href={`/blog/${article.slug}`}>{article.title}</Link></h3><p>{article.summary}</p></article>)}</div></section>;
}

export default function Home() {
  return <main className="reference-home">
    <div className="reference-layout">
      <div className="reference-left">
        <section className="reference-hero" aria-labelledby="home-heading">
          <div className="reference-hero-copy">
            <p className="reference-kicker">JAREBAR, POKHARA</p>
            <h1 id="home-heading">Caring for every animal under the Fishtail.</h1>
            <p className="hero-nepali" lang="ne">घरपालुवा देखि गाईभैंसी, बाख्रा र चरासम्म</p>
            <p>Care information for dogs and cats, farm animals, and birds. Find a useful starting point before speaking with the clinic.</p>
            <div className="hero-animal-choices"><Link href="/pet-care"><strong>My pet</strong><span lang="ne">घरपालुवा जनावर</span></Link><Link href="/livestock-care"><strong>My livestock or birds</strong><span lang="ne">गाईभैंसी, बाख्रा र चरा</span></Link></div>
            <div className="reference-actions"><a className="reference-primary" href="#plan-a-visit">Plan a visit</a><Link className="reference-secondary" href="/services">Explore care topics</Link></div>
          </div>
          <div className="reference-hero-image"><Image className="hero-animal-photo" src="/Chibi Farm Animal Friends.png" alt="Illustrated buffalo, goat, fish, rabbit, cat, cow, bird, and dog together" width={1983} height={793} sizes="(max-width: 900px) 100vw, 65vw" priority /></div>
          <div className="hero-highlights"><span><strong>Pets & birds</strong>Companion animal topics</span><span><strong>Livestock</strong>Farm animal topics</span><span><strong>Jarebar</strong>Pokhara, Nepal</span></div>
        </section>
      </div>

      <div className="reference-right">
        <CareTabs />
        <section className="reference-about" aria-labelledby="home-about-heading"><div className="reference-about-photo"><Image src="/kitten-and-puppy.webp" alt="Kitten and puppy" width={622} height={350} /></div><div className="reference-about-copy"><p className="reference-eyebrow">ABOUT US</p><h2 id="home-about-heading">Caring for animals, supporting their people.</h2><p>Machhapuchhre Veterinary Clinic is creating a simple online place for people who care for pets and livestock. Clinic details and confirmed services will be added here as they become available.</p><ul><li>Pet and livestock care topics</li><li>A place to prepare for a visit</li><li>Clear information as the clinic confirms it</li></ul><Link href="/about">Learn more</Link></div></section>
        <section className="home-services" aria-labelledby="home-services-heading">
          <div className="home-services-intro"><p className="reference-eyebrow">CARE & VISIT PLANNING · हेरचाह र भेटको तयारी</p><h2 id="home-services-heading">What we do <span className="heading-nepali" lang="ne">हाम्रा सेवाहरू</span></h2><p>Find the right starting point for your animal, then prepare the details for a conversation with the clinic.</p></div>
          <div className="home-services-grid">{serviceGroups.map((group) => <article className={`home-service-card ${group.className}`} key={group.label}><header><h3>{group.label}</h3><p lang="ne">{group.localName}</p></header><ul>{group.topics.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ul><Link href={group.href}>{group.action}</Link></article>)}</div>
          <p className="home-services-note">These are conversation guides. Please confirm available services directly with the clinic.</p>
        </section>
        <section className="home-vaccines" aria-labelledby="home-vaccines-heading">
          <div className="home-section-heading"><div><p className="reference-eyebrow">PREVENTIVE CARE · रोकथाम</p><h2 id="home-vaccines-heading">Vaccines on time, with a plan <span className="heading-nepali" lang="ne">समयमै खोप</span></h2><p>Different animals need different schedules. Bring your records and ask the vet what is right for yours.</p></div><Link href="/vaccination-guide">Vaccination guide</Link></div>
          <div className="home-vaccine-grid">{vaccineTopics.map((topic) => <article key={topic.title}><span className="home-vaccine-mark" aria-hidden="true">✚</span><h3>{topic.title}</h3><p className="home-vaccine-local" lang="ne">{topic.localName}</p><p>{topic.text}</p></article>)}</div>
          <a className="home-vaccine-action" href="#plan-a-visit">Prepare a visit plan</a>
        </section>
        <section className="home-pharmacy" aria-labelledby="home-pharmacy-heading"><div className="home-pharmacy-intro"><p className="reference-eyebrow">PHARMACY & PET SHOP · औषधि पसल</p><h2 id="home-pharmacy-heading">Pharmacy & pet shop <span className="heading-nepali" lang="ne">औषधि र पाल्तु जनावरका सामान</span></h2><p>Looking for medicines, food or everyday supplies? Ask the clinic what is available before you visit.</p><div className="home-pharmacy-actions"><Link href="/shop">Explore the shop</Link><Link href="/about#clinic-location">Find the clinic</Link></div><Image className="home-pharmacy-art" src="/art/pharmacy-shelf.svg" alt="Illustration of medicines, pet food and supplies on a shelf" width={560} height={420} /></div><div className="home-shop-grid">{shopTopics.map((topic) => <article key={topic.title}><span className="home-shop-symbol" aria-hidden="true">{topic.symbol}</span><h3>{topic.title}</h3><p>{topic.text}</p></article>)}</div></section>
        <section className="reference-bottom-note" aria-label="Clinic details status"><strong>Clinic information</strong><span>Team, facilities, opening hours, and contact details are being confirmed.</span></section>
        <section className="reference-booking" id="plan-a-visit" aria-labelledby="booking-heading"><div className="booking-intro"><p className="reference-eyebrow">PLAN A VISIT · भेटको तयारी</p><h2 id="booking-heading">Plan in four steps</h2><p>It takes about a minute to put your details together before you speak with the clinic.</p><ol><li>Choose the animal</li><li>Describe what you need</li><li>Pick a preferred day</li><li>Review your plan</li></ol><div className="booking-intro-art"><Image src="/animals/Happy Cartoon Dog on Grass.png" alt="Friendly illustrated dog" width={230} height={230} /></div></div><VisitPlanner /></section>
        <section className="home-next-steps" aria-labelledby="next-steps-heading"><div className="reference-section-title"><div><h2 id="next-steps-heading">Where to start</h2><p>Choose the information you need today.</p></div></div><div className="home-next-steps-grid"><Link href="/services"><span>01 / CARE</span><strong>Explore care topics</strong><small>Browse common questions for pets and livestock.</small></Link><a href="#plan-a-visit"><span>02 / PREPARE</span><strong>Plan a visit</strong><small>Make a short list of what to discuss.</small></a><Link href="/about#clinic-location"><span>03 / LOCATION</span><strong>Find the clinic area</strong><small>See the Jarebar map and location details.</small></Link></div></section>
        <Suspense fallback={<section className="reference-updates"><h2>Blog & guides</h2><p>Loading the latest posts…</p></section>}><HomeBlogPreview /></Suspense>
        <section className="home-faq" aria-labelledby="faq-heading"><h2 id="faq-heading">Questions people ask</h2><div className="reference-faq"><details><summary>Which animals can I ask about?</summary><p>Our care topics cover pets, livestock, and birds. Please confirm the clinic’s available services before visiting.</p></details><details><summary>Can I book an appointment online?</summary><p>The visit planner helps organize your notes. It does not send or book an appointment.</p></details><details><summary>What should I do in an emergency?</summary><p>Contact a local veterinarian directly. This website is not monitored for emergencies.</p></details><details><summary>Can I buy medicines or pet food at the clinic?</summary><p>Product availability has not been confirmed. Please check with the clinic before travelling for a specific item.</p></details><details><summary>Where is the clinic?</summary><p>Machhapuchhre Veterinary Clinic is in Jarebar, Pokhara. See the map and directions on the About Us page.</p></details></div></section>
      </div>
    </div>
  </main>;
}
