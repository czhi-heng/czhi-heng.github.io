import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto w-full max-w-3xl px-6">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="mx-auto w-full max-w-3xl border-t border-border px-6 py-8 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name} ·{" "}
        <a href="https://github.com/czhi-heng/czhi-heng.github.io" className="link">
          Source code for this site
        </a>
      </footer>
    </>
  );
}
