import { forwardRef } from "react";
import { upwork } from "./content";

// About, laid out like the Rivok template's About section (docs/research/components/rv-about.spec.md).
export const RvAbout = forwardRef<HTMLElement>(function RvAbout(_, ref) {
  return (
    <section ref={ref} className="rv rv-about" id="about" aria-labelledby="about-title">
      <figure className="rv-tilt rv-tilt-left" aria-hidden="true"><img src="/media/hero.webp" alt="" width="768" height="512" fetchPriority="high" /></figure>
      <figure className="rv-tilt rv-tilt-right" aria-hidden="true"><img src="/media/short.webp" alt="" width="768" height="512" /></figure>
      <div className="rv-about-title">
        <h1 id="about-title" className="rv-eyebrow">Minh K. · Freelance video editor</h1>
        <p className="rv-about-text">
          I&apos;m Minh, A Video Editor For Brands, Creators And Agencies. I Turn Raw Footage Into Ads, SaaS Demos And Reels With The <em>Right Hook</em>, <em>Clear Pacing</em> And A <em>Story Worth Watching</em>.
        </p>
      </div>
      <a className="stats glass rv-stats" href={upwork} target="_blank" rel="noreferrer" aria-label="View Minh’s Upwork profile">
        <span className="st"><span className="st-val st-badge">Top Rated</span><span className="st-lab">Upwork badge</span></span>
        <span className="st"><span className="st-val">5.0 / 5</span><span className="st-lab">22 Upwork ratings</span></span>
        <span className="st"><span className="st-val">90</span><span className="st-lab">Upwork jobs</span></span>
        <span className="st"><span className="st-val">5 years</span><span className="st-lab">Editing experience</span></span>
      </a>
    </section>
  );
});
