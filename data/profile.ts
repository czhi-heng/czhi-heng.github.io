import type { Profile } from "./types";

export const profile: Profile = {
  name: "Zhi Heng Cheung",
  role: "Software Engineer",
  building: "backend services, the web apps on top of them, and the CI/CD that ships them",
  summary: [
    "I graduated in Computer Science from NTU in 2025 and work as a software engineer in Singapore.",
    "Most of my work sits on the backend: REST APIs in TypeScript and Node.js, hand-written SQL on MariaDB and MySQL, and Docker-based deployments with GitHub Actions. I also build the frontends that use those APIs, mostly in Angular.",
    "I'm looking for software engineering roles in backend, full-stack or DevOps.",
  ],
  location: "Singapore",
  email: "zhihengcheung@gmail.com",
  linkedin: "https://www.linkedin.com/in/zhihengc/",
  github: "https://github.com/czhi-heng",
  resume: null, // TODO: add public/resume.pdf, then set to "/resume.pdf"
};
