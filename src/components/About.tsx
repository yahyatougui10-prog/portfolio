import { portfolio, skills } from "@/lib/data/portfolio";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-300/80">
              02 — About
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-cream sm:text-5xl">
              A little about me
            </h2>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div>
            <p className="text-lg leading-relaxed text-cream/60">
              {portfolio.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-cream/80 transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
