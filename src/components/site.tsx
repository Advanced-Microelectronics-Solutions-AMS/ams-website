"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { solutions } from "@/data/solutions";
import { sitePath } from "@/lib/site-path";

const companyLogo = "/images/brand/ams-logo.png";

export function Brand() {
  return <Link href="/" className="brand" aria-label="AMS home">
    <Image src={sitePath(companyLogo)} alt="AMS company logo" width={420} height={124} className="brand-logo" sizes="(max-width: 760px) 128px, 156px" />
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const facilities = solutions.filter((x) => x.category === "Facility Management");
  const iot = solutions.filter((x) => x.category === "IoT Monitoring");
  const facilityIcons = ["◈", "⌁", "↗", "◷", "◎", "⌖", "◳", "⊙", "▤"];
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <button className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}<span>{open ? "−" : "+"}</span>
      </button>
      <nav id="primary-nav" className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
        <Link onClick={() => setOpen(false)} href="/">Home</Link>
        <details className="solutions-nav">
          <summary>Solutions <span aria-hidden="true">⌄</span></summary>
          <div className="mega">
            <div className="mega-group">
              <h2>Facility management</h2>
              <div className="mega-links">{facilities.map((s, i) => <Link key={s.slug} href={`/solutions/${s.slug}`} onClick={() => setOpen(false)}>
                <span className="mini-icon">{facilityIcons[i] ?? "◈"}</span>
                <span><b>{s.navTitle}</b><small>{s.meta}</small></span><span className="arrow">↗</span>
              </Link>)}</div>
            </div>
            <div className="mega-group">
              <h2>IoT monitoring</h2>
              <div className="mega-links">{iot.map((s, i) => <Link key={s.slug} href={`/solutions/${s.slug}`} onClick={() => setOpen(false)}>
                <span className="mini-icon">{["◉", "ϟ", "⌁", "◌", "∿"][i]}</span>
                <span><b>{s.navTitle}</b><small>{s.meta}</small></span><span className="arrow">↗</span>
              </Link>)}</div>
              <Link className="mega-promo" href="/solutions/iot-monitoring" onClick={() => setOpen(false)}>
                <span className="eyebrow">THE SENSHOST ECOSYSTEM</span>
                <b>One intelligent platform.<br />Everything connected.</b>
                <span className="promo-nodes">ASSETS <i /> PEOPLE <i /> IOT <i /> ACTION</span>
              </Link>
            </div>
          </div>
        </details>
        <Link onClick={() => setOpen(false)} href="/#platform">Platform</Link>
        <Link onClick={() => setOpen(false)} href="/#about">About AMS</Link>
        <Link className="nav-cta" onClick={() => setOpen(false)} href="/contact">Talk to our team <span>↗</span></Link>
      </nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div><Brand /><p>Intelligence behind every infrastructure.<br />Connected facility operations by AMS.</p></div>
      <div><h2>Explore</h2><Link href="/solutions/asset-management">Facility management</Link><Link href="/solutions/forms-and-requests">Forms &amp; Requests</Link><Link href="/solutions/iot-monitoring">IoT monitoring</Link><Link href="/#platform">The Senshost platform</Link></div>
      <div><h2>Talk with AMS</h2><p>Tell us about your facilities, assets and operational priorities.</p><Link className="footer-cta" href="/contact">Request a product demonstration ↗</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} AMS · Advanced Microelectronics Solutions</span><span>SENSHOST · INTELLIGENCE BEHIND EVERY INFRASTRUCTURE</span></div>
  </footer>;
}

export function Breadcrumbs({ label }: { label: string }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/solutions/iot-monitoring">Solutions</Link><span>/</span><span aria-current="page">{label}</span></nav>;
}

export function DemoBand({ product }: { product: string }) {
  return <section className="demo-band"><div><span className="eyebrow">MAKE THE CONNECTION</span><h2>Bring every signal closer to a useful next step.</h2><p>See how Senshost can fit your buildings, equipment and maintenance workflows.</p></div><Link className="button button-light" href={`/contact?product=${encodeURIComponent(product)}`}>Request a {product} demo <span>↗</span></Link></section>;
}
