import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">MACHHAPUCHHRE VETERINARY CLINIC</p>
            <h1>For the animals in our homes <em>and</em> on our farms.</h1>
            <p>A new place to learn about the clinic, find practical information, and prepare for a visit.</p>
            <Link className="primary-link" href="/about">Get to know us <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="hero-photo">
            <Image src="/kitten-and-puppy.webp" alt="A ginger kitten sitting beside a corgi puppy" width={622} height={350} priority />
            <figcaption>Photo supplied for this website · not a photograph of the clinic</figcaption>
          </figure>
        </div>
      </section>

      <section className="scope-section shell" aria-labelledby="scope-heading">
        <div className="scope-heading">
          <p className="eyebrow">WHO THIS SITE IS FOR</p>
          <h2 id="scope-heading">Care begins with the animal in front of you.</h2>
        </div>
        <div className="scope-grid">
          <article className="scope-item"><span className="scope-number">01</span><h3>Pets at home</h3><p>Dogs, cats, and the animals who make ordinary days a little less ordinary.</p></article>
          <article className="scope-item"><span className="scope-number">02</span><h3>Animals on the farm</h3><p>Livestock are part of a family&apos;s work and wellbeing. Their care deserves a place in the conversation too.</p></article>
        </div>
      </section>

      <section className="site-note">
        <div className="shell note-layout"><span className="note-label">A NOTE ABOUT THIS SITE</span><p>This is an early preview. Clinic services, opening hours, contact information, and account access will be published when they are confirmed and ready to use.</p><Link href="/about">Read more about us <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
  );
}
