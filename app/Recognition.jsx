"use client";
import { useState, useRef, Fragment } from "react";
import D from "./data";
const fields = {
  event: "Event",
  date: "Date",
  venue: "Venue",
  theme: "Theme",
  published: "Published in",
  manuscript: "Manuscript",
  authors: "Authors",
  issn: "ISSN",
  issuer: "Issued by",
  signed: "Signed by",
};
function Info({ item }) {
  return (
    <div className="cert-info">
      <p className="lvl">
        {[item.level, item.type].filter(Boolean).join(" · ")}
      </p>
      {item === D.awardCert ? (
        <>
          <h3 className="medal">1st place, R12 ICpEP.SE Sumobot, 2026</h3>
          <p className="medal-sub">
            Regional champion, Region 12 (SOCCSKSARGEN). Robotics, embedded
            programming and hardware integration under competition pressure.
          </p>
        </>
      ) : (
        <h3>{item.title}</h3>
      )}
      <dl>
        {Object.entries(fields).map(
          ([key, label]) =>
            item[key] && (
              <Fragment key={key}>
                <dt>{label}</dt>
                <dd>{item[key]}</dd>
              </Fragment>
            ),
        )}
      </dl>
    </div>
  );
}
const featured = [D.awardCert, D.featuredCert];
const years = [...new Set(D.certs.map((c) => c.year))].sort((a, b) => b - a);
export default function Recognition() {
  const [expanded, setExpanded] = useState(false);
  const [year, setYear] = useState(0),
    [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const gallery = year ? D.certs.filter((c) => c.year === year) : D.certs;
  const items = expanded ? [...featured, ...gallery] : featured;
  const current = items[index];
  function open(i) {
    setIndex(i);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }
  function step(direction) {
    setIndex((i) => (i + direction + items.length) % items.length);
    dialog.current.scrollTop = 0;
  }
  return (
    <section
      id="recognition"
      className="wrap block"
      aria-labelledby="certHeading"
    >
      <div className="recognition-intro">
        <div>
          <span className="eyebrow">Credentials</span>
          <h2 id="certHeading">Recognition</h2>
        </div>
        <p>
          A regional robotics championship, a peer-reviewed publication and ten
          conference certificates.
        </p>
      </div>
      {featured.map((c, i) => (
        <article
          className={"feature-doc " + (i === 0 ? "prize" : "research")}
          key={c.full}
          id={i === 1 ? "certFeatured" : undefined}
        >
          <button
            type="button"
            className="feature-scan"
            aria-haspopup="dialog"
            aria-label={"View certificate for " + c.title}
            onClick={() => open(i)}
          >
            <img
              src={c.full}
              width={c.w || 1600}
              height={c.h || 1200}
              alt={c.title}
              loading="lazy"
            />
            <span>View certificate ↗</span>
          </button>
          <div>
            <Info item={c} />
            {i === 1 && (
              <a
                href="https://doi.org/10.54536/ajaset.v10i2.7712"
                className="under"
                target="_blank"
                rel="noopener"
              >
                Read the paper ↗
              </a>
            )}
          </div>
        </article>
      ))}
      <details
        className="reviews"
        onToggle={(event) => setExpanded(event.currentTarget.open)}
      >
        <summary>Conference certificates ({D.certs.length})</summary>
        <div
          className="filters cert-filters"
          role="group"
          aria-label="Filter certificates by year"
        >
          {[0, ...years].map((y) => (
            <button
              type="button"
              key={y}
              aria-pressed={year === y}
              onClick={() => setYear(y)}
            >
              {y || "All"}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {gallery.length}{" "}
          {gallery.length === 1 ? "certificate" : "certificates"}{" "}
          {year || "across all years"}
        </span>
        <div className="cert-grid">
          {gallery.map((c, i) => (
            <button
              type="button"
              className="credential"
              key={c.full}
              aria-haspopup="dialog"
              onClick={() => open(i + featured.length)}
            >
              <span className="cert-frame">
                <img loading="lazy" src={c.img} alt="" />
                <span className="expand" aria-hidden="true">
                  ↗
                </span>
              </span>
              <small>
                {c.year} · {c.type.replace("Certificate of ", "")}
              </small>
              <strong>{c.title}</strong>
            </button>
          ))}
        </div>
      </details>
      <dialog
        ref={dialog}
        id="certDialog"
        aria-label="Certificate viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="viewer-bar">
          {items.length > 1 && (
            <button aria-label="Previous certificate" onClick={() => step(-1)}>
              ←
            </button>
          )}
          <small aria-live="polite">
            {index + 1} / {items.length}
          </small>
          {items.length > 1 && (
            <button aria-label="Next certificate" onClick={() => step(1)}>
              →
            </button>
          )}
          <button className="x" onClick={() => dialog.current.close()}>
            Close ×
          </button>
        </div>
        {current && (
          <div className="viewer-content">
            <a
              className="document-link"
              href={current.full}
              target="_blank"
              rel="noopener"
              aria-label="Open full-size certificate in a new tab"
            >
              <img key={current.full} src={current.full} alt={current.title} />
            </a>
            <a
              className="under"
              href={current.full}
              target="_blank"
              rel="noopener"
            >
              Open full size ↗
            </a>
            <Info item={current} />
          </div>
        )}
      </dialog>
    </section>
  );
}
