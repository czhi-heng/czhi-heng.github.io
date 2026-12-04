import { certifications, skills } from "@/data/skills";
import { T } from "./Placeholder";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills & certifications">
      <dl className="grid gap-6 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.name}>
            <dt className="label">{g.name}</dt>
            <dd className="mt-1">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-12 font-heading text-lg font-semibold">Certifications</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.name} className="rounded-xl border border-border bg-surface p-5">
            <p className="font-medium">{c.name}</p>
            <p className="mt-1 text-sm text-muted">
              {c.issuer} · <T>{c.year}</T>
            </p>
            <p className="mt-3 text-sm">
              {c.verifyUrl ? (
                <a href={c.verifyUrl} className="link">
                  Verify credential<span className="sr-only">: {c.name}</span>
                </a>
              ) : (
                <T>[VERIFY LINK?]</T>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
