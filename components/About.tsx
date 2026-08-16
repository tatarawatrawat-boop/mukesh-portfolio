import { Check, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const bullets = [
  "Advertisement, social media & product creatives",
  "Clean, brand-focused visual communication",
  "Clear process with smooth, on-time delivery",
];

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <Reveal>
          <div>
            <span className="label-tag">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              About Me
            </span>
            <h2 className="heading-lg mt-4 text-white">About Me</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed muted sm:text-lg">
              I&apos;m Mukesh Rawat, an Advertisement &amp; Social Media Designer
              focused on creating clear, attention-grabbing visuals for brands. I
              design advertisement creatives, social media graphics, product ads
              and e-commerce visuals that communicate your message and keep your
              brand looking consistent.
            </p>

            <ul className="mt-8 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-white">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium sm:text-base">{b}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-primary mt-9">
              Let&apos;s Work Together
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal delay={120}>
          <div className="relative mx-auto flex max-w-md items-center justify-center">
            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />
            <MonitorVisual />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MonitorVisual() {
  return (
    <div className="relative w-full">
      {/* Stand */}
      <div className="relative mx-auto w-40">
        <div className="mx-auto h-6 w-2 bg-gradient-to-b from-ink-600 to-ink-700" />
        <div className="mx-auto h-2 w-28 rounded-full bg-ink-600" />
      </div>
      {/* Screen */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-ink-800 to-ink-950 shadow-glow">
        <div className="absolute inset-0 bg-grid opacity-30" />
        {/* Yellow glow corner */}
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            DESIGN
          </span>
          <span className="mt-1 text-3xl font-extrabold leading-tight tracking-tight text-accent sm:text-4xl">
            IS THINKING
          </span>
          <span className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            MADE VISUAL.
          </span>
        </div>

        {/* Camera dot */}
        <span className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-accent/60" />
      </div>
    </div>
  );
}
