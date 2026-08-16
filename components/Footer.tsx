"use client";

import { socials, footerServices, navLinks, profile } from "@/data/site";

const handleNav = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-x grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent text-sm font-bold text-accent">
              MR
            </span>
            <span className="text-base font-semibold tracking-wide text-white">
              {profile.name}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-grayish">
            {profile.role}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-grayish/80">
            {profile.description}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className="text-sm text-grayish transition-colors hover:text-white focus:outline-none focus-visible:text-white"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {footerServices.map((s) => (
              <li key={s} className="text-sm text-grayish">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Connect
          </h3>
          <div className="mt-4 flex items-center gap-3">
            {socials.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-grayish-light transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block text-sm text-grayish transition-colors hover:text-white"
          >
            {profile.email}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-center gap-2 py-6 text-center">
          <p className="text-sm text-grayish">
            &copy; 2026 {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
