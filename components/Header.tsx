import { profile } from "@/data/profile";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="font-heading font-semibold">
          {profile.name}
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-4 text-sm sm:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
