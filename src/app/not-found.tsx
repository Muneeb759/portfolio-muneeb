import type { Metadata } from 'next';
import { TLink } from '@/lib/transition';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <p className="tag text-brass">404</p>
      <h1 className="display mt-4 text-[clamp(2.8rem,9vw,7rem)]">This door is locked.</h1>
      <p className="mt-6 max-w-[32rem] text-[1.08rem] text-white/60">The page you wanted isn’t here. The rest of the house is open.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <TLink href="/" className="btn-fill-light">
          Go home
          <span className="grid h-8 w-8 place-items-center rounded-full bg-coal text-white" aria-hidden>
            →
          </span>
        </TLink>
        <TLink href="/work/" className="btn-ghost-light">
          See all work
        </TLink>
      </div>
    </section>
  );
}
