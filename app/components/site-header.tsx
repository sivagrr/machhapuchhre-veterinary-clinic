import Link from "next/link";

function ClinicMark() {
  return (
    <svg className="clinic-mark" viewBox="0 0 72 55" fill="none" aria-hidden="true">
      <path d="M4 43 24 19l8 8L44 5l24 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m17 43 8-10 7 7 11-20 17 23" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M5 50h63" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-layout">
        <Link className="wordmark" href="/" aria-label="Machhapuchhre Veterinary Clinic home">
          <ClinicMark />
          <span>Machhapuchhre <small>VETERINARY CLINIC</small></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link className="login-link" href="/login">Login <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
