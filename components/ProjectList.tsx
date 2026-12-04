"use client";

import { useState } from "react";
import { categories } from "@/data/projects";
import type { Category, Project } from "@/data/types";
import { T } from "./Placeholder";

type Filter = Category | "All";

export function ProjectList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const used = categories.filter((c) => projects.some((p) => p.categories.includes(c)));
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects by area" className="flex flex-wrap gap-2">
        {(["All", ...used] as Filter[]).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className="chip transition-colors aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-fg"
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-8 space-y-10">
        {shown.map((p) => (
          <li key={`${filter}-${p.slug}`} className="motion-safe:animate-[fade-up_300ms_ease-out]">
            <article aria-labelledby={`${p.slug}-title`} className="card rounded-xl border border-border bg-surface p-5 sm:p-6">
              <h3 id={`${p.slug}-title`} className="text-xl font-semibold">
                {p.title}
              </h3>
              {p.image && (
                // next/image adds nothing on a static export with unoptimized images.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading="lazy"
                  decoding="async"
                  className="mt-5 h-auto w-full rounded-lg border border-border"
                />
              )}
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="label">Problem</dt>
                  <dd className="mt-1">
                    <T>{p.problem}</T>
                  </dd>
                </div>
                <div>
                  <dt className="label">What I built</dt>
                  <dd className="mt-1">
                    <T>{p.built}</T>
                  </dd>
                </div>
                <div>
                  <dt className="label">Stack</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-2" aria-label={`${p.title} stack`}>
                      {p.stack.map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="label">Result</dt>
                  <dd className="mt-1">
                    <T>{p.result}</T>
                  </dd>
                </div>
              </dl>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="link">
                      {l.label}
                      <span className="sr-only"> for {p.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
