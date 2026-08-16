import { LayoutGrid, Layers, Tag, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";
import { projects, categories } from "@/data/portfolio";
import { services } from "@/data/services";

// Brand statement (stored as data rather than hardcoded inline in the UI).
const CLIENT_FOCUSED = "100%";

// Derived from real data sources below — no hardcoded counts.
// "All" is a filter option, not a category, so it is excluded from the count.
const serviceCategories = categories.filter((c) => c !== "All");
const uniqueServiceCategories = new Set(serviceCategories).size;

const stats = [
  {
    value: String(projects.length),
    label: "Creative Projects",
    Icon: LayoutGrid,
  },
  {
    value: String(services.length),
    label: "Design Services",
    Icon: Layers,
  },
  {
    value: String(uniqueServiceCategories),
    label: "Service Categories",
    Icon: Tag,
  },
  {
    value: CLIENT_FOCUSED,
    label: "Client-Focused",
    Icon: HeartHandshake,
  },
];

export default function Stats() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <div className="card-surface relative overflow-hidden rounded-3xl px-6 py-12 shadow-card sm:px-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
            <div className="grid grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-4">
              {stats.map((stat, i) => {
                const { Icon } = stat;
                return (
                  <div
                    key={stat.label}
                    className={`relative flex flex-col items-center text-center ${
                      i % 2 === 0 ? "lg:border-r lg:border-white/10" : ""
                    }`}
                  >
                    <Icon className="mb-4 h-8 w-8 text-accent" strokeWidth={1.75} />
                    <span className="text-4xl font-extrabold text-white sm:text-5xl">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-sm font-medium uppercase tracking-wide muted">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
