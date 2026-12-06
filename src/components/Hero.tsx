import { portfolio } from "@/lib/data/portfolio";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-cream/80 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {portfolio.title} · {portfolio.location}
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Hi, I&apos;m{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
                {portfolio.firstName}
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C50 3 150 3 198 9"
                  stroke="#C026D3"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="240"
                  strokeDashoffset="240"
                  className="animate-draw"
                />
              </svg>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-xl text-lg font-normal leading-relaxed text-cream/60 sm:text-xl">
            {portfolio.tagline}
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-900/40"
            >
              See my work
              <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
