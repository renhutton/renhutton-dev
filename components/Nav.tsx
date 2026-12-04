"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "/#about", label: "about" },
  { href: "/#projects", label: "projects" },
  { href: "/#skills", label: "skills" },
  { href: "/#experience", label: "experience" },
  { href: "/#education", label: "education" },
  { href: "/#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // is the phone menu open?

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the phone menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${open
        ? "bg-background border-b border-border"
        : scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
        }`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="/#top"
          onClick={() => setOpen(false)}
          className="font-mono text-accent text-sm tracking-tight hover:opacity-80 transition-opacity"
        >
          ~/renhutton
        </a>
        <ul className="hidden sm:flex items-center gap-6 font-mono text-xs">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Phones only */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="sm:hidden -m-3 p-3 font-mono text-sm text-accent"
        >
          {open ? "[close]" : "[menu]"}
        </button>
      </nav>

      <ul
        id="mobile-menu"
        className={`${open ? "block" : "hidden"} sm:hidden border-t border-border px-6 py-2 font-mono text-sm`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-foreground hover:text-accent transition-colors"
            >
              <span className="text-accent">&gt;</span> {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
