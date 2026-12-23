'use client';

import { TLink } from '@/lib/transition';
import { profile } from '@/lib/data';
import { caseStudyPath, projectLinks } from '@/lib/paths';
import { LocalTime } from './Nav';

const work = [
  ['Web Development', '/web-development/'],
  ['Computer Vision', '/computer-vision/'],
  ['AI/ML Research', '/ai-ml-research/'],
  ['Open Source', '/open-source/'],
];
const projects = projectLinks.map((p) => [p.name, caseStudyPath(p.slug)]);
const navigate = [
  ['Home', '/'],
  ['All work', '/work/'],
  ['Writing', '/writing/'],
  ['My Story', '/my-story/'],
  ['Contact', '/contact/'],
];

export default function Footer() {
  return (
    <footer className="bg-coal text-white">
      <div className="page border-t border-white/10 pb-10 pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_1.1fr]">
          <div>
            <p className="text-2xl font-extrabold tracking-tight">
              Muneeb<span className="text-brass">.</span>
            </p>
            <p className="mt-3 max-w-xs text-[15px] text-white/55">
              Software developer and ML engineer in Karachi. Building products, research and the odd door.
            </p>
            <div className="mt-5 flex gap-4 text-[14px] text-white/70">
              <a href={`mailto:${profile.email}`} className="hover:text-white">
                Email
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">
                GitHub
              </a>
            </div>
          </div>
          <nav aria-label="Work">
            <h2 className="tag mb-4 text-white/55">Work</h2>
            <ul className="space-y-2 text-[15px]">
              {work.map(([l, h]) => (
                <li key={h}>
                  <TLink href={h} className="text-white/75 hover:text-white">
                    {l}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Projects">
            <h2 className="tag mb-4 text-white/55">Projects</h2>
            <ul className="space-y-2 text-[15px]">
              {projects.map(([l, h]) => (
                <li key={h}>
                  <TLink href={h} className="text-white/75 hover:text-white">
                    {l}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Navigate">
            <h2 className="tag mb-4 text-white/55">Navigate</h2>
            <ul className="space-y-2 text-[15px]">
              {navigate.map(([l, h]) => (
                <li key={h}>
                  <TLink href={h} className="text-white/75 hover:text-white">
                    {l}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="tag mb-4 text-white/55">Status</h2>
            <ul className="space-y-2 text-[15px] text-white/75">
              <li className="flex items-center gap-2">
                <span className="live-dot h-2 w-2 rounded-full bg-live" aria-hidden /> Open to new work
              </li>
              <li>Remote-first, worldwide</li>
              <li>
                <LocalTime withDate={false} />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Muhammad Muneeb. Designed and built by Muneeb.</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-left hover:text-white">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
