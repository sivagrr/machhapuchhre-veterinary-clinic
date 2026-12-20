import Link from "next/link";
import { clinic } from "@/config/clinic";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <div className="footer-intro"><strong>{clinic.name}</strong><p>Care information for people looking after pets, livestock, and birds in Pokhara.</p></div>
        <div className="footer-visit"><h2>Visit</h2><p>{clinic.location}</p><a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a></div>
        <div className="footer-hours"><h2>Opening hours</h2><p>Sunday–Friday <span>7 AM – 7 PM</span></p><p>Saturday <span>9 AM – 5 PM</span></p><small>Hours may change on holidays.</small></div>
        <div className="footer-contact"><h2>Contact</h2><p>{clinic.phone ? <a href={`tel:${clinic.phone}`}>{clinic.phone}</a> : "Phone details coming soon"}</p><Link href="/about#clinic-location">Location and map</Link></div>
      </div>
      <div className="shell footer-bottom"><nav aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/animals">Animals</Link><Link href="/shop">Shop</Link><Link href="/team">Team</Link><Link href="/gallery">Gallery</Link><Link href="/tips">Care tips</Link><Link href="/vaccination-guide">Vaccination guide</Link><Link href="/blog">Blog</Link><Link href="/#plan-a-visit">Visit planner</Link></nav><p>© {clinic.name}</p></div>
    </footer>
  );
}
