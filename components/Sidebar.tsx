import { profile } from "@/data/profile";
import { SectionNav } from "./SectionNav";

/** Left column on wide screens (sticky), top block on small screens. */
export function Sidebar() {
  return (
    <header className="pt-16 pb-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-20">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-4xl xl:text-5xl">{profile.name}</h1>
        <p className="mt-3 text-lg font-medium sm:text-xl">{profile.role}</p>
        <p className="mt-4 max-w-sm text-muted">
          Building {profile.building}.
        </p>
        <p className="mt-2 text-sm text-muted">{profile.location} · NTU Computer Science, 2025</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {profile.resume && (
            <a href={profile.resume} className="btn btn-primary" download>
              Download résumé (PDF)
            </a>
          )}
          <a href="#contact" className={profile.resume ? "btn btn-secondary" : "btn btn-primary"}>
            Contact me
          </a>
        </div>

        <div className="mt-12">
          <SectionNav />
        </div>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Profiles">
        <li>
          <a href={profile.github} className="link">
            GitHub
          </a>
        </li>
        <li>
          <a href={profile.linkedin} className="link">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className="link">
            Email
          </a>
        </li>
      </ul>
    </header>
  );
}
