import { portfolio } from "@/lib/data/portfolio";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm sm:flex-row">
        <p className="text-cream/50">
          © {year} {portfolio.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {portfolio.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/40 transition-colors hover:text-cream"
              aria-label={social.label}
            >
              {social.label}
            </a>
          ))}
        </div>
        <p className="font-mono text-xs text-cream/30">
          Built with Next.js & Tailwind
        </p>
      </div>
    </footer>
  );
}
