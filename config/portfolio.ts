import type { PortfolioConfig } from "./types";

/**
 * Central portfolio configuration.
 * Edit this file to customize your bio, theme, section order, projects, and links.
 */
export const portfolioConfig: PortfolioConfig = {
  site: {
    title: "Shaik Syfulla (Syf) — Senior Software Engineer",
    description:
      "Senior Software Engineer building high-performance, scalable e-commerce and web applications with Next.js and React.",
    brandText: "nexops.dev",
    authorName: "Shaik Syfulla",
    footerText: "Senior Software Engineer · Chennai, India",
  },
  theme: {
    defaultMode: "system",
    accent: "emerald",
  },
  sections: [
    { id: "hero", enabled: true },
    { id: "about", enabled: true },
    { id: "experience", enabled: true },
    { id: "projects", enabled: true },
    { id: "skills", enabled: true },
    { id: "blog", enabled: true },
    { id: "contact", enabled: true },
  ],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    greeting: "Hi, I'm",
    name: "Shaik Syfulla",
    preferredName: "Syf",
    role: "Senior Software Engineer",
    tagline:
      "Building high-performance, scalable e-commerce applications with Next.js and React—specializing in server-side rendering (SSR), SEO, and performance optimization.",
    availability: {
      label: "Chennai, India · Open to Relocate",
      available: true,
    },
    primaryCta: {
      label: "View Projects",
      href: "/projects",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "/#contact",
    },
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm a Senior Software Engineer specializing in building high-performance, scalable e-commerce and analytics applications with Next.js and React.",
      "My work focuses on server-side rendering (SSR), SEO, Core Web Vitals, WCAG accessibility, internationalization (i18n), and scalable Nx monorepo design systems.",
      "Recognized across 8 consecutive release cycles at Ford, awarded Innovative & Spirit of Latent View at LatentView Analytics, active in the EddieHub open-source community, and recognized as LinkedIn's Top Voice for Critical Thinking.",
    ],
    highlights: [
      { label: "Experience", value: "4+ Years" },
      { label: "Focus", value: "Next.js & SSR" },
      { label: "Location", value: "Chennai, IN" },
    ],
  },
  experience: {
    heading: "Experience & Education",
    items: [
      {
        type: "work",
        role: "Software Engineer I",
        organization: "Ford Motor Private Limited",
        period: "Apr 2024 — Present",
        startDate: "2024-04",
        location: "Chennai, India",
        summary:
          "Built and scaled a Next.js-based e-commerce platform powering 4 production applications across North American markets (en-US, en-CA, fr-CA).",
        highlights: [
          "Owned end-to-end design and development of a high-traffic product search system with optimized rendering and data-fetching strategies.",
          "Improved page load time by ~1 second and increased Lighthouse score by 32 points via SSR and performance optimizations.",
          "Developed multilingual, accessible applications using i18n and WCAG standards; led Canada region delivery with constrained resources.",
          "Introduced Zustand for session-scoped state management and contributed design tokens to a scalable Nx monorepo.",
        ],
      },
      {
        type: "work",
        role: "Software Developer",
        organization: "Latent View Analytics",
        period: "Jul 2021 — Mar 2024",
        startDate: "2021-07",
        endDate: "2024-03",
        location: "Chennai, India",
        summary:
          "Delivered end-to-end frontend features independently across analytics, geolocation, and chatbot applications.",
        highlights: [
          "Improved application performance by up to 50% through rendering and state optimizations, and delivered a POC in 14 days.",
          "Migrated 40% of the codebase to TypeScript with Material-UI and achieved 80% test coverage using TDD with React Testing Library.",
          "Built 4 core modules for a geolocation dashboard (30% faster via Web Workers) and reduced API load by 30% with caching.",
          "Awarded Innovative by HR (out of 30 members) and won the organization-wide Spirit of Latent View team award.",
        ],
      },
      {
        type: "education",
        role: "Bachelor of Technology in Mechanical Engineering",
        organization: "Bharath Institute of Higher Education and Research",
        period: "May 2021",
        location: "Chennai, Tamil Nadu",
        summary: "Graduated with an 8.0 GPA.",
      },
    ],
  },
  projects: {
    heading: "Featured Projects",
    subheading:
      "Selected open-source tools, platform utilities, and web applications.",
    items: [
      {
        title: "NexOps Folio",
        description:
          "A config-driven, minimalist developer portfolio template with MDX blog support and dynamic accent theming.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
        liveUrl: "https://example.com",
        repoUrl: "https://github.com/syfulla/nexops-folio",
        featured: true,
      },
      {
        title: "KubePulse CLI",
        description:
          "Lightweight terminal utility for inspecting pod health, resource pressure, and recent rollout events across clusters.",
        tags: ["Go", "Kubernetes", "CLI"],
        repoUrl: "https://github.com/example/kubepulse",
        featured: true,
      },
      {
        title: "EdgeMetrics",
        description:
          "Real-time Web Vitals and latency collector built on edge workers with zero-config dashboards.",
        tags: ["TypeScript", "Cloudflare Workers", "PostgreSQL"],
        liveUrl: "https://example.com",
        repoUrl: "https://github.com/example/edgemetrics",
        featured: true,
      },
      {
        title: "EnvGuard",
        description:
          "Schema validator for .env files in CI pipelines that catches missing or malformed secrets before deploy.",
        tags: ["Node.js", "Zod", "GitHub Actions"],
        repoUrl: "https://github.com/example/envguard",
        featured: false,
      },
    ],
  },
  skills: {
    heading: "Skills & Stack",
    categories: [
      {
        name: "Frontend",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "HTML",
          "CSS",
        ],
      },
      {
        name: "State, Testing & Performance",
        items: [
          "Zustand",
          "Redux Toolkit",
          "React Context",
          "Jest",
          "React Testing Library",
          "Playwright",
          "Lighthouse",
        ],
      },
      {
        name: "Backend, Architecture & Cloud",
        items: [
          "Node.js",
          "Express",
          "Python",
          "Nx Monorepo",
          "WCAG & i18n",
          "Docker",
          "Kubernetes",
          "Nginx",
          "Linux",
          "AWS (Lambda, S3)",
          "GCP",
          "GitHub Actions",
        ],
      },
    ],
  },
  blog: {
    heading: "Writing",
    subheading: "Notes on engineering, infrastructure, and building for the web.",
    previewCount: 3,
  },
  contact: {
    heading: "Contact",
    subheading:
      "Have a project or role in mind, or just want to say hello? Reach out anytime.",
    email: "shaiksyfulla1999@gmail.com",
    location: "Chennai, India (Open to Relocate)",
    socials: [
      {
        platform: "github",
        label: "GitHub",
        href: "https://github.com/syfulla",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/shaik-syfulla-8430521b8/",
      },
      {
        platform: "email",
        label: "Email",
        href: "mailto:shaiksyfulla1999@gmail.com",
      },
    ],
  },
};
