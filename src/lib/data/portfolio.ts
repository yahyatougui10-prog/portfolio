export const portfolio = {
  name: "Tougui Yahya",
  firstName: "Tougui",
  title: "Creative Developer",
  tagline: "I build bold, colorful things for the web.",
  bio: "I'm a developer who loves turning ideas into fast, playful, and memorable web experiences. This site is my corner of the internet — currently under construction.",
  location: "Maroc",
  email: "yahyatougui10@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/yahyatougui10-prog", emoji: "\u{1F4BB}" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", emoji: "\u{1F4BC}" },
    { label: "X / Twitter", href: "https://x.com/", emoji: "\u{1D54C}" },
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string; // live demo URL (Vercel)
  github?: string; // repo URL
  accent: string; // tailwind gradient classes, e.g. "from-pink-500 to-rose-500"
};

export const projects: Project[] = [
  {
    title: "WalkMa",
    description: "Immersive Moroccan walking tours with an Arabic voice guide — MapLibre maps, turn-by-turn routes, trilingual UI.",
    tags: ["Next.js", "MapLibre", "i18n"],
    href: "https://walkma.vercel.app",
    github: "https://github.com/yahyatougui10-prog/walkma",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "Mouwatin AI",
    description: "Moroccan civic assistant that walks citizens through admin procedures — exact costs in MAD, real deadlines, official legal references.",
    tags: ["Python", "AI", "GovTech"],
    href: "https://mouwatin-ai.vercel.app",
    github: "https://github.com/yahyatougui10-prog/mouwatin-ai",
    accent: "from-green-500 to-emerald-600",
  },
  {
    title: "LexAI",
    description: "AI-powered legal assistant across jurisdictions, in English, French and Arabic — powered by Google Gemini.",
    tags: ["JavaScript", "Gemini", "LegalTech"],
    href: "https://lexai-bvgi.vercel.app",
    github: "https://github.com/yahyatougui10-prog/lix-IA",
    accent: "from-amber-500 to-yellow-500",
  },
  {
    title: "AI Project Lab",
    description: "Student platform that turns an idea into a defendable academic project — guided wizard, AI brief, Kanban board, teacher feedback.",
    tags: ["Next.js", "TypeScript", "shadcn/ui"],
    href: "https://ai-project-lab-seven.vercel.app",
    github: "https://github.com/yahyatougui10-prog/ai-project-lab",
    accent: "from-violet-500 to-purple-600",
  },
  {
    title: "Nestora",
    description: "Premium accommodation marketplace — browsing, booking and host tools for unique stays.",
    tags: ["TypeScript", "Marketplace", "Next.js"],
    href: "https://nestora-seven-lime.vercel.app",
    github: "https://github.com/yahyatougui10-prog/nestora",
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "MotorHub",
    description: "Automotive marketplace for buying and selling vehicles.",
    tags: ["JavaScript", "Marketplace"],
    github: "https://github.com/yahyatougui10-prog/motorhub",
    accent: "from-red-500 to-orange-500",
  },
  {
    title: "Noosh & Friends",
    description: "Premium boutique for teddy bears and dolls — a charming e-commerce experience.",
    tags: ["TypeScript", "E-commerce"],
    href: "https://nounours-dolls.vercel.app",
    github: "https://github.com/yahyatougui10-prog/nounours-dolls",
    accent: "from-pink-500 to-rose-500",
  },
  {
    title: "DockerBloom",
    description: "Immersive educational experience that teaches Docker and containerization through a cinematic journey instead of dry docs.",
    tags: ["HTML", "CSS", "Education"],
    href: "https://website1-beta-two.vercel.app",
    github: "https://github.com/yahyatougui10-prog/website1",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    title: "ORIEN-WEB",
    description: "Academic and professional orientation platform that turns career planning into a guided, premium journey.",
    tags: ["HTML", "CSS", "Education"],
    href: "https://web-oreinta.vercel.app",
    github: "https://github.com/yahyatougui10-prog/web-oreinta",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "Gestion des Conflits",
    description: "Comic-book style interactive presentation about conflict management.",
    tags: ["Python", "Presentation"],
    href: "https://gestion-conflicts.vercel.app",
    github: "https://github.com/yahyatougui10-prog/gestion-conflits",
    accent: "from-orange-500 to-amber-500",
  },
  {
    title: "Network Protocols Talk",
    description: "Interactive presentation on DHCPv4, DHCPv6 and SLAAC.",
    tags: ["React", "Vite", "TypeScript"],
    href: "https://network-presentation-3hm.vercel.app",
    github: "https://github.com/yahyatougui10-prog/network-presentation",
    accent: "from-indigo-500 to-violet-500",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Figma",
  "Git",
];
