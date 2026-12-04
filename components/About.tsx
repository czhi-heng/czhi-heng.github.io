import { profile } from "@/data/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-lg leading-relaxed">
        {profile.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
