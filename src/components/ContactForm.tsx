'use client';

import { useRef, useState, type FormEvent } from 'react';
import { profile } from '@/lib/data';
import { useTransition } from '@/lib/transition';
import { LocalTime } from './Nav';
import MaskText, { Enter } from './MaskText';

const field =
  'w-full rounded-lg border border-fg/10 bg-fg/[0.05] px-4 py-3 text-[15px] text-fg placeholder:text-subtle outline-none transition-colors focus:border-accent/70';

export default function ContactForm() {
  const { openHire } = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    const data = new FormData(form.current);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    setState('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      // Keys match the EmailJS template variables: {{from_name}}, {{user_email}}, {{message}}, {{reply_to}}.
      await emailjs.send('service_reucq2c', 'template_eg3174s', { from_name: name, user_email: email, message, reply_to: email }, { publicKey: 'vGjfltx0_qwbg_xCc' });
      setState('sent');
      form.current.reset();
    } catch {
      setState('error');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Credly badges', href: profile.credly },
    { label: 'Résumé (PDF)', href: profile.resume },
  ];

  return (
    <section className="page grid gap-16 pb-28 pt-32 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div className="min-w-0">
        <p className="tag flex items-center gap-2 text-subtle">
          <span className="live-dot h-2 w-2 rounded-full bg-live" aria-hidden />
          Open to new work · <LocalTime withDate={false} />
        </p>
        <MaskText as="h1" now slow className="display mt-5 text-[clamp(3rem,9vw,7rem)]" lines={['Let’s talk.']} />
        <Enter as="p" className="mt-6 max-w-[32rem] text-[1.08rem] text-muted" delay={250}>
          A product to build, a role to fill, or a question about my research. Write a few lines and I’ll reply by email.
        </Enter>

        <Enter className="mt-10" delay={350}>
          <p className="tag text-subtle">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="text-[clamp(1.2rem,2.6vw,1.7rem)] font-semibold [overflow-wrap:anywhere] hover:text-accent">
              muneebameer2004
              <wbr />
              @gmail.com
            </a>
            <button type="button" onClick={copy} className="chip hover:bg-fg/15" aria-live="polite">
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:max-w-[26rem]">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-fg/10 px-4 py-3 text-[14px] transition-colors hover:border-fg/30 hover:bg-fg/[0.04]">
                  {l.label}
                  <span aria-hidden className="text-subtle">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Enter>
      </div>

      <Enter className="min-w-0" delay={200}>
        <form ref={form} onSubmit={submit} className="rounded-[20px] border border-fg/[0.08] bg-surface p-6 sm:p-8">
          <h2 className="text-[1.4rem] font-bold">Send a message</h2>
          <p className="mt-1 text-[14px] text-subtle">
            Hiring me for a project?{' '}
            <button type="button" onClick={openHire} className="text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-fg">
              Use the five-question brief
            </button>{' '}
            instead.
          </p>
          <div className="mt-6 grid gap-4">
            <label className="block">
              <span className="mb-1.5 block text-[12px] text-muted">Name</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] text-muted">Email</span>
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] text-muted">Message</span>
              <textarea name="message" required rows={6} className={`${field} resize-none`} />
            </label>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={state === 'sending'} className="btn-solid disabled:opacity-60">
              {state === 'sending' ? 'Sending…' : 'Send message'}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-canvas text-fg" aria-hidden>
                →
              </span>
            </button>
            <p className="text-[14px]" role="status">
              {state === 'sent' && <span className="text-success">Thanks, it’s on its way.</span>}
              {state === 'error' && (
                <span className="text-danger">
                  That didn’t send. Please email{' '}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </Enter>
    </section>
  );
}
