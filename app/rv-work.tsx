"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { projects } from "./content";

type Project = (typeof projects)[number];

// Measured on the Rivok coverflow at 1440px, indexed by distance from the centre card.
// See docs/research/components/rv-work.spec.md.
const X = [0, 350.8, 666.4, 950, 950, 950];
const ROT = [0, 17, 15, 13, 13, 13];
const SCALE = [1, 0.88, 0.78, 0.68, 0.68, 0.68];
const OPACITY = [1, 1, 1, 0.775, 0.325, 0];
const RANGE = 5;
// The whole coverflow is shown at 68% of the Rivok size (cards, spacing and drag distance).
const SIZE = 0.68;

const lerpTable = (table: number[], d: number) => {
  const a = Math.min(Math.abs(d), table.length - 1);
  const i = Math.floor(a);
  const t = a - i;
  return table[i] + ((table[Math.min(i + 1, table.length - 1)] ?? table[i]) - table[i]) * t;
};
const mod = (n: number, m: number) => ((n % m) + m) % m;

type Layout = { mobile: boolean; factor: number; cardW: number };
const layoutFor = (width: number): Layout => width < 810
  ? { mobile: true, factor: SIZE * Math.min(1, Math.max(0.8, 0.861 + (width - 390) * 0.00031)), cardW: SIZE * (width < 600 ? 300 : 322.5) }
  : { mobile: false, factor: SIZE, cardW: SIZE * 320 };

export function RvWork({ onOpen }: { onOpen: (project: Project) => void }) {
  const [pos, setPos] = useState(0);
  const [layout, setLayout] = useState<Layout>(layoutFor(1440));
  const [inView, setInView] = useState(false);
  const [dragging, setDragging] = useState(false);
  const section = useRef<HTMLElement>(null);
  const posRef = useRef(0);
  const velocity = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{ x: number; start: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null);

  const setPosition = (value: number) => { posRef.current = value; setPos(value); };

  useEffect(() => {
    const onResize = () => setLayout(layoutFor(window.innerWidth));
    onResize();
    window.addEventListener("resize", onResize);
    const node = section.current;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (node) observer.observe(node);
    return () => { window.removeEventListener("resize", onResize); observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  // Spring to a whole card index (stiffness 300, damping 30): settles in about 650 ms, as on the source.
  function springTo(target: number) {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { velocity.current = 0; setPosition(target); return; }
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const x = posRef.current;
      velocity.current += (-300 * (x - target) - 30 * velocity.current) * dt;
      const next = x + velocity.current * dt;
      if (Math.abs(next - target) < 0.0005 && Math.abs(velocity.current) < 0.01) { velocity.current = 0; setPosition(target); return; }
      setPosition(next);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    cancelAnimationFrame(frame.current);
    velocity.current = 0;
    drag.current = { x: event.clientX, start: posRef.current, moved: false, lastX: event.clientX, lastT: performance.now(), v: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) > 6) state.moved = true;
    const now = performance.now();
    if (now > state.lastT) state.v = (event.clientX - state.lastX) / (now - state.lastT);
    state.lastX = event.clientX;
    state.lastT = now;
    setPosition(state.start - dx / layout.cardW);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    drag.current = null;
    setDragging(false);
    if (!state) return;
    if (!state.moved) {
      // A tap: open the centre card, or bring a side card to the centre.
      const card = (event.target as HTMLElement).closest<HTMLElement>("[data-k]");
      const k = card ? Number(card.dataset.k) : Math.round(posRef.current);
      if (k === Math.round(posRef.current)) {
        springTo(k);
        onOpen(projects[mod(k, projects.length)]);
      } else springTo(k);
      return;
    }
    // A quick flick carries on by up to one more card.
    const fling = Math.max(-1, Math.min(1, (-state.v * 160) / layout.cardW));
    springTo(Math.round(posRef.current + fling));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      springTo(Math.round(posRef.current) + (event.key === "ArrowRight" ? 1 : -1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(projects[mod(Math.round(posRef.current), projects.length)]);
    }
  }

  const base = Math.round(pos);
  const current = projects[mod(base, projects.length)];
  const cards = [];
  for (let k = base - RANGE; k <= base + RANGE; k += 1) {
    const d = k - pos;
    const opacity = lerpTable(OPACITY, d);
    if (opacity <= 0.001) continue;
    const sign = d < 0 ? -1 : 1;
    const x = sign * lerpTable(X, d) * layout.factor;
    const style = {
      transform: `translateX(${x}px) rotateY(${sign * lerpTable(ROT, d)}deg) scale(${lerpTable(SCALE, d)})`,
      opacity,
      zIndex: Math.round(1000 - 20 * Math.abs(d)),
    } as CSSProperties;
    const project = projects[mod(k, projects.length)];
    cards.push(
      <div key={k} className="rv-card" data-k={k} style={style} aria-hidden={k !== base || undefined}>
        <div className="rv-card-in">
          <RvVideo src={project.video || project.demoVideo} poster={project.image} play={inView && Math.abs(d) < 2.5} />
        </div>
      </div>,
    );
  }

  return (
    <section ref={section} className="rv rv-work" id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <div
        className={dragging ? "rv-stage dragging" : "rv-stage"}
        role="group"
        aria-roledescription="carousel"
        aria-label={`Video samples. Showing ${current.title}. Use the arrow keys to browse and Enter to watch with sound.`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        {cards}
      </div>
    </section>
  );
}

function RvVideo({ src, poster, play }: { src: string; poster: string; play: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (play && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) node.play().catch(() => {});
    else node.pause();
  }, [play]);
  return <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" draggable={false} />;
}
