import { useEffect, useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import photo from '../assets/muneeb.jpg';
import { profile } from '../data';
import { prefersReducedMotion } from '../hooks';

const verbs = ['see.', 'predict.', 'answer safely.', 'ship.'];

/** Boxes in % of the 4:5 frame, placed on the cropped portrait. */
const detections = [
  { label: 'ml_engineer', conf: '0.97', top: 13, left: 35, w: 37, h: 33, delay: 0.5, color: 'flood' },
  { label: 'software_developer', conf: '0.98', top: 45, left: 6, w: 88, h: 54, delay: 1.0, color: 'ink' },
  { label: 'researcher', conf: '0.91', top: 70, left: 50, w: 14, h: 8, delay: 1.5, color: 'signal' },
] as const;

function Typewriter() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(verbs[0].length);
      return;
    }
    const word = verbs[i];
    let t: number;
    if (!del && n < word.length) t = window.setTimeout(() => setN(n + 1), 70);
    else if (!del && n === word.length) t = window.setTimeout(() => setDel(true), 1600);
    else if (del && n > 0) t = window.setTimeout(() => setN(n - 1), 35);
    else {
      t = window.setTimeout(() => {
        setDel(false);
        setI((i + 1) % verbs.length);
      }, 200);
    }
    return () => clearTimeout(t);
  }, [i, n, del]);

  return (
    <span className="whitespace-nowrap text-flood">
      {verbs[i].slice(0, n)}
      <span className="caret ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] bg-flood" aria-hidden />
    </span>
  );
}

function Portrait() {
  return (
    <figure className="relative mx-auto w-full max-w-[420px] rotate-[1.2deg]">
      {/* tape */}
      <span className="absolute -top-3 left-8 z-20 h-7 w-24 -rotate-6 bg-[#E9DFC7]/90 shadow-sm" aria-hidden />
      <span className="absolute -right-3 top-10 z-20 h-7 w-20 rotate-[38deg] bg-[#E9DFC7]/90 shadow-sm" aria-hidden />

      <div className="sheet relative overflow-hidden p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#cfd3d6]">
          <img
            src={photo}
            alt="Portrait of Muhammad Muneeb in a navy suit"
            className="h-full w-full object-cover object-[50%_20%]"
            width={1024}
            height={725}
            fetchPriority="high"
          />
          {/* scan line */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-flood/15 to-transparent"
            style={{ animation: 'scan 1.6s cubic-bezier(.5,0,.5,1) 0.1s 1 both' }}
            aria-hidden
          />
          {detections.map((d) => (
            <div
              key={d.label}
              className="absolute"
              style={{ top: `${d.top}%`, left: `${d.left}%`, width: `${d.w}%`, height: `${d.h}%` }}
              aria-hidden
            >
              <div
                className={`h-full w-full border-2 ${
                  d.color === 'flood' ? 'border-flood' : d.color === 'signal' ? 'border-signal' : 'border-ink'
                }`}
                style={{
                  animation: `tag-in .45s ease-out ${d.delay}s both`,
                }}
              />
              <span
                className={`absolute -top-[22px] left-[-2px] whitespace-nowrap px-1.5 py-0.5 font-mono text-[10.5px] leading-none text-white ${
                  d.color === 'flood' ? 'bg-flood' : d.color === 'signal' ? 'bg-signal' : 'bg-ink'
                }`}
                style={{ animation: `tag-in .45s ease-out ${d.delay + 0.15}s both` }}
              >
                {d.label} {d.conf}
              </span>
            </div>
          ))}
        </div>
        <figcaption className="flex items-center justify-between px-1 pb-0.5 pt-3 font-mono text-[11px] text-graphite">
          <span>fig. 1 — subject, 3 detections</span>
          <span>yolo-ish v26</span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="page relative pb-20 pt-28 sm:pt-32 lg:pb-28">
      <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-rule bg-sheet px-3.5 py-1.5 text-[13px] text-graphite">
            <span className="live-dot h-2 w-2 rounded-full bg-[#22A05A]" aria-hidden />
            Software Developer @ gulfHR · open to ML &amp; CV roles
          </p>

          <h1 className="font-display text-[clamp(3.2rem,9.5vw,7.4rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">
            Muhammad
            <br />
            Muneeb
          </h1>

          <p className="mt-7 max-w-xl font-serif text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.12] text-ink">
            I build systems that <Typewriter />
          </p>

          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-graphite">
            Computer vision, geospatial ML and LLM apps that are safe to put in front of real users. CS graduate
            (Nov 2026) from Dawood University, based in Karachi, shipping HR software for clients across the Gulf.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-ink">
              See the systems <ArrowDownRight size={18} aria-hidden />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-line">
              <FileText size={17} aria-hidden /> Résumé
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-rule pt-6">
            {[
              ['2', 'papers accepted'],
              ['82.7%', 'F1, FloodSight'],
              ['AWS', 'Solutions Architect'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{v}</dd>
                <dd className="label mt-1 !normal-case !tracking-normal">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Portrait />
      </div>
    </section>
  );
}
