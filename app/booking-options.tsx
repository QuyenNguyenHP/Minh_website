"use client";

import { useState, type CSSProperties } from "react";
import styles from "./booking-options.module.css";

const bookingOptions = {
  "One-off": [
    {
      name: "Single edit",
      description: "An edit for one piece of content, from a product demo to a short social video.",
      scope: "One video with delivery formats agreed in the brief.",
    },
    {
      name: "Video batch",
      description: "A set of edits for a campaign, a launch or a series with a consistent style.",
      scope: "Multiple videos from a shared brief.",
    },
  ],
  Ongoing: [
    {
      name: "Monthly editing",
      description: "Editing support for creators and brands with a regular publishing schedule.",
      scope: "A monthly lineup of videos sized to your schedule.",
    },
    {
      name: "Agency support",
      description: "An editing partner for agencies managing several campaigns or client accounts.",
      scope: "Recurring edits shaped around each client's brand and delivery needs.",
    },
  ],
};

const bookingModes = ["One-off", "Ongoing"] as const;
type BookingMode = (typeof bookingModes)[number];
const modeNotes: Record<BookingMode, string> = {
  "One-off": "A single video or a batch",
  Ongoing: "Regular monthly editing",
};
export const editingFormats = bookingModes.flatMap((mode) => bookingOptions[mode].map(({ name }) => name));

export function BookingOptions({ onSelect }: { onSelect: (label: string) => void }) {
  const [mode, setMode] = useState<BookingMode>("One-off");

  return (
    <section className="section" id="packages" aria-labelledby="packages-title">
      <div className="shell">
        <div className="sec-head" data-rv="">
          <p className="eb">Packages<i className="eb-dot" /></p>
          <h2 id="packages-title">Booking options</h2>
          <p>Choose how you’d like to work together. Your quote depends on the scope.</p>
        </div>
        <div className={styles.tiers} data-on={mode} role="group" aria-label="Booking frequency" data-rv="">
          <i className={styles.tiersBg} aria-hidden="true" />
          {bookingModes.map((bookingMode) => (
            <button
              key={bookingMode}
              type="button"
              aria-pressed={mode === bookingMode}
              aria-controls="booking-options-list"
              onClick={() => setMode(bookingMode)}
            >
              <b>{bookingMode}</b>
              <span>{modeNotes[bookingMode]}</span>
            </button>
          ))}
        </div>
        <div id="booking-options-list" className={styles.grid}>
          {bookingOptions[mode].map(({ name, description, scope }, index) => (
            <article className={`${styles.card} glass`} key={name} data-rv="" style={{ "--d": `${index * 90}ms` } as CSSProperties}>
              <h3>{name}</h3>
              <p className={styles.description}>{description}</p>
              <ul className={styles.scope}><li>{scope}</li><li>Quote based on your brief</li></ul>
              <a
                href="#contact"
                className="btn btn-glass btn-full"
                aria-label={`Request a quote for ${name}`}
                onClick={() => onSelect(name)}
              >
                Request a quote
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
