import type { ReactNode } from 'react';
import type { Block } from '@/lib/articles';

/** Turns `code` and [text](url) in an article's text into elements. */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('`')) {
      return (
        <code key={i} className="break-words rounded-[5px] bg-fg/[0.07] px-1.5 py-0.5 font-mono text-[0.88em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <a key={i} href={link[2]} className="underline underline-offset-4 hover:text-accent">
        {link[1]}
      </a>
    ) : (
      part
    );
  });
}

/** The body of an article section: paragraphs, lists and code. */
export default function Prose({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    if (typeof b === 'string') {
      return (
        <p key={i} className="mt-4 text-[1.05rem] leading-relaxed text-fg/80">
          {inline(b)}
        </p>
      );
    }
    if ('list' in b) {
      return (
        <ul key={i} className="mt-4 space-y-2.5 text-[1.05rem] text-fg/80">
          {b.list.map((l) => (
            <li key={l} className="flex gap-3">
              <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden />
              <span>{inline(l)}</span>
            </li>
          ))}
        </ul>
      );
    }
    return (
      // tabIndex lets keyboard users scroll long lines
      <pre key={i} tabIndex={0} className="mt-5 overflow-x-auto rounded-[14px] bg-coal p-5 font-mono text-[13.5px] leading-relaxed text-[#ede9e0] dark:border dark:border-fg/10">
        <code>{b.code}</code>
      </pre>
    );
  });
}
