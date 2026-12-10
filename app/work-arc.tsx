"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "./content";

type Project = (typeof projects)[number];
type Geometry = { W: number; cw: number; ch: number; R: number; step: number; topY: number };

// Projects repeat around the ring so the arc looks full, as on the reference.
const SLOTS = 12;
const slots = Array.from({ length: SLOTS }, (_, index) => projects[index % projects.length]);
const EASE = "cubic-bezier(.65,0,.35,1)";
const DURATION = 1100;
const wrap = (d: number) => {
  let value = ((d % SLOTS) + SLOTS) % SLOTS;
  if (value > SLOTS / 2) value -= SLOTS;
  return value;
};

export function WorkArc({ onOpen, children }: { onOpen: (project: Project) => void; children: ReactNode }) {
  const arc = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [pos, setPos] = useState(0);
  const [spread, setSpread] = useState(1);
  const [duration, setDuration] = useState(DURATION);
  const [animate, setAnimate] = useState(false);
  const [moving, setMoving] = useState(false);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const previous = useRef<number[]>([]);
  const state = useRef({ hover: false, dragging: false, lastUser: 0, moved: 0, startX: 0, startPos: 0, dragPos: 0, pointer: -1 });
  const busy = useRef(0);
  const center = ((Math.round(pos) % SLOTS) + SLOTS) % SLOTS;
  const current = slots[center];

  // Measure the ring from the arc's width.
  useEffect(() => {
    const element = arc.current;
    if (!element) return;
    const measure = () => {
      const W = element.clientWidth;
      const mobile = W < 700;
      const cw = window.innerWidth <= 860 ? 128 : 180;
      setGeo({ W, cw, ch: cw * 7 / 6, R: mobile ? Math.max(W * 0.98, 330) : Math.min(Math.max(W * 0.5, 560), 740), step: mobile ? 23 : 18.5, topY: mobile ? 34 : 40 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function go(to: number, ms = DURATION) {
    setDuration(ms);
    setAnimate(true);
    setPos(Math.round(to));
    setMoving(true);
    window.clearTimeout(busy.current);
    busy.current = window.setTimeout(() => setMoving(false), ms + 40);
  }

  // Fan the cards out the first time the arc comes into view.
  useEffect(() => {
    const element = arc.current;
    if (!element) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(!reduce);
    if (reduce) { setVisible(true); return; }
    setSpread(0);
    let opened = false;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && !opened) {
        opened = true;
        setDuration(1300);
        setAnimate(true);
        setSpread(1);
        setMoving(true);
        window.clearTimeout(busy.current);
        busy.current = window.setTimeout(() => setMoving(false), 1340);
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Advance on its own while visible and left alone.
  useEffect(() => {
    if (!motion) return;
    const timer = window.setInterval(() => {
      const s = state.current;
      if (!visible || s.hover || s.dragging || moving || document.hidden || Date.now() - s.lastUser < 6000) return;
      go(pos + 1);
    }, 4500);
    return () => window.clearInterval(timer);
  });

  // Drag to rotate, then settle on the nearest card.
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const s = state.current;
      if (!s.dragging || event.pointerId !== s.pointer || !geo) return;
      const dx = event.clientX - s.startX;
      s.moved = Math.max(s.moved, Math.abs(dx));
      if (s.moved < 6) return;
      setMoving(true);
      setAnimate(false);
      s.dragPos = s.startPos - dx / (geo.R * geo.step * Math.PI / 180);
      setPos(s.dragPos);
    };
    const up = (event: PointerEvent) => {
      const s = state.current;
      if (!s.dragging || event.pointerId !== s.pointer) return;
      s.dragging = false;
      s.lastUser = Date.now();
      if (s.moved >= 6) go(s.dragPos, 600);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  });

  useLayoutEffect(() => {
    if (!geo) return;
    previous.current = slots.map((_, index) => wrap(index - pos) * geo.step * spread);
  });

  function clickCard(index: number) {
    const s = state.current;
    if (s.moved >= 6) { s.moved = 0; return; }
    s.lastUser = Date.now();
    const d = wrap(index - Math.round(pos));
    if (d === 0) onOpen(slots[index]);
    else go(Math.round(pos) + d, Math.min(1600, DURATION + (Math.abs(d) - 1) * 220));
  }

  const ring = geo && (() => {
    const rr = geo.R - geo.ch * 0.5 - 34;
    return { width: rr * 2, height: rr * 2, top: geo.topY + geo.ch / 2 + geo.R - rr };
  })();

  return (
    <div
      className="arc"
      ref={arc}
      onMouseEnter={() => { state.current.hover = true; }}
      onMouseLeave={() => { state.current.hover = false; }}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest(".arc-copy")) return;
        Object.assign(state.current, { dragging: true, moved: 0, pointer: event.pointerId, startX: event.clientX, startPos: pos, dragPos: pos, lastUser: Date.now() });
      }}
    >
      {ring && <div className="arc-ring" style={ring} aria-hidden="true" />}
      <div className="arc-track">
        {geo && slots.map((project, index) => {
          const d = wrap(index - pos);
          const angle = d * geo.step * spread;
          const distance = Math.abs(d);
          const jump = previous.current[index] !== undefined && Math.abs(angle - previous.current[index]) > geo.step * 2.5;
          const hidden = Math.abs(angle) > 86;
          const rank = Math.round(distance);
          const isCenter = index === center && rank === 0;
          const style: CSSProperties = {
            left: geo.W / 2 - geo.cw / 2,
            top: geo.topY,
            transformOrigin: `50% ${geo.R + geo.ch / 2}px`,
            transform: `rotate(${angle.toFixed(3)}deg)`,
            transition: animate && motion && !jump ? `transform ${duration}ms ${EASE}, opacity 600ms ease` : "none",
            opacity: hidden ? 0 : Math.max(0, Math.min(1, 1 - (Math.abs(angle) - 58) / 28)),
            zIndex: 100 - Math.round(distance * 10),
            pointerEvents: hidden ? "none" : undefined,
          };
          return (
            <button
              key={index}
              type="button"
              className={`arc-card ${rank === 0 ? "center" : rank === 1 ? "d1" : rank === 2 ? "d2" : "d3"}`}
              style={style}
              tabIndex={hidden ? -1 : undefined}
              aria-hidden={hidden || undefined}
              aria-label={isCenter ? `Play ${project.title}` : `Show ${project.title}`}
              aria-haspopup={isCenter ? "dialog" : undefined}
              onClick={() => clickCard(index)}
            >
              <span className="arc-in">
                <img src={project.image} alt="" width="768" height="512" loading="lazy" draggable={false} />
                {isCenter && visible && !moving && motion && project.demoVideo && (
                  <video src={project.demoVideo} poster={project.image} muted loop playsInline autoPlay preload="metadata" />
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div className="arc-copy">
        {children}
        <p className="arc-now" aria-live="polite"><span className="arc-now-tag">{current.category}</span><span className="arc-now-title">{current.title}</span></p>
        <div className="arc-ctl">
          <button type="button" className="arc-btn" aria-label="Previous sample" onClick={() => { state.current.lastUser = Date.now(); go(Math.round(pos) - 1); }}><ChevronLeft size={20} /></button>
          <a href="#contact" className="btn btn-gold btn-sm">Get a quote</a>
          <button type="button" className="arc-btn" aria-label="Next sample" onClick={() => { state.current.lastUser = Date.now(); go(Math.round(pos) + 1); }}><ChevronRight size={20} /></button>
        </div>
      </div>
    </div>
  );
}
