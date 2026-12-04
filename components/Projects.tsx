import { projects } from "@/data/projects";
import { ProjectList } from "./ProjectList";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ProjectList projects={projects} />
    </Section>
  );
}
