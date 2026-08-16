"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between">
        {/* Logo + name */}
        <button
          onClick={() => handleNav("home")}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Mukesh Rawat — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent text-sm font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-ink-950">
            MR
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">
            Mukesh Rawat
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className="relative text-sm font-medium text-grayish-light transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full focus:outline-none focus-visible:text-white"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={() => handleNav("contact")} className="btn-primary">
            Let&apos;s Work Together
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-accent lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-md transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[90vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className="block w-full rounded-lg px-3 py-3 text-left text-base font-medium text-grayish-light transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="mt-2">
            <button
              onClick={() => handleNav("contact")}
              className="btn-primary w-full"
            >
              Let&apos;s Work Together
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
