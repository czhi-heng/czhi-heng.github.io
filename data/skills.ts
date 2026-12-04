import type { Certification, SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { name: "Backend", items: ["TypeScript", "Node.js", "Express", "Java", "Python", "Flask", "REST & OpenAPI"] },
  { name: "Databases", items: ["MariaDB / MySQL", "PostgreSQL", "SQL (migrations, indexes, transactions)"] },
  { name: "Frontend", items: ["Angular", "React Native", "HTML", "CSS", "Tailwind CSS"] },
  { name: "DevOps & Cloud", items: ["Docker", "Docker Compose", "Nginx", "GitHub Actions", "AWS (EC2)", "Azure", "Linux"] },
  { name: "Testing", items: ["Vitest", "Supertest", "Playwright"] },
];

export const certifications: Certification[] = [
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "[YEAR?]",
    verifyUrl: null,
  },
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    year: "[YEAR?]",
    verifyUrl: null,
  },
];
