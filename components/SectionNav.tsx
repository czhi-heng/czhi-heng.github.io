"use client";

import { sections } from "@/data/nav";
import { useActiveSection } from "./useActiveSection";

const ids = sections.map((s) => s.id);

/** Vertical menu for wide screens: a rail with the current section highlighted. */
export function SectionNav() {
  const active = useActiveSection(ids);
  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="space-y-1">
        {sections.map((s) => {
          const current = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={current ? "location" : undefined}
                className={`block border-l-2 py-1.5 text-sm transition-all duration-200 ${
                  current
                    ? "border-accent pl-5 font-semibold text-foreground"
                    : "border-border pl-4 text-muted hover:border-muted hover:pl-5 hover:text-foreground"
                }`}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Horizontal sticky menu for phones and tablets, with the current section underlined. */
export function MobileNav() {
  const active = useActiveSection(ids);
  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-10 -mx-6 border-b border-border bg-background/90 px-6 backdrop-blur lg:hidden"
    >
      <ul className="flex gap-5 overflow-x-auto text-sm">
        {sections.map((s) => {
          const current = active === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={current ? "location" : undefined}
                className={`block border-b-2 py-3 transition-colors ${
                  current ? "border-accent font-semibold text-foreground" : "border-transparent text-muted"
                }`}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
