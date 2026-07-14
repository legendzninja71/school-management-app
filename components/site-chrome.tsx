"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="shell nav" aria-label="Main navigation">
    <Link className="brand" href="/"><span className="brand-mark">▶</span> CREATORS ARCHIVE</Link>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu">Menu <span>↗</span></button>
    <div id="site-menu" className={`nav-links ${open ? "is-open" : ""}`}>
      <Link onClick={() => setOpen(false)} href="/#ranking">The rankings</Link><Link onClick={() => setOpen(false)} href="/#portraits">Five portraits</Link><Link onClick={() => setOpen(false)} href="/#influence">The influence</Link>
    </div>
  </nav></header>;
}

export function Footer() { return <footer className="footer"><div className="shell footer-grid"><div><div className="brand"><span className="brand-mark">▶</span> CREATORS ARCHIVE</div><p>A field guide to the people and channels that made YouTube feel impossibly large.</p></div><div><p className="eyebrow">Research note</p><p>Subscriber figures are rounded public snapshots, checked July 2026. Counts change every day.</p></div><a href="#top" className="back-top">Back to top ↑</a></div></footer>; }

export function BackToTop() { const [show, setShow] = useState(false); useEffect(() => { const fn = () => setShow(scrollY > 600); addEventListener("scroll", fn); return () => removeEventListener("scroll", fn); }, []); return <a aria-label="Back to top" href="#top" className={`floating-top ${show ? "visible" : ""}`}>↑</a>; }
