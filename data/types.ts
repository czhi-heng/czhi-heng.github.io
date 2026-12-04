// Content types. Any string may contain a placeholder like "[METRIC?]",
// which the UI highlights so missing facts are easy to spot before publishing.

export type Category = "Backend" | "Frontend" | "DevOps" | "Mobile";

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  building: string;
  summary: string[];
  location: string;
  email: string;
  linkedin: string;
  github: string;
  /** Path under /public, e.g. "/resume.pdf". null hides the Resume button. */
  resume: string | null;
}

export interface Project {
  slug: string;
  title: string;
  categories: Category[];
  problem: string;
  built: string;
  stack: string[];
  result: string;
  links: Link[];
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Experience {
  role: string;
  org: string;
  start: string;
  end: string;
  points: string[];
  stack: string[];
}

export interface Education {
  school: string;
  degree: string;
  graduated: string;
  notes?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  /** Public verification URL (Credly / Microsoft Learn). null shows a placeholder. */
  verifyUrl: string | null;
}
