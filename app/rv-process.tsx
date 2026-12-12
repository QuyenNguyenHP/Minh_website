"use client";

import { useEffect, useRef, useState } from "react";

// The box is observed, not the word: the word starts translated outside the clipped box.
// Process, laid out like the Rivok template's Process section (docs/research/components/rv-process.spec.md).
export const rvSteps = [
  ["Brief", "Tell me the goal, the platform and what footage you have."],
  ["Scope", "We agree on the deliverables, the deadline and the quote."],
  ["Edit", "Story, pacing, captions, sound and color come together."],
  ["Review", "You get the first cut and send your feedback."],
  ["Deliver", "Final files exported in every format you need."],
];

export function RvProcess() {
  const word = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = word.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShown(true);
      observer.disconnect();
    }, { threshold: 0.01 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="rv rv-process" id="process" aria-labelledby="process-title">
      <h2 id="process-title" className="sr-only">Process</h2>
      <div ref={word} className="rv-word-box" aria-hidden="true">
        <div className={shown ? "rv-word shown" : "rv-word"}>
          <svg viewBox="0 0 1205 487" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="rv-word-fill" x1="0" y1="100" x2="0" y2="363" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="var(--rv-accent)" stopOpacity=".72" />
                <stop offset="1" stopColor="var(--rv-accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text x="12" y="363" textLength="1186" lengthAdjust="spacingAndGlyphs" fill="url(#rv-word-fill)">PROCESS</text>
          </svg>
        </div>
      </div>
      <div className="rv-steps-wrap">
        <i className="rv-line" aria-hidden="true" />
        <ol className="rv-steps">
          {rvSteps.map(([title, text], index) => (
            <li key={title} className="rv-step">
              <span className="rv-num" aria-hidden="true"><i className="rv-dot" /><b>{index + 1}</b></span>
              <div className="rv-step-text"><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
