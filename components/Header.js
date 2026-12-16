"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const primary = [
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Dental Treatments" },
  { href: "/appointments", label: "Appointments" },
  { href: "/implants", label: "Implants" },
  { href: "/contact", label: "Contact" },
  { href: "/doctor", label: "About the Doctor" },
];

const secondary = [
  { href: "/news", label: "Dental News" },
  { href: "/office-visit", label: "Office Visit" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = !home || scrolled || open;

  return (
    <header className={`site-header${solid ? " is-solid" : ""}`}>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="burger" data-open={open ? "true" : "false"} aria-hidden="true" />
      </button>

      <Link href="/" className={`wordmark${home ? " wordmark-home" : ""}`}>
        Dennis Martin Dental
      </Link>

      <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Primary">
        <ul className="nav-primary">
          <li className="nav-home">
            <Link href="/" aria-current={home ? "page" : undefined}>
              Home
            </Link>
          </li>
          {primary.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="nav-secondary">
          {secondary.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <a className="header-phone" href="tel:+14024887020">
        402-488-7020
      </a>
    </header>
  );
}
