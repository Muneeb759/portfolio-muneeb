import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { profile } from '../data';

// The contact block stays dark in both themes, so it uses fixed colours rather than the theme ones.
const field =
  'w-full rounded-xl border border-white/20 bg-white/[0.05] px-4 py-3 text-[15px] text-[#F3EFE6] placeholder:text-white/40 outline-none transition-colors focus:border-[#8EA0FF] focus:bg-white/[0.08]';
const fieldLabel = 'mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-white/70';

const links = [
  ['LinkedIn', profile.linkedin],
  ['GitHub', profile.github],
  ['Résumé', profile.resume],
] as const;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    setState('sending');
    try {
      // loaded only when someone sends a message, to keep it out of the first page load
      const { default: emailjs } = await import('@emailjs/browser');
      // Keys must match the variables in EmailJS template template_eg3174s:
      // {{from_name}}, {{user_email}}, {{message}}. reply_to is for the template's Reply To field.
      await emailjs.send(
        'service_reucq2c',
        'template_eg3174s',
        { from_name: name, user_email: email, message, reply_to: email },
        { publicKey: 'vGjfltx0_qwbg_xCc' },
      );
      setState('sent');
      formRef.current.reset();
    } catch {
      setState('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="rounded-[28px] bg-night py-20 text-[#F3EFE6] dark:border dark:border-white/10 sm:py-28">
        <div className="page grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 [&>*]:min-w-0">
          <div>
            <p className="mb-6 inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-white/70">
              <span className="live-dot h-2 w-2 rounded-full bg-[#22A05A]" aria-hidden />
              Open to new work
            </p>
            <h2
              id="contact-title"
              className="font-display text-[clamp(2.8rem,7vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.04em]"
            >
              Have a model
              <br />
              to ship?
              <br />
              <span className="font-serif font-normal italic text-white/60">Let&apos;s build it.</span>
            </h2>
            <p className="mt-8 max-w-md text-[17px] leading-relaxed text-white/70">
              Computer vision, ML pipelines, LLM features that don&apos;t leak data, or the SQL underneath it all. I usually
              reply within a day.
            </p>

            <div className="mt-10 flex w-full max-w-md items-stretch gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-white/20 px-5 py-4 transition-colors hover:border-white/50"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F3EFE6] text-[#16140F]" aria-hidden>
                  <Mail size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">Email me</span>
                  {/* let a narrow screen wrap the address at the @, not mid-word */}
                  <span className="mt-0.5 block text-[16px] [overflow-wrap:anywhere] sm:text-[17px]">
                    {profile.email.split('@')[0]}
                    <wbr />@{profile.email.split('@')[1]}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={copy}
                className="grid w-14 shrink-0 place-items-center rounded-2xl border border-white/20 transition-colors hover:border-white/50"
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <Check size={18} aria-hidden /> : <Copy size={17} aria-hidden />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied' : ''}
              </span>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              {links.map(([l, h]) => (
                <li key={l}>
                  <a
                    href={h}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {l}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form ref={formRef} onSubmit={submit} className="space-y-4 lg:pt-14" aria-labelledby="form-title">
            <h3 id="form-title" className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
              Or leave a note
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={fieldLabel}>Name</span>
                <input name="name" required placeholder="Your name" autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className={fieldLabel}>Email</span>
                <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" className={field} />
              </label>
            </div>
            <label className="block">
              <span className={fieldLabel}>Message</span>
              <textarea name="message" required rows={6} placeholder="What are you building?" className={`${field} resize-none`} />
            </label>
            <button
              type="submit"
              disabled={state === 'sending'}
              className="btn w-full justify-center bg-[#F3EFE6] text-[#16140F] hover:bg-[#8EA0FF] disabled:opacity-60"
            >
              {state === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} aria-hidden />
            </button>
            <p className="min-h-[1.5em] text-[14px]" aria-live="polite">
              {state === 'sent' && <span className="text-[#7BD8A4]">Thanks — your message is on its way.</span>}
              {state === 'error' && (
                <span className="text-[#FF9C75]">That didn&apos;t send. Please email me directly instead.</span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
