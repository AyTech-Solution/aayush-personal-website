
"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Ventures", href: "#ventures" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-theme"
      style={{ background: "var(--navbar)", backdropFilter: "blur(16px)" }}
    >
      <nav className="container-custom flex h-[76px] items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
          aria-label="Aayush Kumawat homepage"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-theme">
            <Image
              src="/images/profile.jpg"
              alt="Aayush Kumawat"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-base font-bold tracking-tight">
              Aayush Kumawat
            </p>
            <p className="text-[11px] text-muted">
              Personal Portfolio
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-[var(--primary)]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            className="primary-button hidden sm:inline-flex"
          >
            Let's Connect
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-theme lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-theme bg-[var(--background)] lg:hidden">
          <div className="container-custom flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-[var(--surface)] hover:text-[var(--primary)]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
