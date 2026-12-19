'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion, useOnScreen } from '@/lib/hooks';

const CLASSES = [
  'Daffodil', 'Snowdrop', 'Lily of the valley', 'Bluebell', 'Crocus', 'Iris', 'Tigerlily', 'Tulip',
  'Fritillary', 'Sunflower', 'Daisy', "Colts' foot", 'Dandelion', 'Cowslip', 'Buttercup', 'Windflower', 'Pansy',
];

function softmax(target: number) {
  const logits = CLASSES.map((_, i) => (i === target ? 6 + Math.random() * 1.5 : Math.random() * 2.6));
  const m = Math.max(...logits);
  const ex = logits.map((l) => Math.exp(l - m));
  const s = ex.reduce((a, b) => a + b, 0);
  return ex.map((e) => e / s);
}

export default function FlowerDemo() {
  const [target, setTarget] = useState(9);
  const [probs, setProbs] = useState(() => softmax(9));
  const [ref, visible] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    const id = setInterval(() => {
      const t = Math.floor(Math.random() * CLASSES.length);
      setTarget(t);
      setProbs(softmax(t));
    }, 2600);
    return () => clearInterval(id);
  }, [visible]);

  const top = probs
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p - a.p)
    .slice(0, 5);

  return (
    <div ref={ref} className="flex h-full flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label">Xception · softmax over 17 classes</span>
        <span className="font-mono text-[11px] text-graphite">sample #{(target * 37 + 113) % 1360}</span>
      </div>

      <div className="flex items-baseline justify-between gap-4">
        <div>
          <div className="label mb-1">Prediction</div>
          <div className="text-3xl font-bold tracking-tight leading-none">{CLASSES[top[0].i]}</div>
        </div>
        <div className="font-display text-3xl font-bold tabular-nums">{(top[0].p * 100).toFixed(1)}%</div>
      </div>

      <ul className="flex flex-1 flex-col justify-center gap-2.5" aria-label="Top five class probabilities">
        {top.map(({ p, i }, rank) => (
          <li key={CLASSES[i]} className="grid grid-cols-[120px_1fr_48px] items-center gap-3 font-mono text-[12px]">
            <span className={rank === 0 ? 'text-ink' : 'text-graphite'}>{CLASSES[i]}</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-rule/70">
              <span
                className={`block h-full rounded-full transition-[width] duration-700 ${rank === 0 ? 'bg-flood' : 'bg-graphite/50'}`}
                style={{ width: `${Math.max(2, p * 100)}%` }}
              />
            </span>
            <span className="text-right tabular-nums text-graphite">{(p * 100).toFixed(1)}</span>
          </li>
        ))}
      </ul>
      <p className="font-mono text-[10.5px] leading-snug text-graphite/80">
        Illustration of the output layer. The trained model reached about 94% test accuracy.
      </p>
    </div>
  );
}
