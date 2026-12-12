export type AccentPreset = "emerald" | "blue" | "violet" | "amber" | "rose";

export type ThemeMode = "system" | "light" | "dark";

export type SectionId =
  | "hero"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "blog"
  | "contact";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "website"
  | "email";

export interface SectionConfig {
  id: SectionId;
  enabled: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  type: "work" | "education";
  role: string;
  organization: string;
  period: string;
  /** Optional YYYY-MM start date used to auto-calculate total work experience. */
  startDate?: string;
  /** Optional YYYY-MM end date (or "Present") used to auto-calculate total work experience. */
  endDate?: string;
  location?: string;
  summary: string;
  highlights?: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface PortfolioConfig {
  site: {
    title: string;
    description: string;
    brandText: string;
    authorName: string;
    footerText: string;
  };
  theme: {
    defaultMode: ThemeMode;
    accent: AccentPreset;
    /** Optional hex override for the accent color in light and dark modes. */
    customAccent?: {
      light: string;
      dark: string;
    };
  };
  sections: SectionConfig[];
  nav: NavItem[];
  hero: {
    greeting: string;
    name: string;
    /** Optional preferred name or nickname, rendered as "(goes by ...)". */
    preferredName?: string;
    role: string;
    tagline: string;
    availability?: {
      label: string;
      available: boolean;
    };
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta?: {
      label: string;
      href: string;
    };
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    subheading: string;
    items: ProjectItem[];
  };
  skills: {
    heading: string;
    categories: SkillCategory[];
  };
  blog: {
    heading: string;
    subheading: string;
    previewCount: number;
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    location?: string;
    socials: SocialLink[];
  };
}
