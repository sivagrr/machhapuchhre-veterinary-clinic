import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Machhapuchhre Veterinary Clinic",
};

export default function AboutPage() {
  return (
    <main className="about-page shell">
      <p className="eyebrow">ABOUT US</p>
      <h1>A clinic website with room for every kind of companion.</h1>
      <div className="about-columns">
        <p>Machhapuchhre Veterinary Clinic is building a clearer online home for people caring for pets and livestock.</p>
        <div><h2>What comes next</h2><p>Confirmed clinic details, team information, services, and account access will be added as they become ready. This preview is here to establish the design and structure first.</p><Link className="text-link" href="/">Back to home <span aria-hidden="true">↗</span></Link></div>
      </div>
    </main>
  );
}
