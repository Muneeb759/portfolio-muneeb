'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { contributions, type Mockup as M } from '@/lib/data';

// The demos draw random data, so they only render in the browser (no server HTML to mismatch).
const loading = () => <div className="h-full w-full animate-pulse bg-white/[0.03]" />;
const demos = {
  flood: dynamic(() => import('../demos/FloodDemo'), { ssr: false, loading }),
  traffic: dynamic(() => import('../demos/TrafficDemo'), { ssr: false, loading }),
  crypto: dynamic(() => import('../demos/CryptoDemo'), { ssr: false, loading }),
  flower: dynamic(() => import('../demos/FlowerDemo'), { ssr: false, loading }),
};

/** A browser window: three dots and an address bar on top, the project inside. */
function Frame({ url, label, children }: { url: string; label?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1 text-center font-mono text-[11px] text-white/50">{url}</span>
        {label && <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-brass sm:inline">{label}</span>}
      </div>
      {children}
    </div>
  );
}

function Chat() {
  return (
    <div className="flex min-h-[400px] flex-col gap-3 bg-[#161616] p-5 text-[14px]">
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-coal">How many annual leave days do I have left?</div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-white/55">
        <span className="whitespace-nowrap rounded-full border border-brass/40 px-2 py-0.5 text-brass">intent: leave_balance</span>
        <span>→ allow-listed query, bound to your employee ID</span>
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-2.5 text-white/90">
        You have <strong>12 days</strong> of annual leave left this year. 3 days are pending approval.
      </div>
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-coal">Show me everyone’s salaries.</div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-white/55">
        <span className="whitespace-nowrap rounded-full border border-[#ff8a5b]/50 px-2 py-0.5 text-[#ff8a5b]">intent: out_of_scope</span>
        <span>→ no query runs</span>
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-2.5 text-white/90">
        I can only help with your own leave and profile. For anything else, please contact HR.
      </div>
      <p className="mt-auto font-mono text-[10.5px] text-white/55">Illustration with made-up numbers. Not a screenshot of client data.</p>
    </div>
  );
}

function Invoice() {
  const rows = [
    ['Consulting services', '1', '85,000'],
    ['Implementation', '1', '120,000'],
    ['Sales tax 18%', '', '36,900'],
  ];
  return (
    <div className="flex min-h-[400px] items-center justify-center bg-[#161616] p-6">
      <div className="w-full max-w-[360px] rounded-lg bg-[#fbfaf6] p-5 font-mono text-[11px] text-coal shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[13px] font-bold">TAX INVOICE</p>
            <p className="text-coal/60">INV-2025-0418</p>
          </div>
          <div className="grid h-12 w-12 grid-cols-5 gap-px bg-coal p-1" aria-hidden>
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className={(i * 7) % 3 ? 'bg-white' : 'bg-coal'} />
            ))}
          </div>
        </div>
        <div className="my-4 border-t border-dashed border-coal/25" />
        {rows.map(([a, q, v]) => (
          <div key={a} className="flex justify-between py-1">
            <span>{a}</span>
            <span className="text-coal/60">{q}</span>
            <span className="w-20 text-right tabular-nums">{v}</span>
          </div>
        ))}
        <div className="mt-3 flex justify-between border-t border-coal/80 pt-2 text-[12px] font-bold">
          <span>Total (PKR)</span>
          <span>241,900</span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded bg-[#16a34a]/10 px-2 py-1.5 text-[#166534]">
          <span aria-hidden>✓</span> Reported to FBR · IRN issued
        </div>
        <p className="mt-3 text-[9.5px] text-coal/40">Illustration with made-up figures.</p>
      </div>
    </div>
  );
}

function Papers() {
  const papers = [
    {
      venue: 'DSSE Research Symposium · Habib University',
      title: 'FloodSight: An AI-Driven Urban Flood Early Warning & Risk Mapping System for Sindh',
    },
    { venue: 'EESD 2026 · Mehran University', title: 'FloodSight: An AI Flood Monitoring System' },
  ];
  return (
    <div className="relative flex min-h-[400px] flex-col justify-center gap-5 bg-[#161616] px-6 py-8">
      {papers.map((p, i) => (
        <article key={p.venue} className="rounded-lg bg-[#fbfaf6] p-5 text-coal shadow-xl" style={{ transform: `rotate(${i ? 1.2 : -1}deg)` }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-coal/60">{p.venue}</p>
          <p className="mt-2 text-[15px] font-bold leading-snug">{p.title}</p>
          <p className="mt-2 text-[12px] text-coal/60">Serena Khan, Muhammad Muneeb</p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#16a34a]/10 px-2.5 py-1 text-[11px] font-semibold text-[#166534]">✓ Accepted 2026</span>
        </article>
      ))}
    </div>
  );
}

function Contributions() {
  return (
    <div className="grid min-h-[400px] content-center gap-3 bg-[#161616] px-5 py-6 sm:grid-cols-2">
      {contributions.map((c) => (
        <div key={c.href} className="flex flex-col items-start gap-2 rounded-lg bg-[#fbfaf6] p-4 text-coal shadow-xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-coal/60">Pull request · {c.project}</p>
          <p className="text-[13px] font-bold leading-snug">{c.title}</p>
          <span
            className={`mt-auto inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              c.status === 'Merged' ? 'bg-[#6d28d9]/10 text-[#5b21b6]' : 'bg-[#16a34a]/10 text-[#166534]'
            }`}
          >
            {c.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Mockup({ m, name }: { m: M; name: string }) {
  switch (m.kind) {
    case 'demo': {
      const Demo = demos[m.demo];
      return (
        <Frame url={m.url} label="Live simulation">
          <div className="h-[430px] bg-paper text-ink">
            <Demo />
          </div>
        </Frame>
      );
    }
    case 'image':
      return (
        <Frame url={m.url} label={m.concept ? 'Concept art' : undefined}>
          <div className="relative aspect-[16/10] bg-[#1d1d1d]">
            <Image src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-top" />
          </div>
        </Frame>
      );
    case 'chat':
      return (
        <Frame url="hr-assistant · illustration" label="Illustration">
          <Chat />
        </Frame>
      );
    case 'invoice':
      return (
        <Frame url="sap-b1-portal · illustration" label="Illustration">
          <Invoice />
        </Frame>
      );
    case 'papers':
      return (
        <Frame url={`${name.toLowerCase()} · publications`}>
          <Papers />
        </Frame>
      );
    case 'contributions':
      return (
        <Frame url="github.com · pull requests">
          <Contributions />
        </Frame>
      );
  }
}
