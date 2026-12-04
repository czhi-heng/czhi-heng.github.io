import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 py-10 first:pt-4 lg:scroll-mt-12 lg:py-12 lg:first:pt-20">
      <h2 id={`${id}-title`} className="text-sm font-semibold uppercase tracking-widest text-accent">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
