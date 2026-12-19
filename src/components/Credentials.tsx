import { ArrowUpRight, BadgeCheck, GraduationCap } from 'lucide-react';
import { certifications, education, profile } from '../data';

/** Education and certifications: two sections, side by side on large screens. */
export default function Credentials() {
  return (
    <div className="page grid gap-20 py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-32">
      <section id="education" aria-labelledby="education-title" className="reveal">
        <p className="label mb-4">§ 05 — Education</p>
        <h2 id="education-title" className="sub-title mb-8">
          Education
        </h2>
        <article className="sheet p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flood/10 text-flood" aria-hidden>
              <GraduationCap size={21} />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight">{education.degree}</h3>
              <p className="mt-1 font-serif text-xl italic leading-snug text-graphite">{education.school}</p>
              <p className="mt-3 font-mono text-[13px] text-ink">
                {education.period} · {education.place}
              </p>
            </div>
          </div>
          <ul className="mt-6 space-y-2.5 border-t border-dashed border-rule pt-5">
            {[education.note, education.project].map((t) => (
              <li key={t} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/85">
                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-ink/40" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section id="certifications" aria-labelledby="certifications-title" className="reveal">
        <p className="label mb-4">§ 06 — Certifications</p>
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="certifications-title" className="sub-title">
            Certifications
          </h2>
          <a
            href={profile.credly}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[13px] text-flood hover:underline"
          >
            Verify on Credly <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.name} className="sheet lift flex items-start gap-3 !rounded-2xl p-5">
              <BadgeCheck size={20} className="mt-0.5 shrink-0 text-flood" aria-hidden />
              <div>
                <div className="text-[15.5px] font-medium leading-snug">{c.name}</div>
                <div className="mt-1 font-mono text-[12px] text-graphite">{c.issuer}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
