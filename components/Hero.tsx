"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { socials } from "@/data/site";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-[72px]"
    >
      {/* Decorative circular lines behind content */}
      <div className="pointer-events-none absolute -right-40 top-1/2 -z-0 h-[640px] w-[640px] -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/5" />
      <div className="pointer-events-none absolute -right-24 top-1/2 -z-0 h-[460px] w-[460px] -translate-y-1/2 rounded-full border border-dashed border-accent/10" />

      <div className="container-x grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:gap-10 lg:py-0">
        {/* Left content */}
        <div
          className={`relative z-10 ${
            mounted ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <p className="eyebrow mb-4">Hello, I&apos;m</p>

          <h1 className="heading-xl text-white">
            MUKESH
            <br />
            <span className="text-white">RAWAT</span>
          </h1>

          <p className="mt-5 text-xl font-semibold text-white sm:text-2xl">
            Advertisement &amp; Social Media{" "}
            <span className="text-accent">Designer</span>
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed muted sm:text-lg">
            I design high-converting advertisements and social media creatives
            that help brands grab attention, drive engagement and grow faster.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#portfolio" className="btn-primary">
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Socials */}
          <div className="mt-10 flex items-center gap-3">
            <span className="mr-1 text-xs uppercase tracking-widest text-grayish/70">
              Follow
            </span>
            {socials.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-grayish-light transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right — portrait */}
        <div
          className={`relative z-10 flex justify-center lg:justify-end ${
            mounted ? "animate-scale-in" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          <PortraitPlaceholder />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-float-y rounded-full bg-accent" />
        </div>
      </div>
    </section>
  );
}

function PortraitPlaceholder() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-[380px]">
      {/* Glow */}
      <div className="absolute -inset-6 -z-10 rounded-full bg-accent/10 blur-3xl" />

      {/* Rotating decorative ring */}
      <div className="absolute inset-0 animate-spin-slow rounded-[2rem] border border-dashed border-white/10" />

      {/* Frame */}
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-accent/40 bg-gradient-to-b from-ink-800 to-ink-950 shadow-glow">
        {/* Real portrait — used as-is, face unmodified */}
        <Image
          src="/images/mukesh-rawat.jpg"
          alt="Mukesh Rawat — Advertisement & Social Media Designer"
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 380px"
          className="absolute inset-0 h-full w-full object-cover object-[center_top]"
        />

        {/* Subtle dark veil at the bottom so the name label stays legible */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/90 to-transparent" />

        {/* Small star accent */}
        <Star
          className="absolute right-6 top-6 h-5 w-5 animate-twinkle fill-accent text-accent"
          aria-hidden="true"
        />
        <Star
          className="absolute left-8 top-1/3 h-3 w-3 animate-twinkle fill-accent text-accent"
          style={{ animationDelay: "1.2s" }}
          aria-hidden="true"
        />

        {/* Handwritten labels */}
        <div className="absolute bottom-6 left-0 right-0 px-6 text-center">
          <p className="font-script text-2xl text-white">Mukesh Rawat</p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-accent">
            Advertisement Designer
          </p>
        </div>
      </div>
    </div>
  );
}
