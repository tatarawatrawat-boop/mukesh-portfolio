import { services } from "@/data/services";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          label="What I Do"
          title="My Services"
          description="I help brands communicate their message with powerful visual designs that leave a lasting impact."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const { Icon } = service;
            return (
              <Reveal key={service.id} delay={i * 80}>
                <article className="group h-full rounded-2xl border border-white/10 bg-ink-800/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/70 hover:shadow-glow">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-950">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed muted">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
