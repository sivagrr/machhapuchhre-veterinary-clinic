import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <div>
          <strong>Machhapuchhre Veterinary Clinic</strong>
          <p>For the animals who share our homes and livelihoods.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
        </nav>
      </div>
    </footer>
  );
}
