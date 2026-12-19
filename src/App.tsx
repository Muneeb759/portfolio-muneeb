import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Research from './components/Research';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import { profile } from './data';
import { useRevealAll } from './hooks';

export default function App() {
  useRevealAll();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Research />
        <Credentials />
        <Contact />
      </main>
      <footer className="page flex flex-col gap-3 py-8 font-mono text-[12px] text-graphite sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Muhammad Muneeb · Karachi</span>
        <nav aria-label="Elsewhere" className="flex gap-5">
          <a href={`mailto:${profile.email}`} className="hover:text-ink">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink">
            GitHub
          </a>
        </nav>
      </footer>
    </>
  );
}
