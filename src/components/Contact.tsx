import { portfolio } from "@/lib/data/portfolio";
import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 text-center"
    >
      <Reveal>
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-amber-300/80">
          03 — Contact
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-cream sm:text-6xl">
          Let&apos;s work together
        </h2>
      </Reveal>
      <Reveal delay={200}>
        <p className="mx-auto mt-5 max-w-md text-cream/55">
          Got a project, an idea, or just want to say hi? My inbox is open.
        </p>
      </Reveal>
      <Reveal delay={300}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${portfolio.email}`}
            className="group rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-900/40"
          >
            {portfolio.email}
            <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {portfolio.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-cream/70 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/10 hover:text-cream"
            >
              {social.label} ↗
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
