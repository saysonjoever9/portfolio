"use client";
import { useState, useRef, useEffect } from "react";
import { projects } from "./projects";
import D from "./data";
import Cover from "./Cover";
import { Arrow } from "./Brand";
const groups = {
  all: "All",
  web: "Web apps",
  ai: "AI",
  qa: "QA reviews",
};
export default function Work() {
  const [filter, setFilter] = useState("all"),
    [term, setTerm] = useState(""),
    [searching, show] = useState(false);
  const input = useRef(),
    trigger = useRef();
  useEffect(() => {
    function jump() {
      if (location.hash === "#qa") {
        setFilter("qa");
        setTerm("");
        document.querySelector("#projects").scrollIntoView();
      }
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  useEffect(() => {
    if (searching) input.current?.focus({ preventScroll: true });
  }, [searching]);
  function match(values) {
    const text = values.flat().join(" ").toLowerCase();
    return term
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((t) => text.includes(t));
  }
  const cards = projects.filter(
    (p) =>
      (filter === "all" || filter === p.cat) &&
      match([p.name, p.title, p.type, p.stack, p.description, p.solution]),
  );
  const reviews = D.qa.filter(([title, desc]) => match([title, desc]));
  const qa = filter === "qa" || filter === "all";
  const count = cards.length + (qa ? reviews.length : 0);
  function close() {
    show(false);
    setTerm("");
    trigger.current.focus({ preventScroll: true });
  }
  return (
    <section className="wrap block work" id="projects">
      <div className="worktop">
        <h2>
          Selected work<sup>({projects.length})</sup>
        </h2>
        <div className="filters" role="group" aria-label="Filter work" id="qa">
          {Object.entries(groups).map(([key, title]) => (
            <button
              key={key}
              data-f={key}
              aria-pressed={key === filter}
              onClick={() => setFilter(key)}
            >
              {title}
            </button>
          ))}
          <button
            ref={trigger}
            className="search"
            aria-label="Search work"
            aria-expanded={searching}
            onClick={() => (searching ? close() : show(true))}
          >
            <Arrow direction="search" />
          </button>
        </div>
      </div>
      {searching && (
        <div className="lookup">
          <Arrow direction="search" />
          <input
            id="query"
            type="search"
            aria-label="Search work"
            ref={input}
            value={term}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search by project, technology or topic"
          />
          <button onClick={close}>Close</button>
        </div>
      )}
      <span id="results" className="sr-only" role="status">
        {count} {count === 1 ? "result" : "results"}
      </span>
      {!count && (
        <div id="no-results">
          <h3>No matching work</h3>
          <button
            className="btn"
            onClick={() => {
              setTerm("");
              setFilter("all");
              input.current?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div id="cases">
        {cards.map((p) => (
          <article className="case" key={p.slug}>
            <a href={"/work/" + p.slug + "/"}>
              <Cover project={p} />
              <div className="case-name">
                <h3>{p.name}</h3>
                <Arrow />
              </div>
              <p>{p.description}</p>
            </a>
          </article>
        ))}
      </div>
      {qa && reviews.length > 0 && (
        <details className="reviews" open={filter === "qa" || !!term.trim()}>
          <summary>QA reviews ({reviews.length})</summary>
          <p>
            I review usability, accessibility, security and performance using
            manual tests, Playwright, Cypress, Selenium, Postman, JMeter and
            Lighthouse CI.
          </p>
          {reviews.map(([title, desc, url]) => (
            <div className="review" key={title}>
              <strong>{title}</strong>
              <span>{desc}</span>
              {url ? (
                <a href={url} target="_blank" rel="noopener">
                  Website ↗
                </a>
              ) : (
                <small>Local only</small>
              )}
            </div>
          ))}
        </details>
      )}
    </section>
  );
}
