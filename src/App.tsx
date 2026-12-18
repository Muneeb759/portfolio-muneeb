import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import TrainingLog from './components/TrainingLog';
import Research from './components/Research';
import Stack from './components/Stack';
import Contact from './components/Contact';
import { useRevealAll } from './hooks';

export default function App() {
  useRevealAll();
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to projects
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <TrainingLog />
        <Research />
        <Stack />
        <Contact />
      </main>
      <footer className="page flex flex-col gap-2 py-8 font-mono text-[12px] text-graphite sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Muhammad Muneeb · Karachi</span>
        <span>Built with React, TypeScript &amp; Tailwind · no templates were harmed</span>
      </footer>
    </>
  );
}
