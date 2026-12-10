"use client";

import { useState } from "react";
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
export const editingFormats = bookingModes.flatMap((mode) => bookingOptions[mode].map(({ name }) => name));

export function BookingOptions({ onSelect }: { onSelect: (label: string) => void }) {
  const [mode, setMode] = useState<BookingMode>("One-off");

  return (
    <section className="shell section" id="packages" aria-labelledby="packages-title">
      <div className="section-heading">
        <div>
          <h2 id="packages-title">Booking options<span className="accent">.</span></h2>
          <p className={styles.intro}>Choose how you’d like to work together. Your quote depends on the scope.</p>
        </div>
      </div>
      <div className="filters" role="group" aria-label="Booking frequency">
        {bookingModes.map((bookingMode) => (
          <button
            key={bookingMode}
            type="button"
            aria-pressed={mode === bookingMode}
            aria-controls="booking-options-list"
            onClick={() => setMode(bookingMode)}
          >
            {bookingMode}
          </button>
        ))}
      </div>
      <div id="booking-options-list" className={styles.grid}>
        {bookingOptions[mode].map(({ name, description, scope }) => (
          <article className={styles.card} key={name}>
            <h3>{name}</h3>
            <p className={styles.description}>{description}</p>
            <p className={styles.scope}>{scope}</p>
            <a
              href="#contact"
              className="button button-outline"
              aria-label={`Request a quote for ${name}`}
              onClick={() => onSelect(name)}
            >
              Request a quote
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
