'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion, useOnScreen } from '@/lib/hooks';

const N = 60;
const W = 520;
const H = 190;

function seed(): number[] {
  const out = [42000];
  for (let i = 1; i < N; i++) out.push(step(out[i - 1], i));
  return out;
}
function step(prev: number, i: number) {
  const drift = Math.sin(i / 9) * 60;
  return Math.max(30000, prev + drift + (Math.random() - 0.5) * 520);
}
const ma = (xs: number[], k: number) => xs.slice(-k).reduce((a, b) => a + b, 0) / Math.min(k, xs.length);

export default function CryptoDemo() {
  const [prices, setPrices] = useState<number[]>(seed);
  const [tick, setTick] = useState(N);
  const [ref, visible] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setTick((t) => t + 1);
      setPrices((p) => [...p.slice(1), step(p[p.length - 1], tick)]);
    }, 700);
    return () => clearInterval(id);
  }, [visible, tick]);

  const lo = Math.min(...prices);
  const hi = Math.max(...prices);
  const x = (i: number) => (i / (N - 1)) * W;
  const y = (v: number) => H - 10 - ((v - lo) / (hi - lo || 1)) * (H - 20);
  const line = prices.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${line} L${W},${H} L0,${H} Z`;

  const fast = ma(prices, 7);
  const slow = ma(prices, 25);
  const diff = (fast - slow) / slow;
  const signal = diff > 0.004 ? 'BUY' : diff < -0.004 ? 'SELL' : 'HOLD';
  const conf = Math.min(0.97, 0.55 + Math.abs(diff) * 25);
  const last = prices[prices.length - 1];
  const change = ((last - prices[0]) / prices[0]) * 100;

  const sigClass =
    signal === 'BUY' ? 'bg-ok text-on-accent' : signal === 'SELL' ? 'bg-signal text-on-accent' : 'bg-rule text-ink';

  return (
    <div ref={ref} className="flex h-full flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label">BTC / USD · simulated ticks</span>
        <span className="font-mono text-[11px] text-graphite">ETL every 0.7s</span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="font-display text-3xl font-bold tabular-nums tracking-tight">
            ${last.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <div className={`font-mono text-[12px] ${change >= 0 ? 'text-ok' : 'text-signal'}`}>
            {change >= 0 ? '▲' : '▼'} {Math.abs(change).toFixed(2)}% in window
          </div>
        </div>
        <div className="text-right">
          <div className="label mb-1">Model signal</div>
          <span className={`rounded-md px-2.5 py-1 font-mono text-[13px] font-medium ${sigClass}`}>{signal}</span>
          <div className="mt-1 font-mono text-[11px] text-graphite">p = {conf.toFixed(2)}</div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-40 w-full sm:h-48"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Simulated price chart, current model signal ${signal}.`}
      >
        <defs>
          <linearGradient id="cg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: 'rgb(var(--flood))', stopOpacity: 0.22 }} />
            <stop offset="1" style={{ stopColor: 'rgb(var(--flood))', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="stroke-rule" strokeDasharray="3 5" />
        ))}
        <path d={area} fill="url(#cg)" />
        <path d={line} fill="none" className="stroke-flood" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <line x1="0" x2={W} y1={y(slow)} y2={y(slow)} className="stroke-signal" strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />
        <circle cx={x(N - 1)} cy={y(last)} r="4" className="fill-flood" />
      </svg>

      <div className="flex gap-5 font-mono text-[11px] text-graphite">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-flood" /> price
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0 w-4 border-t border-dashed border-signal" /> 25-tick mean
        </span>
      </div>
      <p className="font-mono text-[10.5px] leading-snug text-graphite">
        Illustration with random data. The real app ingests live APIs and lets PyCaret pick the classifier.
      </p>
    </div>
  );
}
