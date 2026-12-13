"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import styles from "./booking-options.module.css";

type Plan = {
  name: string;
  price: string;
  was?: string;
  unit: string;
  note: string;
  save?: string;
  revisions: string;
  unlimited?: boolean;
  features: string[];
  label?: string;
};

// Full price is $79 per video; monthly plans show that total struck through.
const plans = {
  small: [
    { name: "Single video", price: "$79", unit: "per video", note: "Pay as you go", revisions: "2 rounds of revisions per video", features: ["One short form video, up to 60 seconds", "Captions, graphics and sound", "Delivered as a ready to post file"] },
    { name: "Starter", price: "$249", was: "$316", unit: "per month", note: "$62 per video", save: "Save 21%", revisions: "2 rounds of revisions per video", features: ["4 short form videos", "Captions, graphics and sound", "Your brand style"] },
    { name: "Growth", price: "$439", was: "$632", unit: "per month", note: "$55 per video", save: "Save 31%", revisions: "2 rounds of revisions per video", features: ["8 short form videos", "Everything in Starter", "Hook variations for testing"], label: "Most popular" },
    { name: "Scale", price: "$599", was: "$948", unit: "per month", note: "$50 per video", save: "Save 37%", revisions: "2 rounds of revisions per video", features: ["12 short form videos", "Everything in Growth", "Priority turnaround"] },
  ],
  large: [
    { name: "Pro", price: "$1,439", was: "$2,370", unit: "per month", note: "$48 per video", save: "Save 39%", revisions: "Unlimited revisions", unlimited: true, features: ["30 short form videos", "Everything in Scale", "Delivered in daily batches"] },
    { name: "Studio", price: "$2,819", was: "$4,740", unit: "per month", note: "$47 per video", save: "Save 41%", revisions: "Unlimited revisions", unlimited: true, features: ["60 short form videos", "Everything in Pro", "A dedicated editor for your brand"], label: "Best value" },
    { name: "Agency", price: "$4,049", was: "$7,110", unit: "per month", note: "$45 per video", save: "Save 43%", revisions: "Unlimited revisions", unlimited: true, features: ["90 short form videos", "Everything in Studio", "A shared chat channel with your editors"] },
  ],
} satisfies Record<string, Plan[]>;

const tiers = [
  { id: "small", title: "1 to 12 videos", note: "For creators and coaches" },
  { id: "large", title: "30 to 90 videos", note: "For agencies and teams" },
] as const;
type Tier = (typeof tiers)[number]["id"];

const extras = [
  ["AI background change:", "+$30 per video"],
  ["Long form faceless and documentary:", "$8 per finished minute, $6 per minute for videos over 12 minutes, stock footage included"],
];

export const editingFormats = [...plans.small, ...plans.large].map(({ name }) => name);

export function BookingOptions({ onSelect }: { onSelect: (label: string) => void }) {
  const [tier, setTier] = useState<Tier>("small");
  const list: Plan[] = plans[tier];

  return (
    <section className="section" id="packages" aria-labelledby="packages-title">
      <div className="shell">
        <div className="sec-head" data-rv="">
          <p className="eb">Packages<i className="eb-dot" /></p>
          <h2 id="packages-title">Pricing</h2>
          <p>Pay per video, or save with a monthly plan sized to how much you post.</p>
        </div>
        <div className={styles.tiers} data-on={tier} role="group" aria-label="Number of videos" data-rv="">
          <i className={styles.tiersBg} aria-hidden="true" />
          {tiers.map(({ id, title, note }) => (
            <button key={id} type="button" aria-pressed={tier === id} aria-controls="pricing-plans" onClick={() => setTier(id)}>
              <b>{title}</b>
              <span>{note}</span>
            </button>
          ))}
        </div>
        <div id="pricing-plans" className={styles.grid}>
          {list.map((plan, index) => (
            <article
              key={plan.name}
              className={`${styles.card} glass${plan.label ? ` ${styles.featured}` : ""}`}
              data-rv=""
              style={{ "--d": `${index * 90}ms` } as CSSProperties}
            >
              {plan.label && <span className={styles.label}>{plan.label}</span>}
              <h3>{plan.name}</h3>
              <p className={styles.price}>
                {plan.was && <s aria-label={`was ${plan.was}`}>{plan.was}</s>}
                <strong>{plan.price}</strong>
              </p>
              <p className={styles.unit}>{plan.unit}</p>
              <p className={styles.note}>{plan.note}{plan.save && <span className={styles.save}>{plan.save}</span>}</p>
              <p className={plan.unlimited ? `${styles.rev} ${styles.revOn}` : styles.rev}>
                <RefreshCw size={13} strokeWidth={2.2} aria-hidden="true" />
                {plan.revisions}
                {plan.unlimited && <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />}
              </p>
              <ul className={styles.features}>
                {plan.features.map((feature) => <li key={feature}><Check size={14} strokeWidth={2.2} aria-hidden="true" />{feature}</li>)}
              </ul>
              <a
                href="#contact"
                className={plan.label ? "btn btn-primary btn-full" : `btn btn-full ${styles.dark}`}
                aria-label={`Get started with ${plan.name}`}
                onClick={() => onSelect(plan.name)}
              >
                Get started
              </a>
            </article>
          ))}
        </div>
        <ul className={styles.extras} data-rv="">
          {extras.map(([title, text]) => <li key={title}><b>{title}</b> {text}</li>)}
        </ul>
      </div>
    </section>
  );
}
