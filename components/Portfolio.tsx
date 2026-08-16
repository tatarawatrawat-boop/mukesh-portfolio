"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { projects, categories, type Project } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  // Lock body scroll + close on Escape when modal is open.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="portfolio" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          label="My Work"
          title="Featured Work"
          description="A selection of advertisement, product and video creatives designed to grab attention."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ${
                active === cat
                  ? "border-accent bg-accent text-ink-950 shadow-glow-sm"
                  : "border-white/15 text-grayish-light hover:border-accent/60 hover:text-white"
              }`}
              aria-pressed={active === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 70}>
              <ProjectCard
                project={project}
                onOpen={() => setSelected(project)}
              />
            </Reveal>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center">
          <a href="#contact" className="btn-secondary">
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const open = () => onOpen();
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View project: ${project.title}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70 transition-all duration-300 hover:border-accent/60 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
    >
      {/* Visual */}
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
        {project.video ? (
          <>
            {/* Real video — first frame is used as the thumbnail (no fake image). */}
            <video
              src={project.video}
              preload="metadata"
              playsInline
              muted
              className="absolute inset-0 h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {/* Play button overlay */}
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/70 bg-ink-950/70 text-accent shadow-glow backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" />
              </span>
            </span>
          </>
        ) : (
          project.image && (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category}`}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 320px"
              className="absolute inset-0 h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          )
        )}

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/30" />

        {/* View hint (visual only — card itself is the button) */}
        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white/30 bg-ink-950/60 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
          {project.video ? "Play Video" : "View Project"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            {project.category}
          </span>
          <h3 className="mt-1 text-base font-semibold text-white">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed muted">
            {project.description}
          </p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 flex-none text-grayish transition-colors duration-300 group-hover:text-accent" />
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close project preview"
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-card animate-scale-in">
        {project.video ? (
          <div className="relative w-full overflow-hidden bg-ink-950">
            {/* Native controls, no autoplay, no sound. */}
            <video
              ref={videoRef}
              src={project.video}
              controls
              playsInline
              preload="metadata"
              className="h-auto max-h-[70vh] w-full bg-ink-950"
            />
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-950 sm:aspect-[16/10]">
            {project.image && (
              <Image
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                fill
                sizes="(max-width: 640px) 100vw, 768px"
                className="absolute inset-0 h-full w-full object-contain"
              />
            )}
          </div>
        )}
        <div className="p-6 sm:p-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            {project.category}
          </span>
          <h3 className="mt-1.5 text-xl font-semibold text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed muted sm:text-base">
            {project.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-ink-950/60 text-white transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
