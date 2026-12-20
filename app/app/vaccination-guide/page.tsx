import type { Metadata } from "next";
import Link from "next/link";
import { PublicPageHeader } from "@/components/public-page-header";

export const metadata: Metadata = { title: "Vaccination Guide | Machhapuchhre Veterinary Clinic", description: "Questions to prepare when discussing vaccination for pets, farm animals, and birds." };

const groups = [
  { name: "Dogs", local: "कुकुर", questions: ["How old is your dog?", "Do you have a vaccination card?", "When was the last vaccine or booster?"] },
  { name: "Cats", local: "बिरालो", questions: ["Is this a kitten or an adult cat?", "Are previous vaccinations recorded?", "Does your cat live indoors, outdoors, or both?"] },
  { name: "Cows & buffaloes", local: "गाई र भैंसी", questions: ["How many animals are in the herd?", "What vaccines have they already received?", "Are there pregnancy or health concerns to mention?"] },
  { name: "Goats", local: "बाख्रा", questions: ["How many goats need advice?", "What is their age and vaccination history?", "Have you noticed a recent illness in the herd?"] },
  { name: "Birds & poultry", local: "चरा र कुखुरा", questions: ["What type of birds do you keep?", "How old is the flock?", "Do you have a record of previous vaccines?"] },
];

export default function VaccinationGuidePage() {
  return <main className="public-page"><PublicPageHeader eyebrow="PREVENTIVE CARE" title="Vaccination guide" description="A simple checklist to take to the vet. The right vaccine and timing depend on the individual animal and its history." /><div className="shell public-page-content"><div className="public-guide-intro"><h2>Bring the vaccination card</h2><p>Past records help the veterinarian see what has already been given and advise you on what comes next. If you do not have a card, write down what you remember.</p></div><div className="public-vaccine-grid">{groups.map((group, index) => <section key={group.name}><span>0{index + 1}</span><h2>{group.name}</h2><p lang="ne">{group.local}</p><h3>Helpful details to bring</h3><ul>{group.questions.map((question) => <li key={question}>{question}</li>)}</ul></section>)}</div><div className="public-page-callout"><div><h2>Ask for an individual plan</h2><p>This page does not provide a vaccine schedule. Speak with a veterinarian about the right products and dates for your animal.</p></div><Link href="/#plan-a-visit">Prepare a visit</Link></div></div></main>;
}
