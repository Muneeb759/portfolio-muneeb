'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useTransition } from '@/lib/transition';
import { hireSteps, profile } from '@/lib/data';

type Answers = {
  type: string;
  budget: string;
  timeline: string;
  about: string;
  name: string;
  email: string;
  phone: string;
  company: string;
};
const empty: Answers = { type: '', budget: '', timeline: '', about: '', name: '', email: '', phone: '', company: '' };
const TOTAL = 5;

const field =
  'w-full rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3 text-[15px] text-white placeholder:text-white/45 outline-none transition-colors focus:border-brass/70';

function Pills({ legend, name, options, value, onPick }: { legend: string; name: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-5 text-[1.35rem] font-bold tracking-tight">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onPick(o)} className="peer sr-only" />
            <span className="inline-flex rounded-full border border-white/15 px-4 py-2.5 text-[14px] text-white/80 transition-colors hover:border-white/40 peer-checked:border-white peer-checked:bg-white peer-checked:text-coal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function HireModal() {
  const { hireOpen, closeHire } = useTransition();
  const [shown, setShown] = useState(false); // drives the open/close transitions
  const [step, setStep] = useState(0);
  const [slide, setSlide] = useState<{ from: number; dir: 1 | -1 } | null>(null);
  const [progress, setProgress] = useState(20);
  const [a, setA] = useState<Answers>(empty);
  const [gate, setGate] = useState<'off' | 'in' | 'out'>('off');
  const [send, setSend] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const panel = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  // open: mount, then flip `shown` on the next frame so the CSS transitions run
  useEffect(() => {
    if (hireOpen) {
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      document.documentElement.style.overflow = 'hidden';
      return () => cancelAnimationFrame(id);
    }
  }, [hireOpen]);

  const close = () => {
    setShown(false);
    later(() => {
      closeHire();
      document.documentElement.style.overflow = '';
      setStep(0);
      setProgress(20);
      setA(empty);
      setGate('off');
      setSend('idle');
      setSlide(null);
    }, 300);
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // focus into the dialog, Escape to close, keep Tab inside
  useEffect(() => {
    if (!shown) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>('input, textarea, button')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (gate === 'in') dismissGate();
        else close();
      }
      if (e.key === 'Tab' && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>('button, input, textarea, a[href]')].filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, gate]);

  /** Move between steps: the progress bar leads by 50ms, then both steps slide at once. */
  const goTo = (next: number) => {
    if (next === step || slide) return;
    const dir = next > step ? 1 : -1;
    setProgress((next + 1) * (100 / TOTAL));
    later(() => {
      setSlide({ from: step, dir });
      setStep(next);
      later(() => setSlide(null), 300);
    }, 50);
  };

  const pick = (key: 'type' | 'budget' | 'timeline', v: string) => {
    setA((s) => ({ ...s, [key]: v }));
    if (key === 'budget' && v === '< $500') {
      setGate('in');
      return;
    }
    later(() => goTo(step + 1), 180);
  };

  function dismissGate(then?: () => void) {
    setGate('out');
    later(() => {
      setGate('off');
      then?.();
    }, 150);
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSend('sending');
    const message = [
      `Project type: ${a.type}`,
      `Budget: ${a.budget}`,
      `Timeline: ${a.timeline}`,
      `Phone: ${a.phone || '—'}`,
      `Company / website: ${a.company || '—'}`,
      '',
      a.about,
    ].join('\n');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      // Keys match the EmailJS template variables: {{from_name}}, {{user_email}}, {{message}}, {{reply_to}}.
      await emailjs.send(
        'service_reucq2c',
        'template_eg3174s',
        { from_name: a.name, user_email: a.email, reply_to: a.email, message },
        { publicKey: 'vGjfltx0_qwbg_xCc' },
      );
      setSend('sent');
    } catch {
      setSend('error');
    }
  };

  if (!hireOpen) return null;

  const canNext = [a.type, a.budget, a.timeline, a.about.trim()][step];

  const renderStep = (i: number): ReactNode => {
    switch (i) {
      case 0:
        return <Pills legend="What type of project?" name="type" options={hireSteps.type} value={a.type} onPick={(v) => pick('type', v)} />;
      case 1:
        return <Pills legend="What’s your budget?" name="budget" options={hireSteps.budget} value={a.budget} onPick={(v) => pick('budget', v)} />;
      case 2:
        return <Pills legend="What’s your timeline?" name="timeline" options={hireSteps.timeline} value={a.timeline} onPick={(v) => pick('timeline', v)} />;
      case 3:
        return (
          <label className="block">
            <span className="mb-5 block text-[1.35rem] font-bold tracking-tight">Describe it briefly</span>
            <textarea
              rows={6}
              value={a.about}
              onChange={(e) => setA((s) => ({ ...s, about: e.target.value }))}
              placeholder="What should it do, who is it for, and what exists already?"
              className={`${field} resize-none`}
            />
          </label>
        );
      default:
        return (
          <div>
            <p className="mb-5 text-[1.35rem] font-bold tracking-tight">How do I reach you?</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ['name', 'Name', 'text', 'name', true],
                  ['email', 'Work email', 'email', 'email', true],
                  ['phone', 'Phone', 'tel', 'tel', false],
                  ['company', 'Company / website (optional)', 'text', 'organization', false],
                ] as const
              ).map(([k, label, type, ac, req]) => (
                <label key={k} className="block">
                  <span className="mb-1.5 block text-[12px] text-white/60">{label}</span>
                  <input
                    type={type}
                    required={req}
                    autoComplete={ac}
                    value={a[k]}
                    onChange={(e) => setA((s) => ({ ...s, [k]: e.target.value }))}
                    className={field}
                  />
                </label>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[90]" role="presentation">
      {/* backdrop: dark + blur, both fading in */}
      <div
        className="absolute inset-0"
        onClick={close}
        style={{
          backgroundColor: shown ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0)',
          backdropFilter: shown ? 'blur(14px)' : 'blur(0px)',
          WebkitBackdropFilter: shown ? 'blur(14px)' : 'blur(0px)',
          transition: shown ? 'background-color 400ms ease, backdrop-filter 400ms ease' : 'background-color 300ms ease-in, backdrop-filter 300ms ease-in',
        }}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3">
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hire-title"
          className="pointer-events-auto relative flex max-h-[90vh] w-[480px] max-w-full flex-col overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#1c1c1c] text-white"
          style={{
            transform: shown ? 'translateY(0)' : 'translateY(100%)',
            opacity: shown ? 1 : 0,
            transition: shown
              ? 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease'
              : 'transform 300ms ease-in, opacity 300ms ease-in',
          }}
        >
          {/* header: never animates between steps */}
          <div className="px-7 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-white/55">« Hire me</span>
              <button type="button" onClick={close} className="rounded-full px-2 py-1 text-[13px] text-white/60 hover:text-white" aria-label="Close">
                × Close
              </button>
            </div>
            <h2 id="hire-title" className="mt-3 text-[1.9rem] font-extrabold leading-tight tracking-tight">
              Tell me what you need built.
            </h2>
            <p className="mt-1 text-[15px] text-white/50">Five quick questions.</p>
            {send !== 'sent' && (
              <div className="mt-5 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-sm bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Progress">
                  <div className="h-full rounded-sm bg-white" style={{ width: `${progress}%`, transition: 'width 300ms ease-out' }} />
                </div>
                <span className="text-[12px] tabular-nums text-white/50">
                  {Math.round(progress / (100 / TOTAL))} of {TOTAL}
                </span>
              </div>
            )}
          </div>

          <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-7 py-7">
              {send === 'sent' ? (
                <div className="enter is-in">
                  <p className="text-[1.35rem] font-bold">Thanks{a.name ? `, ${a.name.split(' ')[0]}` : ''}.</p>
                  <p className="mt-2 text-white/60">Your brief is on its way. I read every message myself and will reply by email.</p>
                </div>
              ) : (
                <div className="stack">
                  {slide && (
                    <div key={`out-${slide.from}`} className={`step-out-${slide.dir}`} aria-hidden>
                      {renderStep(slide.from)}
                    </div>
                  )}
                  <div key={`in-${step}`} className={slide ? `step-in-${slide.dir}` : ''}>
                    {renderStep(step)}
                  </div>
                </div>
              )}
              {send === 'error' && (
                <p className="mt-4 text-[14px] text-[#FF9C75]" role="alert">
                  That didn’t send. Please email me at{' '}
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-7 py-4">
              {send === 'sent' ? (
                <button type="button" onClick={close} className="btn-fill-light ml-auto !py-2.5 !pr-6">
                  Close
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    disabled={step === 0}
                    className="rounded-full px-3 py-2 text-[14px] text-white/60 transition-opacity hover:text-white disabled:opacity-0"
                  >
                    ← Back
                  </button>
                  {step < TOTAL - 1 ? (
                    <button
                      type="button"
                      onClick={() => goTo(step + 1)}
                      disabled={!canNext}
                      className="btn-fill-light !py-2.5 !pr-6 disabled:pointer-events-none disabled:opacity-40"
                    >
                      Next →
                    </button>
                  ) : (
                    <button type="submit" disabled={send === 'sending'} className="btn-fill-light !py-2.5 !pr-6 disabled:opacity-60">
                      {send === 'sending' ? 'Sending…' : 'Send brief →'}
                    </button>
                  )}
                </>
              )}
            </div>
          </form>

          {/* budget gate: sits on top of this panel only */}
          {gate !== 'off' && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 p-6">
              <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="gate-title"
                aria-describedby="gate-text"
                className="w-full rounded-2xl border border-white/10 bg-[#262626] p-6 shadow-2xl"
                style={{
                  animation: gate === 'in' ? 'gate-in 200ms ease-out forwards' : 'gate-out 150ms ease-in forwards',
                }}
              >
                <h3 id="gate-title" className="text-[1.3rem] font-bold">
                  My projects start at $500
                </h3>
                <p id="gate-text" className="mt-2 text-[15px] text-white/60">
                  Below that I can’t give a project the time it needs. If your budget can stretch, change your answer; otherwise
                  thanks for thinking of me.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    autoFocus
                    onClick={() =>
                      dismissGate(() => {
                        setA((s) => ({ ...s, budget: '' }));
                      })
                    }
                    className="btn-fill-light !py-2.5 !pr-6"
                  >
                    Change my answer
                  </button>
                  <button type="button" onClick={() => dismissGate(close)} className="btn-ghost-light !py-2.5">
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
