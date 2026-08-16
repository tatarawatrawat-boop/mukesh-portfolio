import { Check, Quote } from "lucide-react";
import { valuePoints } from "@/data/testimonials";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          label="Why Choose Me"
          title="Why Clients Choose Me"
          description="A practical, honest approach to design — focused on quality, communication and your brand."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {valuePoints.map((v, i) => (
            <Reveal key={v.id} delay={i * 90}>
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-800/70 p-7 transition-all duration-300 hover:border-accent/50">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Check className="h-6 w-6" strokeWidth={2.25} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {v.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-grayish-light">
                  {v.description}
                </p>
                <Quote className="mt-6 h-6 w-6 text-accent/30" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
