import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "jobtrail",
    title: "JobTrail: job application tracker with skill-gap analysis",
    categories: ["Backend", "Frontend", "DevOps"],
    problem:
      "When applying to several roles at once, a spreadsheet showed where each application stood, but not which skills to study next.",
    built:
      "A Kanban tracker that detects skills in a pasted job description, compares them with my self-ratings, and ranks gaps across all applications (demand × uncertainty). It has a REST API with JWT auth and rotating refresh tokens, GitHub sign-in, transactional drag-and-drop ordering in SQL, and OpenAPI docs.",
    stack: [
      "Angular 22",
      "Node.js 22",
      "Express 5",
      "TypeScript",
      "MariaDB 11",
      "Docker Compose",
      "Nginx",
      "GitHub Actions",
      "Vitest",
      "Playwright",
    ],
    result:
      "CI enforces ≥ 80% backend line coverage and runs an end-to-end Playwright journey against the full Docker stack on every push. [METRIC?]",
    links: [
      { label: "Source code", href: "https://github.com/czhi-heng/jobtrail" },
      {
        label: "40-second demo video",
        href: "https://github.com/czhi-heng/jobtrail/blob/main/docs/demo/jobtrail-demo.mp4",
      },
    ],
    image: {
      src: "/projects/jobtrail-radar.png",
      alt: "JobTrail Skill Radar: CI/CD, Agile and AWS ranked as the top three skills to study, with demand across four saved applications next to self-rated confidence",
      width: 1400,
      height: 900,
    },
  },
  {
    slug: "pear",
    title: "PEAR: React Native migration (NTU team project)",
    categories: ["Frontend", "Mobile"],
    problem: "[PROBLEM?]",
    built: "[YOUR CONTRIBUTION?]",
    stack: ["React Native", "Expo"],
    result: "[METRIC?]",
    links: [{ label: "Source code", href: "https://github.com/ntu-pear/PEAR_ReactNativeExpo" }],
  },
];

export const categories = ["Backend", "Frontend", "DevOps", "Mobile"] as const;
