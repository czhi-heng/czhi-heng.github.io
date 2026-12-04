import { education, experience } from "@/data/experience";
import { T } from "./Placeholder";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-10 border-l border-border pl-6">
        {experience.map((e) => (
          <li key={`${e.org}-${e.start}`} className="relative">
            <span aria-hidden="true" className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <p className="text-sm text-muted">
              <T>{e.start}</T> – <T>{e.end}</T>
            </p>
            <h3 className="mt-1 font-heading text-lg font-semibold">
              <T>{e.role}</T> · <T>{e.org}</T>
            </h3>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {e.points.map((pt) => (
                <li key={pt}>
                  <T>{pt}</T>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              <T>{e.stack.join(" · ")}</T>
            </p>
          </li>
        ))}
        {education.map((ed) => (
          <li key={ed.school} className="relative">
            <span aria-hidden="true" className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background" />
            <p className="text-sm text-muted">Graduated {ed.graduated}</p>
            <h3 className="mt-1 font-heading text-lg font-semibold">{ed.school}</h3>
            <p className="mt-1">
              <T>{ed.degree}</T>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
