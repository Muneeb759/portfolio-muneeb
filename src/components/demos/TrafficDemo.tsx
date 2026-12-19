'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, themeColor, useFrame, useOnScreen } from '@/lib/hooks';

const still = prefersReducedMotion();

type Car = { id: number; lane: number; x: number; v: number; w: number; color: string; plate: string; counted: boolean };

// mid-tone car colours that stand out on both the light and the dark road
const COLORS = ['#4A4740', '#8C8577', '#2340D9', '#8A3B12', '#2F6B57', '#B9B2A3'];
const LETTERS = 'ABCDEGHKLMNPRSTVWXYZ';

let nextId = 11;
function plate() {
  const l = Array.from({ length: 3 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
  return `${l}-${100 + Math.floor(Math.random() * 899)}`;
}
function spawn(lane: number, x: number): Car {
  return {
    id: nextId++,
    lane,
    x,
    v: 70 + Math.random() * 60 + lane * 10,
    w: 46 + Math.random() * 14,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    plate: plate(),
    counted: false,
  };
}

type Palette = { dark: boolean; road: string; lane: string; line: string; box: string; onBox: string };

function palette(): Palette {
  return {
    dark: document.documentElement.classList.contains('dark'),
    road: themeColor('rule'),
    lane: themeColor('sheet'),
    line: themeColor('signal'),
    box: themeColor('flood'),
    onBox: themeColor('on-accent'),
  };
}

/** Moves every car forward and returns the ones that just crossed the count line. */
function advance(list: Car[], dt: number, lineX: number) {
  const crossed: Car[] = [];
  for (const c of list) {
    c.x += still ? 0 : c.v * dt;
    if (!c.counted && c.x + c.w / 2 > lineX) {
      c.counted = true;
      crossed.push(c);
    }
  }
  return crossed;
}

export default function TrafficDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const colors = useRef<Palette | null>(null);
  const cars = useRef<Car[]>([]);
  const [count, setCount] = useState(0);
  const [log, setLog] = useState<{ id: number; plate: string }[]>([]);
  const [wrap, visible] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    cars.current = [spawn(0, 40), spawn(1, 200), spawn(2, 120), spawn(0, 330), spawn(2, 420)];
  }, []);

  useFrame((dt) => {
    const cv = canvas.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.clientWidth;
    const H = cv.clientHeight;
    if (cv.width !== W * dpr) {
      cv.width = W * dpr;
      cv.height = H * dpr;
    }
    const ctx = cv.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // re-read the theme colours only when the theme changes
    const isDark = document.documentElement.classList.contains('dark');
    if (!colors.current || colors.current.dark !== isDark) colors.current = palette();
    const pal = colors.current;

    const laneH = H / 3;
    const lineX = W * 0.62;

    // road
    ctx.fillStyle = pal.road;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = pal.lane;
    ctx.lineWidth = 2;
    ctx.setLineDash([14, 12]);
    for (let i = 1; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, laneH * i);
      ctx.lineTo(W, laneH * i);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // counting line
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lineX, 6);
    ctx.lineTo(lineX, H - 6);
    ctx.stroke();
    ctx.fillStyle = pal.line;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillText('COUNT LINE', lineX + 6, 14);

    const crossed = advance(cars.current, dt, lineX);
    // recycle cars that left the frame
    cars.current = cars.current.filter((c) => c.x < W + 80);
    for (let lane = 0; lane < 3; lane++) {
      const inLane = cars.current.filter((c) => c.lane === lane);
      const minX = Math.min(...inLane.map((c) => c.x), Infinity);
      if (inLane.length < 3 && minX > 110 + Math.random() * 400) cars.current.push(spawn(lane, -70));
    }

    for (const c of cars.current) {
      const h = laneH * 0.42;
      const y = laneH * c.lane + (laneH - h) / 2;
      // car body
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.roundRect(c.x, y, c.w, h, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(c.x + c.w * 0.58, y + 3, c.w * 0.18, h - 6);
      // detection box
      const pad = 5;
      ctx.strokeStyle = pal.box;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(c.x - pad, y - pad, c.w + pad * 2, h + pad * 2);
      const tag = `car #${c.id} ${(0.86 + ((c.id * 7) % 13) / 100).toFixed(2)}`;
      ctx.font = '500 9.5px "JetBrains Mono", monospace';
      const tw = ctx.measureText(tag).width + 8;
      ctx.fillStyle = pal.box;
      ctx.fillRect(c.x - pad, y - pad - 13, tw, 13);
      ctx.fillStyle = pal.onBox;
      ctx.fillText(tag, c.x - pad + 4, y - pad - 3.5);
    }

    if (crossed.length) {
      setCount((n) => n + crossed.length);
      setLog((l) => [...crossed.map((c) => ({ id: c.id, plate: c.plate })), ...l].slice(0, 4));
    }
  }, visible);

  return (
    <div ref={wrap} className="flex h-full flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label">Live feed · cam 03</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" /> REC
        </span>
      </div>
      <canvas
        ref={canvas}
        className="h-44 w-full rounded-xl sm:h-52"
        role="img"
        aria-label="Animated illustration: cars crossing a counting line, each with a tracking box and ID."
      />
      <div className="grid grid-cols-[auto_1fr] gap-5">
        <div>
          <div className="label">Vehicles counted</div>
          <div className="font-display text-4xl font-bold tabular-nums tracking-tight">{count}</div>
        </div>
        <div>
          <div className="label mb-1.5">Plates read (OCR)</div>
          <ul className="space-y-1 font-mono text-[12px]">
            {log.length === 0 && <li className="text-graphite">waiting for first crossing…</li>}
            {log.map((r) => (
              <li key={r.id} className="flex justify-between gap-3">
                <span className="text-graphite">#{r.id}</span>
                <span className="rounded bg-ink px-1.5 text-paper">{r.plate}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="font-mono text-[10.5px] leading-snug text-graphite">
        Illustration of the pipeline: YOLOv8 detects, ByteTrack keeps the ID, OCR reads the plate.
      </p>
    </div>
  );
}
