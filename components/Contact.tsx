import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-lg">
        I&rsquo;m open to software engineering roles in Singapore. Email is the fastest way to reach me.
      </p>
      <ul className="mt-6 space-y-2">
        <li>
          Email:{" "}
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
        </li>
        <li>
          LinkedIn:{" "}
          <a href={profile.linkedin} className="link">
            linkedin.com/in/zhihengc
          </a>
        </li>
        <li>
          GitHub:{" "}
          <a href={profile.github} className="link">
            github.com/czhi-heng
          </a>
        </li>
      </ul>
    </Section>
  );
}
