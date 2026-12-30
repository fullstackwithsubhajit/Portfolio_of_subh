export interface ProjectItem {
  index: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
  accent: "emerald" | "diamond" | "redstone";
}

export interface StackGroup {
  index: string;
  title: string;
  description: string;
  accent: "emerald" | "diamond" | "redstone";
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  status: string;
}

export const PROFILE = {
  name: "Subhajit Paramanik",
  shortName: "Subhajit",
  role: "Freelance Full-Stack Developer & Builder",
  headline: "Shipping fast web interfaces, Node.js backends, and connected hardware.",
  bio: "Freelance full-stack web developer and B.Tech CSE student at Netaji Subhash Engineering College, Kolkata. I build responsive Next.js interfaces, wire them to Node.js/Express backends with MongoDB, Firebase, and Clerk auth, configure technical SEO, and solve problems in C++.",
  location: "Kolkata, West Bengal",
  coordinates: "X: 22.57 · Z: 88.36 · KOLKATA",
  email: "devwithsubhajit@gmail.com",
  phone: "+91 8617212357",
  github: "https://github.com/fullstackwithsubhajit",
  githubHandle: "github.com/fullstackwithsubhajit",
  x: "https://x.com/devwithsubhajit",
  xHandle: "@devwithsubhajit",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const EDUCATION: EducationItem[] = [
  {
    institution: "Netaji Subhash Engineering College",
    degree: "B.Tech in Computer Science Engineering & Technology",
    location: "Kolkata, West Bengal",
    status: "Active",
  },
  {
    institution: "Higher Secondary Education (Class 12)",
    degree: "Senior Secondary Schooling",
    location: "West Bengal",
    status: "Completed",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    index: "01",
    title: "Frontend & Interface",
    description: "Semantic markup, responsive layouts, and interactive client experiences.",
    accent: "diamond",
    items: ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend, Data & Auth",
    description: "REST APIs, document/realtime databases, and production user authentication.",
    accent: "emerald",
    items: ["Node.js", "Express.js", "MongoDB", "Firebase Database", "Clerk Auth"],
  },
  {
    index: "03",
    title: "Core Language & Workflow",
    description: "Systems problem solving, version control, SEO indexing, and hardware builds.",
    accent: "redstone",
    items: ["C++", "Git", "GitHub", "SEO & Search Console", "AI-Assisted Workflows", "IoT Prototyping"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    title: "Aakriti Boutiques",
    category: "Freelance Client Build",
    summary:
      "Production boutique storefront delivered in Next.js with technical SEO and Google Search Console indexing, integrated alongside a collaborator's backend API.",
    details: [
      "Built the responsive frontend interface for live catalog browsing.",
      "Integrated frontend views with the collaborator's backend endpoints.",
      "Configured on-page SEO metadata and Google Search Console indexing.",
    ],
    stack: ["Next.js", "HTML", "CSS", "JavaScript", "SEO", "Search Console"],
    href: "https://aakritiboutiques.in",
    hrefLabel: "aakritiboutiques.in",
    accent: "emerald",
  },
  {
    index: "02",
    title: "LarpCheck",
    category: "Web Application · GitHub",
    summary:
      "Dedicated Next.js web application built for the Larpware model using React 19, TypeScript, and Tailwind CSS v4 with App Router architecture.",
    details: [
      "Structured on Next.js App Router with TypeScript strict typing.",
      "Styled with Tailwind CSS v4 for crisp, fast-loading views.",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/fullstackwithsubhajit/LarpCheck",
    hrefLabel: "github / LarpCheck",
    accent: "diamond",
  },
  {
    index: "03",
    title: "Luna (Desk Buddy)",
    category: "IoT Hardware & Software",
    summary:
      "Compact interactive desk companion combining physical hardware components with lightweight control software.",
    details: [
      "Designed as a small-footprint personal desk companion.",
      "Focused on clean hardware-software communication and responsiveness.",
    ],
    stack: ["IoT", "Hardware Integration", "Embedded Logic"],
    href: "https://x.com/devwithsubhajit/status/2124405762344755308",
    hrefLabel: "x / @devwithsubhajit",
    accent: "redstone",
  },
];
