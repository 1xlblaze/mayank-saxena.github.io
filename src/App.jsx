import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { Seo } from "./components/Seo.jsx";
import { SITE, RESUME_PDF } from "./data/site.js";
import { projects } from "./data/projects.js";
import { jobs, awards, publications } from "./data/experience.js";
import { skillGroups } from "./data/skills.js";

const NAV = [
  ["work", "Work"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["recognition", "Recognition"],
  ["contact", "Contact"],
];

const HERO_STATS = [
  { n: "₹2.47M", l: "annual infra savings" },
  { n: "60%", l: "lower P99 latency" },
  { n: "10K+", l: "concurrent live sessions" },
  { n: "4+ yrs", l: "FinTech & marketplaces" },
];

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((e) => io.observe(e));
    scan();
    // Cards added later (e.g. "Show more", filters) must be observed too, or they stay invisible.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`hdr ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="wrap hdr-in">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">MS</span>
          <span className="brand-name">Mayank Saxena</span>
        </a>
        <nav className="nav" aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-sm" href={RESUME_PDF} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
        <button className="menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <p className="status reveal">
        <span className="dot" /> Open to senior backend &amp; platform roles
      </p>
      <h1 className="hero-title reveal">
        I build backend systems that stay <em>fast</em>, <em>private</em> and <em>cheap to run</em> — at scale.
      </h1>
      <p className="hero-sub reveal">
        Hi, I'm Mayank — {SITE.title} at <strong>Paytm Lending</strong>. I design event-driven services in Go,
        Kafka and Redis, and ship production AI agents that people can actually trust.
      </p>
      <div className="hero-cta reveal">
        <a className="btn btn-primary" href="#work">
          See selected work <Arrow />
        </a>
        <a className="btn" href={`mailto:${SITE.email}`}>
          Get in touch
        </a>
        <a className="link" href={RESUME_PDF} target="_blank" rel="noreferrer">
          Download résumé
        </a>
      </div>
      <dl className="stats reveal">
        {HERO_STATS.map((s) => (
          <div key={s.l} className="stat">
            <dt>{s.n}</dt>
            <dd>{s.l}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SectionHead({ id, kicker, title, intro }) {
  return (
    <div className="shead reveal" id={id}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

function Project({ p, i, card }) {
  const stack = Object.values(p.stackGroups || {}).flat().slice(0, 7);
  const hasDetail = p.problem || p.approach || p.tradeoffs?.length || p.snippet;
  return (
    <article className={`${card ? "pcard" : "proj"} reveal`}>
      <div className="proj-meta">
        <span className="proj-num">{String(i + 1).padStart(2, "0")}</span>
        <span>{p.label}</span>
        {p.isNew && <span className="badge">New</span>}
      </div>
      <div className="proj-body">
        <h3>{p.title}</h3>
        <p className="proj-kicker">{p.kicker}</p>
        <p className="proj-sum">{p.summary}</p>
        <ul className="proj-impact">
          {p.impact.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <ul className="tags">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {(p.demo || p.repo) && (
          <div className="proj-links">
            {p.demo && (
              <a className="btn btn-sm btn-primary" href={p.demo} target="_blank" rel="noreferrer">
                Live demo <Arrow />
              </a>
            )}
            {p.repo && (
              <a className="btn btn-sm" href={p.repo} target="_blank" rel="noreferrer">
                View code
              </a>
            )}
          </div>
        )}
        {hasDetail && (
          <details className="case">
            <summary>
              Read the case study <Arrow />
            </summary>
            <div className="case-in">
              {p.problem && (
                <div>
                  <h4>Problem</h4>
                  <p>{p.problem}</p>
                </div>
              )}
              {p.approach && (
                <div>
                  <h4>Approach</h4>
                  <p>{p.approach}</p>
                </div>
              )}
              {p.tradeoffs?.length > 0 && (
                <div>
                  <h4>Trade-offs</h4>
                  {p.tradeoffs.map((t) => (
                    <p key={t.q}>
                      <strong>{t.q}</strong> {t.a}
                    </p>
                  ))}
                </div>
              )}
              {p.snippet && (
                <div>
                  <h4>
                    {p.snippet.title} <span className="muted">· {p.snippet.language}</span>
                  </h4>
                  <pre>
                    <code>{p.snippet.code}</code>
                  </pre>
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

const isPersonal = (p) => p.filter.includes("Personal");
const COMPANY_FILTERS = ["All", "Paytm", "IndiaMART", "Agentic AI"];

function Work() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const LIMIT = 4;
  const list = useMemo(() => {
    const company = projects.filter((p) => !isPersonal(p));
    return filter === "All" ? company : company.filter((p) => p.filter.includes(filter));
  }, [filter]);
  return (
    <section className="section wrap">
      <SectionHead
        id="work"
        kicker="Professional work"
        title="Systems I've built at Paytm & IndiaMART"
        intro="Production systems running at company scale. Open a case study for the problem, the design, and the trade-offs. Internal names and details are kept at pattern level."
      />
      <div className="filters reveal" role="tablist" aria-label="Filter professional projects">
        {COMPANY_FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? "on" : ""}
            onClick={() => {
              setFilter(f);
              setExpanded(false);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="projs">
        {(expanded ? list : list.slice(0, LIMIT)).map((p, i) => (
          <Project key={p.id} p={p} i={i} />
        ))}
      </div>
      {list.length > LIMIT && (
        <div className="more">
          <button
            className="btn"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded) document.getElementById("work")?.scrollIntoView();
              setExpanded((v) => !v);
            }}
          >
            {expanded ? "Show fewer projects" : `Show ${list.length - LIMIT} more projects`}
          </button>
        </div>
      )}
    </section>
  );
}

function PersonalProjects() {
  const list = projects.filter(isPersonal);
  return (
    <section className="section wrap">
      <SectionHead
        id="projects"
        kicker="Personal projects"
        title="Products I've built on my own"
        intro="Side projects I designed, built and shipped myself, end to end. Most are live, so try the demos."
      />
      <div className="cards">
        {list.map((p, i) => (
          <Project key={p.id} p={p} i={i} card />
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section wrap">
      <SectionHead id="experience" kicker="Experience" title="Where I've worked" />
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.id} className="job reveal">
            <div className="job-side">
              <p className="job-time">{j.time}</p>
              <p className="job-org">{j.org}</p>
            </div>
            <div className="job-main">
              <h3>{j.role}</h3>
              <p className="job-scope">{j.scope}</p>
              <ul className="job-list">
                {j.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="job-metrics">
                {j.metrics.map((m) => (
                  <div key={m.l}>
                    <strong>{m.n}</strong>
                    <span>{m.l}</span>
                  </div>
                ))}
              </div>
              <ul className="tags">
                {j.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="job reveal">
          <div className="job-side">
            <p className="job-time">2018 – 2022</p>
            <p className="job-org">University of Allahabad</p>
          </div>
          <div className="job-main">
            <h3>B.Tech, Computer Science &amp; Engineering</h3>
            <p className="job-scope">CGPA 9.22 / 10 · two IEEE publications</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section className="section wrap">
      <SectionHead id="skills" kicker="Toolkit" title="What I work with" />
      <div className="skills">
        {skillGroups.map((g) => (
          <div key={g.title} className="skill reveal">
            <h3>{g.title}</h3>
            <p>{g.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section className="section wrap">
      <SectionHead id="recognition" kicker="Recognition" title="Awards, papers & talks" />
      <div className="recog">
        <div className="reveal">
          <h3 className="sub">Awards</h3>
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.date + a.title} className={a.highlight ? "hl" : ""}>
                <span>{a.title}</span>
                <span className="muted">{a.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h3 className="sub">Publications &amp; talks</h3>
          <ul className="pubs">
            {publications.map((p) => (
              <li key={p.title}>
                <p className="pub-venue">
                  {p.venue}
                </p>
                <p className="pub-title">{p.title}</p>
                <p className="muted">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };
  return (
    <section className="contact wrap" id="contact">
      <div className="contact-card reveal">
        <p className="kicker">Contact</p>
        <h2>
          Have a hard backend problem? <em>Let's talk.</em>
        </h2>
        <p className="intro">
          I'm open to senior backend, platform and applied-AI roles. The fastest way to reach me is email — I reply
          within a day.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <button className="btn" onClick={copy}>
            {copied ? "Copied ✓" : "Copy email"}
          </button>
        </div>
        <ul className="socials">
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </li>
          <li>
            <a href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
          </li>
          <li>
            <a href={RESUME_PDF} target="_blank" rel="noreferrer">Résumé (PDF)</a>
          </li>
          <li className="muted">{SITE.location}</li>
        </ul>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Seo />
      <a className="skip" href="#work">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <PersonalProjects />
        <Experience />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <footer className="foot wrap">
        <span>© {new Date().getFullYear()} Mayank Saxena</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
