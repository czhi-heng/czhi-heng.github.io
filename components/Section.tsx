import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-border py-16">
      <h2 id={`${id}-title`} className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
