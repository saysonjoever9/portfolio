"use client";
import { useState, useEffect, useRef } from "react";
import D from "./data";
import { Mark, Arrow } from "./Brand";
const links = [
  ["projects", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["recognition", "Certificates"],
  ["services", "Services"],
];
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let chosen;
      try {
        chosen = localStorage.getItem("portfolio-theme");
      } catch {}
      const night = chosen ? chosen === "dark" : preference.matches;
      document.documentElement.dataset.theme = night ? "dark" : "light";
      setDark(night);
    }
    sync();
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    setDark(theme === "dark");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
  }
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="moon"
          d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"
        />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
      </svg>
    </button>
  );
}

export function Header({ detail = false }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState(detail ? "projects" : "");
  const trigger = useRef(null),
    bar = useRef(null);
  useEffect(() => {
    const sections = [...document.querySelectorAll("main>section[id]")];
    function sync() {
      if (!detail)
        setActive(
          sections
            .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.35)
            .at(-1)?.id || "",
        );
    }
    function close(e) {
      if (!bar.current?.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape" && bar.current?.contains(document.activeElement)) {
        setOpen(false);
        trigger.current.focus();
      }
    }
    const events = {
      scroll: sync,
      pointerdown: close,
      focusin: close,
      keydown: escape,
      resize: sync,
    };
    sync();
    for (const [key, fn] of Object.entries(events))
      window.addEventListener(key, fn);
    return () => {
      for (const [key, fn] of Object.entries(events))
        window.removeEventListener(key, fn);
    };
  }, [detail]);
  return (
    <header ref={bar}>
      <div
        className="wrap nav"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <a className="brand" aria-label="JS Devs home" href={detail ? "/" : "#top"}>
          <Mark />
          <span>Devs</span>
        </a>
        <button
          ref={trigger}
          id="mb"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
        <nav aria-label="Main" id="menu" className={open ? "open" : ""}>
          {links.map(([id, name]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={(detail ? "/" : "") + "#" + id}
            >
              {name}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <a className="btn talk" href={detail ? "/#contact" : "#contact"}>
          Let’s talk <Arrow />
        </a>
      </div>
    </header>
  );
}
const options = (items) =>
  items.map((item) => <option key={item}>{item}</option>);
export function Contact() {
  useEffect(() => {
    const option = new URLSearchParams(location.search).get("service");
    if (D.services.some((s) => s.name === option)) setService(option);
  }, []);
  const [service, setService] = useState(""),
    [custom, setCustom] = useState(false),
    [errors, setErrors] = useState({}),
    [status, setStatus] = useState(""),
    [caption, setCaption] = useState("Copy email");
  useEffect(() => {
    const choose = (e) => {
      const value = e.target.closest("[data-service]")?.dataset.service;
      if (value) {
        setService(value);
        setErrors((old) => ({ ...old, service: null }));
      }
    };
    document.addEventListener("click", choose);
    return () => document.removeEventListener("click", choose);
  }, []);
  useEffect(() => {
    if (caption === "Copy email") return;
    const id = setTimeout(() => setCaption("Copy email"), 3500);
    return () => clearTimeout(id);
  }, [caption]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(D.contact.email);
      setCaption("Email copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.querySelector(".mail").firstChild);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      setCaption("Selected • copy manually");
    }
  }
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      d = Object.fromEntries(new FormData(form)),
      next = {};
    if (d.website) return;
    for (const key of ["name", "email", "service", "message"]) {
      d[key] = d[key].trim();
      if (!d[key])
        next[key] =
          key === "service" ? "Choose a service." : "Enter your " + key + ".";
      else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
        next.email = "Enter a valid email address.";
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.elements[first].focus();
      setStatus("Please check the highlighted fields.");
      return;
    }
    const body = [
      "Service: " + service,
      "Budget: " + (custom ? d.budget_custom : d.budget),
      "Timeline: " + d.timeline,
      "",
      d.message,
      "",
      d.name + " (" + d.email + ")",
    ].join("\n");
    setStatus(
      "Review the draft in your email app. If it doesn't open, use the email address above.",
    );
    window.location.href =
      "mailto:" +
      D.contact.email +
      "?subject=" +
      encodeURIComponent("Project inquiry: " + service) +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <section id="contact">
      <div className="wrap contact-wrap">
        <div>
          <div className="contact-head">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let’s work together.</h2>
            </div>
            <p id="resp" className="resp">
              I reply within <strong>two business days</strong> with questions
              or a proposed next step.
            </p>
          </div>
          <div className="email-row">
            <a className="mail" href="mailto:saysonjoever9@gmail.com">
              saysonjoever9@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              id="copy-address"
              onClick={copy}
              aria-live="polite"
            >
              {caption}
            </button>
          </div>
          <aside className="contact-aside" aria-label="Direct links">
            <ul className="links">
              <li>
                <a
                  href="https://github.com/saysonjoever9"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/lance.sayson.58"
                  target="_blank"
                  rel="noopener"
                >
                  Facebook <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="/assets/docs/Joever_Sayson_Resume.pdf"
                  download="Joever_Sayson_Resume.pdf"
                >
                  Download resume (PDF) <span aria-hidden="true">↓</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.semanticscholar.org/author/2442383721"
                  target="_blank"
                  rel="noopener"
                >
                  Semantic Scholar ↗
                </a>
              </li>
            </ul>
            <p className="aside-note">
              Based in General Santos City, Philippines. Working remotely and
              on-site across Region 12.
            </p>
          </aside>
        </div>
        <div className="contact-grid">
          <form
            id="f"
            onSubmit={submit}
            onInput={(e) => {
              setErrors((old) => ({ ...old, [e.target.name]: null }));
              setStatus("");
            }}
            noValidate
          >
            <div className="row2">
              <label>
                Name
                <input
                  name="name"
                  aria-invalid={!!errors.name}
                  aria-describedby="error-name"
                  autoComplete="name"
                  maxLength="100"
                  required
                />
                <span className="err" id="error-name" aria-live="polite">
                  {errors.name}
                </span>
              </label>
              <label>
                Email
                <input
                  name="email"
                  aria-invalid={!!errors.email}
                  aria-describedby="error-email"
                  type="email"
                  autoComplete="email"
                  maxLength="150"
                  required
                />
                <span className="err" id="error-email" aria-live="polite">
                  {errors.email}
                </span>
              </label>
            </div>
            <label>
              Service you need
              <select
                name="service"
                aria-invalid={!!errors.service}
                aria-describedby="error-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                <option value="">Choose a service</option>
                {D.services.map((s) => (
                  <option key={s.name}>{s.name}</option>
                ))}
              </select>
              <span className="err" id="error-service" aria-live="polite">
                {errors.service}
              </span>
            </label>
            <div className="row2">
              <label>
                Budget in PHP (optional)
                <select
                  name="budget"
                  onChange={(e) => setCustom(e.target.value === "other")}
                >
                  {options(D.contact.budgets)}
                  <option value="other">Enter my own budget</option>
                </select>
                <input
                  name="budget_custom"
                  aria-label="Custom budget"
                  id="budgetCustom"
                  maxLength="60"
                  placeholder="Type your budget, e.g. PHP 50,000"
                  hidden={!custom}
                />
              </label>
              <label>
                Timeline (optional)
                <select name="timeline">{options(D.contact.timelines)}</select>
              </label>
            </div>
            <label>
              Project description
              <textarea
                name="message"
                aria-invalid={!!errors.message}
                aria-describedby="error-message"
                rows="4"
                maxLength="3000"
                placeholder="What problem are you trying to solve, who will use it, and what does success look like?"
                required
              ></textarea>
              <span className="err" id="error-message" aria-live="polite">
                {errors.message}
              </span>
            </label>
            <label className="hp" aria-hidden="true">
              Leave empty
              <input name="website" tabIndex="-1" autoComplete="off" />
            </label>
            <div className="form-foot">
              <button id="send" className="btn" type="submit">
                Create email draft <span aria-hidden="true">↗</span>
              </button>
              <span className="form-note">
                Review and send the draft in your email app.
              </span>
            </div>
            <p id="fs" role="status">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
