import { articles } from '@/lib/articles';
import { articlePath } from '@/lib/paths';
import { TLink } from '@/lib/transition';
import MaskText from '../MaskText';

/** Plain list of articles on the home page. */
export default function LatestWriting() {
  return (
    <section className="page pt-28 sm:pt-36" aria-labelledby="writing-title">
      <p className="tag text-accent">Writing</p>
      <MaskText as="h2" id="writing-title" className="display mt-4 text-[clamp(2.2rem,5.5vw,4.4rem)]" lines={['How it was built,', 'mistakes included.']} />
      <ul className="mt-10 divide-y divide-fg/10 border-y border-fg/15">
        {articles.map((a) => (
          <li key={a.slug}>
            <TLink href={articlePath(a.slug)} className="group grid gap-1 py-6 lg:grid-cols-[1fr_1.1fr] lg:items-baseline lg:gap-10">
              <h3 className="text-[1.2rem] font-semibold leading-snug group-hover:text-accent">{a.h1.join(' ')}</h3>
              <span className="text-[15px] text-muted">{a.description}</span>
            </TLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
