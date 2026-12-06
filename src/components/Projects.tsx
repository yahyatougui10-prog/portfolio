import { projects } from "@/lib/data/portfolio";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <Reveal>
        <div className="mb-12">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-violet-300/80">
            01 — Selected work
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Things I&apos;ve built
          </h2>
        </div>
      </Reveal>

      {projects.length === 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-8 text-center"
            >
              <p className="font-display text-lg font-semibold text-cream/70">
                Project coming soon
              </p>
              <p className="mt-1 text-sm text-cream/40">
                Add entries in <code className="font-mono">src/lib/data/portfolio.ts</code>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const demo = project.href;
            const repo = project.github;
            const cardLink = demo ?? repo;
            const media = (
              <div
                className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br transition-transform duration-500 group-hover:scale-105 ${project.accent}`}
              >
                <span className="absolute left-4 top-3.5 font-mono text-[11px] font-semibold tracking-widest text-white/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-6xl font-bold text-white/90">
                  {project.title.charAt(0)}
                </span>
              </div>
            );
            return (
              <Reveal key={project.title} delay={(i % 3) * 90} className="h-full">
                <TiltCard>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/40">
                    {cardLink ? (
                      <a
                        href={cardLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative block overflow-hidden"
                        aria-label={`Open ${project.title}`}
                      >
                        {media}
                        <span className="absolute bottom-3 right-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-sm text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          ↗
                        </span>
                      </a>
                    ) : (
                      media
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-cream">
                          {cardLink ? (
                            <a
                              href={cardLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-violet-300"
                            >
                              {project.title}
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        {demo && repo && (
                          <a
                            href={repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-cream/70 transition-colors hover:bg-white/10 hover:text-cream"
                            aria-label={`${project.title} on GitHub`}
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/55">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-cream/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
