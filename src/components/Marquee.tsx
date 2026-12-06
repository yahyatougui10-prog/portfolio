import { skills } from "@/lib/data/portfolio";

const colors = [
  "text-violet-300",
  "text-fuchsia-300",
  "text-sky-300",
  "text-cyan-300",
  "text-emerald-300",
  "text-amber-200",
  "text-rose-300",
  "text-orange-300",
];

export default function Marquee() {
  const items = [...skills, ...skills];
  return (
    <div className="overflow-hidden border-y border-white/10 py-4">
      <div className="flex w-max animate-marquee gap-8 transition-[animation-play-state] hover:[animation-play-state:paused]">
        {items.map((skill, i) => (
          <span key={`${skill}-${i}`} className="flex items-center gap-8">
            <span
              className={`font-mono text-sm font-medium tracking-wide ${colors[i % colors.length]}`}
            >
              {skill}
            </span>
            <span className="text-white/20">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
