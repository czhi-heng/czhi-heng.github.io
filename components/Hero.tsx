import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="py-20 sm:py-28">
      <h1 id="hero-title" className="font-heading text-3xl font-semibold leading-tight [overflow-wrap:anywhere] tracking-tight sm:text-5xl">
        {profile.name}, <span className="text-muted">{profile.role.toLowerCase()} building {profile.building}.</span>
      </h1>
      <p className="mt-6 text-lg text-muted">
        Based in {profile.location} · NTU Computer Science, 2025
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        {profile.resume && (
          <a href={profile.resume} className="btn btn-primary" download>
            Download résumé (PDF)
          </a>
        )}
        <a href="#contact" className={profile.resume ? "btn btn-secondary" : "btn btn-primary"}>
          Contact me
        </a>
        <a href={profile.github} className="btn btn-secondary">
          GitHub
        </a>
      </div>
    </section>
  );
}
