import type { Metadata } from "next";
import Link from "next/link";
import { PublicPageHeader } from "@/components/public-page-header";
import { clinic } from "@/config/clinic";

export const metadata: Metadata = { title: "Our Team | Machhapuchhre Veterinary Clinic" };

export default function TeamPage() {
  return <main className="public-page"><PublicPageHeader eyebrow="THE PEOPLE BEHIND THE CARE" title="Meet our team" description="Get to know the clinic and the people who care for animals in Pokhara." /><div className="shell public-page-content"><div className="public-team-layout"><div className="public-team-graphic" aria-hidden="true"><span>✚</span><p>Machhapuchhre<br />Veterinary Clinic</p></div><div><p className="section-overline">TEAM PROFILES</p><h2>Clinic introductions are on their way.</h2><p>Names, roles, and portraits will appear here when the clinic shares approved details.</p><p>For now, you can find the clinic in Jarebar and prepare the questions you want to discuss at your visit.</p><div className="public-page-actions"><Link href="/about#clinic-location">Find the clinic</Link><Link href="/#plan-a-visit">Plan a visit</Link></div></div></div><div className="public-page-callout"><div><h2>Visiting the clinic?</h2><p>{clinic.location}. Check the map and opening hours before you travel.</p></div><a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a></div></div></main>;
}
