"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clapperboard, Copy, Film, MonitorPlay, Smartphone, X } from "lucide-react";
import { BookingOptions, editingFormats } from "./booking-options";
import { contactEmail, projects, questions, upwork } from "./content";
import { RvAbout } from "./rv-about";
import { RvProcess } from "./rv-process";
import { RvWork } from "./rv-work";

type Project = (typeof projects)[number];
const serviceIcons = [Clapperboard, MonitorPlay, Smartphone, Film];
const tickerWords = ["Product ads", "Captions", "SaaS demos", "Motion graphics", "Creator reels", "Sound design", "Faceless YouTube", "B-roll"];
const delay = (index: number) => ({ "--d": `${index * 90}ms` }) as CSSProperties;

function Eyebrow({ children, pill = false, style }: { children: string; pill?: boolean; style?: CSSProperties }) {
  return <p className={pill ? "pill-eb" : "eb"} data-rv={style ? "" : undefined} style={style}>{children}<i className="eb-dot" /></p>;
}

function Logo() {
  return <>minh k<b>.</b></>;
}

export default function Home() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [comparison, setComparison] = useState(55);
  const [editingFormat, setEditingFormat] = useState("");
  const [showMobileQuote, setShowMobileQuote] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brief, setBrief] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const briefOutput = useRef<HTMLTextAreaElement>(null);
  const about = useRef<HTMLElement>(null);
  const contact = useRef<HTMLElement>(null);
  const visibleProjects = projects;
  const projectIndex = activeProject ? visibleProjects.indexOf(activeProject) : -1;

  useEffect(() => {
    const heroSection = about.current;
    const contactSection = contact.current;
    if (!heroSection || !contactSection) return;
    const observer = new IntersectionObserver(() => {
      setShowMobileQuote(
        heroSection.getBoundingClientRect().bottom <= 64 &&
        contactSection.getBoundingClientRect().top > window.innerHeight,
      );
    });
    observer.observe(heroSection);
    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  // Reveal on scroll and header state.
  useEffect(() => {
    const root = document.documentElement;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let reveal: IntersectionObserver | undefined;
    let added: MutationObserver | undefined;
    if (motion) {
      root.classList.add("mo");
      reveal = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          reveal?.unobserve(entry.target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      const watch = () => document.querySelectorAll("[data-rv]:not(.in)").forEach((element) => reveal?.observe(element));
      watch();
      added = new MutationObserver(watch);
      added.observe(document.body, { childList: true, subtree: true });
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 10);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      reveal?.disconnect();
      added?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.classList.remove("mo");
    };
  }, []);

  function openProject(project: Project) {
    setActiveProject(project);
    dialog.current?.showModal();
  }

  function moveProject(direction: number) {
    const index = (projectIndex + direction + visibleProjects.length) % visibleProjects.length;
    setActiveProject(visibleProjects[index]);
  }

  function selectEditingFormat(format: string) {
    setEditingFormat(format);
    clearBrief();
  }

  function clearBrief() {
    setBrief("");
    setCopyStatus("");
  }

  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBrief([
      "Hi Minh, I'd like a quote for a video editing project.",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${data.get("service")}`,
      ...(editingFormat ? [`Plan: ${editingFormat}`] : []),
      ...(data.get("volume") ? [`Number of videos: ${data.get("volume")}`] : []),
      `Footage or reference: ${data.get("footage") || "Available on request"}`,
      "",
      String(data.get("message")).trim(),
    ].join("\n"));
    setCopyStatus("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Copied.");
    } catch {
      briefOutput.current?.select();
      setCopyStatus("Brief selected. Use your device’s copy command.");
    }
  }

  return (
    <>
      <div className="bgfx" aria-hidden="true"><i /><i /></div>

      <header className={scrolled ? "nav scrolled" : "nav"}>
        <div className="nav-pill">
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <a href="#" className="logo" aria-label="Minh K. home"><Logo /></a>
          <div className="nav-right">
            <a href="#faq" className="nav-faq">FAQ</a>
            <a href="#contact" className="btn btn-primary btn-sm">Get a quote <ArrowRight size={18} /></a>
          </div>
        </div>
      </header>

      <main>
        <RvAbout ref={about} />
        <RvWork onOpen={openProject} />
        <RvProcess />

        <section className="section" id="results" aria-label="Editing demo">
          <div className="shell">
            <div className="comparison" aria-labelledby="comparison-title">
              <div className="sec-head" data-rv="">
                <Eyebrow>Editing demo</Eyebrow>
                <h2 id="comparison-title">Before and after</h2>
                <p>Drag the slider to compare color grading and captions on an illustrative podcast still.</p>
              </div>
              <div className="comparison-panel glass" data-rv="scale">
                <div className="comparison-frame">
                  <img className="before-image" src="/media/short.webp" alt="" width="768" height="512" loading="lazy" />
                  <div className="after-image" style={{ clipPath: `inset(0 0 0 ${comparison}%)` }}>
                    <img src="/media/short.webp" alt="" width="768" height="512" loading="lazy" />
                    <span>The story <strong>starts here.</strong></span>
                  </div>
                  <span className="comparison-divider" style={{ left: `${comparison}%` }} />
                </div>
                <div className="comparison-control">
                  <span>Before</span>
                  <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(event.currentTarget.valueAsNumber)} aria-label="Width of before view" aria-valuetext={`${comparison}% before, ${100 - comparison}% after`} />
                  <span>After</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="section" id="reviews" aria-labelledby="reviews-title">
          <div className="shell">
            <div className="sec-head" data-rv="">
              <Eyebrow>Reviews</Eyebrow>
              <h2 id="reviews-title">Client reviews</h2>
              <p>These reviews come straight from my Upwork profile.</p>
            </div>
            <div className="review-grid">
              <figure className="glass" data-rv="" style={delay(0)}>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>“Minh did an amazing job and was very professional throughout the entire process”</blockquote>
                <figcaption>Edit 2 Videos<span>Verified Upwork review</span></figcaption>
              </figure>
              <figure className="glass" data-rv="" style={delay(1)}>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>“He is a very hard-working person. I&apos;ve worked with him for a very long time”</blockquote>
                <figcaption>Short-form video editing<span>Verified Upwork review</span></figcaption>
              </figure>
            </div>
            <p className="tr-link"><a className="text-link" href={upwork} target="_blank" rel="noreferrer">See my full profile on Upwork</a></p>
          </div>
        </section>

        <div className="ticker">
          <div className="ticker-in">
            {[false, true].map((copy) => tickerWords.map((word) => (
              <Fragment key={`${copy}-${word}`}>
                <span aria-hidden={copy || undefined}>{word}</span>
                <b aria-hidden="true">✦</b>
              </Fragment>
            )))}
          </div>
        </div>

        <section className="section" id="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="sec-head" data-rv="">
              <Eyebrow>Services</Eyebrow>
              <h2 id="services-title">What I edit</h2>
              <p>Four kinds of video, each edited for the platform it’s going to.</p>
            </div>
            <ul className="features">
              {projects.map((project, index) => {
                const Icon = serviceIcons[index];
                return (
                  <li key={project.id} className="glass" data-rv="feat" style={delay(index)}>
                    <div className="feat-top"><span className="ico"><Icon aria-hidden="true" size={22} strokeWidth={1.8} /></span><span className="num">0{index + 1}</span></div>
                    <h3>{project.category}</h3>
                    <p>{project.description}</p>
                    <p className="deliverables">{project.deliverables}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <BookingOptions onSelect={selectEditingFormat} />

        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="shell narrow">
            <div className="sec-head center" data-rv="">
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title">Common questions</h2>
            </div>
            <div className="faq">
              {questions.map(([question, answer], index) => <details key={question} data-rv="" style={delay(index)}><summary>{question}</summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section ref={contact} className="section" id="contact" aria-labelledby="contact-title">
          <div className="shell form-in">
            <div className="form-copy" data-rv="">
              <Eyebrow>Get a quote</Eyebrow>
              <h2 id="contact-title">Let’s talk about your next edit</h2>
              <p>Tell me what you’re making, where it’s going and when you need it.</p>
              <ul className="ticks">
                <li>Vertical and horizontal formats</li>
                <li>Captions, graphics and sound design</li>
                <li>A quote based on your brief</li>
              </ul>
              <a className="text-link" href={upwork} target="_blank" rel="noreferrer">Hire me on Upwork</a>
            </div>
            <div className="form-wrap glass" data-rv="scale">
              <form onSubmit={prepareBrief} onChange={clearBrief}>
                <div className="input-grid">
                  <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
                  <label>Email<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
                </div>
                <label>Project type<select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{projects.map(({ category }) => <option key={category}>{category}</option>)}<option>Other</option></select></label>
                <div className="input-grid">
                  <label>Plan<select name="arrangement" value={editingFormat} onChange={(event) => selectEditingFormat(event.currentTarget.value)}><option value="">No preference</option>{editingFormats.map((format) => <option key={format}>{format}</option>)}</select></label>
                  <label>Number of videos<input name="volume" type="number" min={1} step={1} placeholder="Optional" /></label>
                </div>
                <label>Footage or reference URL <span>(optional)</span><input name="footage" type="url" maxLength={500} placeholder="https://" /></label>
                <label>Project details<textarea name="message" rows={4} required maxLength={3000} placeholder="Include your deadline and the number of videos you need." /></label>
                <button type="submit" className="btn btn-primary">Prepare brief <ArrowRight size={18} /></button>
              </form>
              {brief && <div className="brief-output">
                <label>{contactEmail ? "Your brief is ready to send." : "Your brief is ready to copy into an Upwork message."}<textarea ref={briefOutput} value={brief} readOnly rows={6} /></label>
                <div className="actions">
                  <button className="btn btn-glass" type="button" onClick={copyBrief}><Copy size={16} /> Copy brief</button>
                  {contactEmail
                    ? <a className="btn btn-primary" href={`mailto:${contactEmail}?subject=Video%20editing%20quote&body=${encodeURIComponent(brief)}`}>Open email</a>
                    : <a className="btn btn-primary" href={upwork} target="_blank" rel="noreferrer">Open Upwork <ArrowRight size={18} /></a>}
                </div>
                <span role="status">{copyStatus}</span>
              </div>}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="shell foot-big"><a className="logo" href="#" aria-label="Minh K. home"><Logo /></a></div>
        <div className="shell foot-in">
          <p>© 2026 Minh K.</p>
          <div className="foot-links">
            <a href="#work">Work</a>
            <a href="#contact">Get a quote</a>
            <a href={upwork} target="_blank" rel="noreferrer">Upwork</a>
          </div>
        </div>
      </footer>

      <div className="sticky-cta" hidden={!showMobileQuote}><a className="btn btn-primary btn-full" href="#contact">Get a quote <ArrowRight size={18} /></a></div>

      <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setActiveProject(null)}>
        {activeProject && <div className="dialog-content">
          <button autoFocus className="close-dialog" type="button" onClick={() => dialog.current?.close()} aria-label="Close project"><X size={20} /></button>
          {activeProject.video || activeProject.demoVideo
            ? <video key={activeProject.id} controls playsInline src={activeProject.video || activeProject.demoVideo} poster={activeProject.image} preload="metadata" aria-label={activeProject.title} />
            : <img src={activeProject.image} alt={activeProject.alt} width="768" height="512" />}
          <div>
            <Eyebrow pill>{activeProject.video ? activeProject.category : "Illustrative demo"}</Eyebrow>
            <h2 id="project-title">{activeProject.title}</h2>
            <p>{activeProject.description}</p>
            {visibleProjects.length > 1 && <div className="player-nav" aria-label="Browse video samples">
              <button className="btn btn-glass btn-round" type="button" onClick={() => moveProject(-1)} aria-label="Previous sample"><ChevronLeft size={19} /></button>
              <span aria-live="polite">{projectIndex + 1} of {visibleProjects.length}</span>
              <button className="btn btn-glass btn-round" type="button" onClick={() => moveProject(1)} aria-label="Next sample"><ChevronRight size={19} /></button>
            </div>}
          </div>
        </div>}
      </dialog>
    </>
  );
}
