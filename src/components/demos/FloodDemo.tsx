'use client';

import { useMemo, useRef, useState } from 'react';
import { useFrame, useOnScreen } from '@/lib/hooks';

const COLS = 14;
const ROWS = 7; // 98 cells, like the real study grid

// deterministic pseudo-random so the "terrain" is the same every visit
function rand(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

type Cell = { elev: number; drain: number };

export default function FloodDemo() {
  const cells = useMemo<Cell[]>(() => {
    const out: Cell[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // lower ground towards the bottom-left (a river delta), plus noise
        const base = 0.25 + 0.5 * (r / ROWS) * -1 + 0.45 * (c / COLS) + 0.35;
        const elev = Math.min(1, Math.max(0, base * 0.8 + rand(r * COLS + c) * 0.35));
        out.push({ elev, drain: rand(r * 31 + c * 7) });
      }
    }
    return out;
  }, []);

  const [rain, setRain] = useState(60);
  const [playing, setPlaying] = useState(false);
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  const phase = useRef(0);

  useFrame(
    (dt) => {
      phase.current += dt * 0.35;
      setRain(Math.round(100 + 95 * Math.sin(phase.current - Math.PI / 2)));
    },
    playing && visible,
  );

  const risk = (cell: Cell) => {
    const water = rain / 200; // 0..1
    return Math.min(1, Math.max(0, water * 1.5 * (1 - cell.elev) + water * 0.25 * (1 - cell.drain) - 0.08));
  };

  const levels = cells.map((c) => {
    const r = risk(c);
    return r > 0.55 ? 2 : r > 0.25 ? 1 : 0;
  });
  const counts = [0, 1, 2].map((l) => levels.filter((x) => x === l).length);

  // theme colours (index.css), so the grid reads in light and dark mode
  const colour = (r: number) => {
    if (r > 0.55) return `rgb(var(--signal) / ${0.55 + r * 0.45})`;
    if (r > 0.25) return `rgba(242,167,66,${0.5 + r * 0.6})`;
    return `rgb(var(--flood) / ${0.1 + r * 0.6})`;
  };

  return (
    <div ref={ref} className="flex h-full flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label">Risk grid · 14 × 7 cells</span>
        <span className="font-mono text-[11px] text-graphite">{rain} mm / day</span>
      </div>

      <div
        className="grid flex-1 gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`Simulated flood-risk grid at ${rain} millimetres of rain a day: ${counts[2]} high, ${counts[1]} medium and ${counts[0]} low risk cells.`}
      >
        {cells.map((c, i) => (
          <div
            key={i}
            className="aspect-square rounded-[3px] transition-colors duration-300"
            style={{ backgroundColor: colour(risk(c)) }}
          />
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-flood"
          aria-label={playing ? 'Pause monsoon simulation' : 'Play monsoon simulation'}
        >
          {playing ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="translate-x-[1px]"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
          )}
        </button>
        <label className="flex flex-1 items-center gap-3">
          <span className="sr-only">Daily rainfall</span>
          <input
            type="range"
            min={0}
            max={200}
            value={rain}
            onChange={(e) => {
              setPlaying(false);
              setRain(+e.target.value);
            }}
            className="w-full accent-flood"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px]">
        {[
          ['High', counts[2], 'bg-signal'],
          ['Medium', counts[1], 'bg-[#F2A742]'],
          ['Low', counts[0], 'bg-flood/40'],
        ].map(([l, n, bg]) => (
          <div key={l as string} className="flex items-center gap-2 text-graphite">
            <span className={`h-2.5 w-2.5 rounded-sm ${bg}`} />
            {l} <span className="text-ink">{n}</span>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10.5px] leading-snug text-graphite">
        Illustration. Drag the rainfall; the real model scores each cell from IMERG, DEM and SAR features.
      </p>
    </div>
  );
}
