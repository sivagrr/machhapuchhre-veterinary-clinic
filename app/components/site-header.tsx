"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clinic } from "@/config/clinic";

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
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", local: "मुख्य पृष्ठ", current: pathname === "/" },
    { href: "/services", label: "Services", local: "सेवाहरू", current: pathname === "/services" || pathname === "/pet-care" || pathname === "/livestock-care" },
    { href: "/animals", label: "Animals", local: "जनावरहरू", current: pathname === "/animals" },
    { href: "/shop", label: "Shop", local: "पसल", current: pathname === "/shop" },
    { href: "/blog", label: "Blog", local: "जानकारी", current: pathname === "/blog" || pathname.startsWith("/blog/") },
    { href: "/about", label: "About Us", local: "हाम्रो बारेमा", current: pathname === "/about" },
  ];

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") setMenuOpen(false); }}>
      <div className="header-topline"><div className="shell">{clinic.location ?? clinic.name} <span className="header-location-nepali" lang="ne">जरेबार, पोखरा</span><span>{clinic.phone ?? "Contact details coming soon"}</span></div></div>
      <div className="shell header-layout">
        <Link className="wordmark" href="/" aria-label="Machhapuchhre Veterinary Clinic home" onClick={() => setMenuOpen(false)}>
          <ClinicMark />
          <span>Machhapuchhre <small>VETERINARY CLINIC</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}><span aria-hidden="true" className="menu-lines"><i /><i /><i /></span><span>Menu</span></button>
        <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          {links.map((link) => <Link href={link.href} key={link.href} aria-current={link.current ? "page" : undefined} onClick={() => setMenuOpen(false)}><span className="nav-link-label">{link.label}<small lang="ne">{link.local}</small></span></Link>)}
          <Link className="login-link" href="/login" aria-current={pathname === "/login" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Admin login</Link>
        </nav>
      </div>
    </header>
  );
}
