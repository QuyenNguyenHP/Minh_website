"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Clapperboard, Copy, Film, Menu, MonitorPlay, Play, Plus, Smartphone, X } from "lucide-react";
import { BookingOptions, editingFormats } from "./booking-options";
import { contactEmail, projects, questions, upwork } from "./content";

type Project = (typeof projects)[number];
const categories = ["All", ...projects.map((project) => project.category)];
const serviceIcons = [Clapperboard, MonitorPlay, Smartphone, Film];
const timeline = [
  ["28%", "44%", "18%"],
  ["15%", "24%", "33%", "18%"],
  ["38%", "13%", "40%"],
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [comparison, setComparison] = useState(55);
  const [editingFormat, setEditingFormat] = useState("");
  const [showMobileQuote, setShowMobileQuote] = useState(false);
  const [brief, setBrief] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const briefOutput = useRef<HTMLTextAreaElement>(null);
  const hero = useRef<HTMLElement>(null);
  const contact = useRef<HTMLElement>(null);
  const visibleProjects = projects.filter((project) => filter === "All" || filter === project.category);
  const projectIndex = activeProject ? visibleProjects.indexOf(activeProject) : -1;

  useEffect(() => {
    const heroSection = hero.current;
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
      ...(editingFormat ? [`Editing arrangement: ${editingFormat}`] : []),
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
      <header className="site-header">
        <div className="shell nav-wrap">
          <a href="#" className="brand" aria-label="Minh K. home"><span className="brand-mark"><Clapperboard size={18} /></span> MINH K<span className="accent">.</span></a>
          <button type="button" className="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav id="site-nav" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
            <a href="#contact" className="button button-small" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section ref={hero} className="hero shell" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-line" /> Freelance video editor</p>
            <h1 id="hero-title">Good footage.<br /><em>Better edits.</em></h1>
            <p className="hero-description">I’m Minh K. I edit ads, SaaS demos and social videos for brands, creators and agencies.</p>
            <div className="actions">
              <a href="#work" className="button">Explore my work <ArrowDown size={18} /></a>
              <a href="#contact" className="button button-outline">Get a quote <ArrowUpRight size={18} /></a>
            </div>
          </div>
          <figure className="editor-frame">
            <figcaption><span><Clapperboard size={15} /> EDITING STUDIO</span><span className="frame-tag">ILLUSTRATION</span></figcaption>
            <img src="/media/hero.webp" alt="Illustration of a video editing workstation" width="768" height="512" fetchPriority="high" />
            <div className="timeline" aria-hidden="true">
              <div className="time-labels"><span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span></div>
              {timeline.map((track, index) => <div className={`track track-${index}`} key={index}>{track.map((width, clip) => <span key={clip} style={{width}} />)}</div>)}
              <div className="playhead" />
            </div>
          </figure>
        </section>

        <div className="shell"><a className="proof-strip" href={upwork} target="_blank" rel="noreferrer" aria-label="View Minh’s Upwork profile">
          <span><strong>Top Rated</strong><small>Upwork</small></span>
          <span><strong>5.0 / 5</strong><small>22 Upwork ratings</small></span>
          <span><strong>90</strong><small>Upwork jobs</small></span>
          <span><strong>5 years</strong><small>Editing experience</small></span>
        </a></div>

        <section className="shell section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work<span className="accent">.</span></h2>
            <a className="text-link" href={upwork} target="_blank" rel="noreferrer">Portfolio on Upwork <ArrowUpRight size={16} /></a>
          </div>
          <div className="filters" aria-label="Filter work">
            {categories.map((category) => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <button className="project" key={project.id} type="button" onClick={() => openProject(project)} aria-haspopup="dialog">
                <span className="project-image">
                  <img src={project.image} alt={project.alt} width="768" height="512" loading="lazy" />
                  {!project.video && <span className="project-label">Illustrative demo</span>}
                  <span className="project-icon">{project.video || project.demoVideo ? <Play size={20} /> : <ArrowUpRight size={21} />}</span>
                </span>
                <span className="project-caption"><small>{project.category}</small><strong>{project.title}</strong></span>
              </button>
            ))}
          </div>
        </section>

        <section className="shell comparison" aria-labelledby="comparison-title">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Editing demo</p>
            <h2 id="comparison-title">Before &amp; after<span className="accent">.</span></h2>
            <p>Drag the slider to compare color grading and captions on an illustrative podcast still.</p>
          </div>
          <div className="comparison-panel">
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
        </section>

        <section className="section band" id="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="services-title">What I edit<span className="accent">.</span></h2>
            </div>
            <div className="service-grid">
              {projects.map((project, index) => {
                const Icon = serviceIcons[index];
                return <article key={project.id}><Icon aria-hidden="true" size={26} /><h3>{project.category}</h3><p>{project.description}</p><p className="deliverables">{project.deliverables}</p></article>;
              })}
            </div>
          </div>
        </section>

        <section className="shell section" id="reviews" aria-labelledby="reviews-title">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> Upwork feedback</p><h2 id="reviews-title">Client reviews<span className="accent">.</span></h2></div><a className="text-link" href={upwork} target="_blank" rel="noreferrer">Read on Upwork <ArrowUpRight size={16} /></a></div>
          <div className="review-grid">
            <figure><span className="stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“Minh did an amazing job and was very professional throughout the entire process”</blockquote><figcaption>Upwork client · Edit 2 Videos</figcaption></figure>
            <figure><span className="stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“He is a very hard-working person. I've worked with him for a very long time”</blockquote><figcaption>Upwork client · Short-form video editing</figcaption></figure>
          </div>
        </section>

        <section className="section band" id="process" aria-labelledby="process-title">
          <div className="shell process-grid">
            <div>
              <h2 id="process-title">How it works<span className="accent">.</span></h2>
              <ol>
                <li><h3>Share the brief</h3><p>Tell me the goal, platform, and what footage you have.</p></li>
                <li><h3>Agree on the scope</h3><p>We’ll confirm the deliverables, deadline, and quote.</p></li>
                <li><h3>Review the edit</h3><p>Send feedback on the first cut, then get the finished files.</p></li>
              </ol>
            </div>
            <div className="faq">
              <h2>Common questions</h2>
              {questions.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <BookingOptions onSelect={selectEditingFormat} />

        <section ref={contact} className="shell section contact" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow"><span className="eyebrow-line" /> Get a quote</p><h2 id="contact-title">Let’s talk about<br />your next edit<span className="accent">.</span></h2><p>Tell me what you’re making, where it’s going and when you need it.</p><a className="text-link" href={upwork} target="_blank" rel="noreferrer">Hire me on Upwork <ArrowUpRight size={16} /></a></div>
          <div className="form-wrap">
            <form onSubmit={prepareBrief} onChange={clearBrief}>
              <div className="input-grid">
                <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
                <label>Email<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
              </div>
              <label>Project type<select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{projects.map(({category}) => <option key={category}>{category}</option>)}<option>Other</option></select></label>
              <div className="input-grid">
                <label>Editing arrangement<select name="arrangement" value={editingFormat} onChange={(event) => selectEditingFormat(event.currentTarget.value)}><option value="">No preference</option>{editingFormats.map((format) => <option key={format}>{format}</option>)}</select></label>
                <label>Number of videos<input name="volume" type="number" min={1} step={1} placeholder="Optional" /></label>
              </div>
              <label>Footage or reference URL <span>(optional)</span><input name="footage" type="url" maxLength={500} placeholder="https://" /></label>
              <label>Project details<textarea name="message" rows={4} required maxLength={3000} placeholder="Include your deadline and the number of videos you need." /></label>
              <button type="submit" className="button">Prepare brief <ArrowUpRight size={17} /></button>
            </form>
            {brief && <div className="brief-output">
              <label>{contactEmail ? "Your brief is ready to send." : "Your brief is ready to copy into an Upwork message."}<textarea ref={briefOutput} value={brief} readOnly rows={6} /></label>
              <div className="actions">
                <button className="button button-outline" type="button" onClick={copyBrief}><Copy size={16} /> Copy brief</button>
                {contactEmail
                  ? <a className="button" href={`mailto:${contactEmail}?subject=Video%20editing%20quote&body=${encodeURIComponent(brief)}`}>Open email</a>
                  : <a className="button" href={upwork} target="_blank" rel="noreferrer">Open Upwork <ArrowUpRight size={16} /></a>}
              </div>
              <span role="status">{copyStatus}</span>
            </div>}
          </div>
        </section>
      </main>

      <footer><div className="shell"><a className="brand" href="#"><span className="brand-mark"><Clapperboard size={18} /></span> MINH K<span className="accent">.</span></a><a className="text-link" href={upwork} target="_blank" rel="noreferrer">Upwork <ArrowUpRight size={16} /></a></div></footer>

      {showMobileQuote && <a className="button mobile-quote" href="#contact">Get a quote <ArrowUpRight size={17} /></a>}

      <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setActiveProject(null)}>
        {activeProject && <div className="dialog-content">
          <button autoFocus className="close-dialog" type="button" onClick={() => dialog.current?.close()} aria-label="Close project"><X size={22} /></button>
          {activeProject.video || activeProject.demoVideo
            ? <video key={activeProject.id} controls playsInline src={activeProject.video || activeProject.demoVideo} poster={activeProject.image} preload="metadata" aria-label={activeProject.title} />
            : <img src={activeProject.image} alt={activeProject.alt} width="768" height="512" />}
          <div>
            <p className="eyebrow">{activeProject.video ? activeProject.category : "Illustrative demo"}</p>
            <h2 id="project-title">{activeProject.title}</h2>
            <p>{activeProject.description}</p>
            {visibleProjects.length > 1 && <div className="player-nav" aria-label="Browse video samples">
              <button className="button button-outline" type="button" onClick={() => moveProject(-1)} aria-label="Previous sample"><ChevronLeft size={19} /></button>
              <span aria-live="polite">{projectIndex + 1} of {visibleProjects.length}</span>
              <button className="button button-outline" type="button" onClick={() => moveProject(1)} aria-label="Next sample"><ChevronRight size={19} /></button>
            </div>}
          </div>
        </div>}
      </dialog>
    </>
  );
}
