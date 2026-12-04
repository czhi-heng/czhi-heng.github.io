import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { MobileNav } from "@/components/SectionNav";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12">
      <Sidebar />
      <MobileNav />
      <div>
        <main id="main">
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <footer className="border-t border-border py-8 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name} ·{" "}
          <a href="https://github.com/czhi-heng/czhi-heng.github.io" className="link">
            Source code for this site
          </a>
        </footer>
      </div>
    </div>
  );
}
