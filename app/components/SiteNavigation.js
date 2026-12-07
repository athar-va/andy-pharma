"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isContact = pathname === "/contact";

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-navigation${isOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <Link
          className={`nav-link${isHome ? " is-active" : ""}`}
          href="/"
          aria-current={isHome ? "page" : undefined}
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link
          className={`nav-link${isAbout ? " is-active" : ""}`}
          href="/about"
          aria-current={isAbout ? "page" : undefined}
          onClick={closeMenu}
        >
          About
        </Link>
        <Link className="nav-link" href="/#products" onClick={closeMenu}>Our Products</Link>
        <Link
          className="nav-cta"
          href="/contact"
          aria-current={isContact ? "page" : undefined}
          onClick={closeMenu}
        >
          Contact Us
        </Link>
      </nav>
    </>
  );
}
