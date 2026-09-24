"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconLeaf, IconMenu, IconClose } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/detect", label: "Detect Disease" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/history", label: "History" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="pg-navbar">
      <div className="pg-container pg-navbar-inner" style={{ position: "relative" }}>
        <Link href="/" className="pg-brand" onClick={() => setOpen(false)}>
          <span className="pg-brand-mark" aria-hidden>
            <IconLeaf size={17} />
          </span>
          PomeGaurd
        </Link>

        <nav className={`pg-nav-links ${open ? "open" : ""}`}>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`pg-nav-link ${pathname === link.href ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="pg-nav-toggle"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  );
}
