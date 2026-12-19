'use client';

import { profile } from '@/lib/data';
import { TLink, useTransition } from '@/lib/transition';
import MaskText, { Enter } from './MaskText';

/** Closing call to action, used at the bottom of most pages. */
export default function CTA({ title = ['Got something', 'worth building?'] }: { title?: string[] }) {
  const { openHire } = useTransition();
  return (
    <section className="relative overflow-hidden bg-coal py-28 text-white sm:py-40" aria-labelledby="cta-title">
      <div className="page">
        <p className="tag text-brass">Next step</p>
        <MaskText as="h2" id="cta-title" className="display mt-5 text-[clamp(2.6rem,8vw,6.6rem)]" lines={title} slow />
        <Enter as="p" className="mt-7 max-w-[34rem] text-[1.05rem] text-white/60" delay={200}>
          Tell me what you need in five quick questions, or just email me. I read every message myself.
        </Enter>
        <Enter className="mt-10 flex flex-wrap items-center gap-3" delay={300}>
          <button type="button" onClick={openHire} className="btn-fill-light">
            Hire me
            <span className="grid h-8 w-8 place-items-center rounded-full bg-coal text-white" aria-hidden>
              →
            </span>
          </button>
          <a href={`mailto:${profile.email}`} className="btn-ghost-light">
            Email me
          </a>
          <TLink href="/my-story/" className="px-4 py-3 text-[15px] text-white/60 underline-offset-4 hover:text-white hover:underline">
            Or read my story
          </TLink>
        </Enter>
      </div>
    </section>
  );
}
