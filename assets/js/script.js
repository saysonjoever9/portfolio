/* Components render from DATA (data.js). No dependencies. */
(function () {
  "use strict";
  const D = window.DATA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* h("div", {class:"x"}, child, "text") */
  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(
      ([k, v]) => v !== undefined && v !== null && v !== "" && n.setAttribute(k, v),
    );
    kids
      .flat()
      .filter((k) => k !== null && k !== undefined && k !== false && k !== "")
      .forEach((k) =>
        n.append(k instanceof Node ? k : document.createTextNode(String(k))),
      );
    return n;
  }
  const list = (cls, items, tag = "li") =>
    h(
      "ul",
      { class: cls },
      items.map((t) => h(tag, {}, t)),
    );
  const mount = (id, nodes) => {
    const el = document.getElementById(id);
    if (el) el.replaceChildren(...nodes);
  };
  const pad2 = (n) => String(n + 1).padStart(2, "0");
  const toggle = () => h("span", { class: "toggle", "aria-hidden": "true" });

  /* ---------- components ---------- */
  const Service = (s, i) =>
    h(
      "details",
      { class: "svc-item" },
      h(
        "summary",
        {},
        h("span", { class: "svc-no" }, pad2(i)),
        h("h3", { class: "svc-name" }, s.name),
        toggle(),
      ),
      h(
        "div",
        { class: "svc-panel" },
        h(
          "dl",
          {},
          h("dt", {}, "Problem it solves"),
          h("dd", {}, s.solves),
          h("dt", {}, "Who it is for"),
          h("dd", {}, s.who),
          h("dt", {}, "What you receive"),
          h("dd", {}, s.delivers),
          h("dt", {}, "What changes"),
          h("dd", {}, s.benefit),
        ),
        h(
          "a",
          { class: "svc-link", href: "#contact", "data-service": s.name },
          "Discuss this service ",
          h("span", { "aria-hidden": "true" }, "→"),
        ),
      ),
    );

  const Engagement = ([title, text, good]) =>
    h(
      "li",
      { class: "engage-item" },
      h("h3", {}, title),
      h("div", {}, h("p", {}, text), h("p", { class: "good" }, good)),
    );

  const Discipline = ([name, text]) =>
    h("div", { class: "disc" }, h("h3", {}, name), h("p", {}, text));
  const Board = ([name, spec]) =>
    h("li", {}, h("strong", {}, name), h("span", {}, spec));

  const CaseStudy = (c, i) =>
    h(
      "article",
      { class: "case", "data-cat": c.cat },
      h(
        "details",
        { class: "case-details", open: i === 0 ? "open" : undefined },
        h(
          "summary",
          {},
          h("span", { class: "case-no" }, pad2(i)),
          h(
            "span",
            { class: "case-sum" },
            h(
              "span",
              { class: "case-meta" },
              h("span", { class: "kind" }, c.kind),
              c.url
                ? h(
                    "a",
                    {
                      class: "case-live",
                      href: c.url,
                      target: "_blank",
                      rel: "noopener",
                    },
                    "Live site ",
                    h("span", { "aria-hidden": "true" }, "↗"),
                  )
                : "",
            ),
            h("h3", {}, c.title),
            c.summary
              ? h("span", { class: "case-summary-text" }, c.summary)
              : "",
          ),
          toggle(),
        ),
        h(
          "div",
          { class: "case-body" },
          c.image
            ? h(
                "figure",
                { class: "case-shot" },
                h("img", {
                  src: c.image,
                  alt: c.imageAlt || c.title,
                  loading: "lazy",
                  decoding: "async",
                  width: "1000",
                  height: "625",
                }),
              )
            : "",
          c.stack ? list("tags", c.stack) : "",
          h(
            "div",
            { class: "case-grid" },
            h("section", {}, h("h4", {}, "Problem"), h("p", {}, c.problem)),
            h("section", {}, h("h4", {}, "Solution"), h("p", {}, c.solution)),
          ),
          c.outcome
            ? h("p", { class: "case-outcome" }, c.outcome)
            : "",
          c.role
            ? h(
                "section",
                { class: "case-role" },
                h("h4", {}, "My contribution"),
                list("", c.role),
              )
            : "",
          c.flow
            ? h(
                "div",
                { class: "case-flow" },
                h("h4", {}, "System flow"),
                h(
                  "ol",
                  { class: "flow" },
                  c.flow.map((f) => h("li", {}, f)),
                ),
              )
            : "",
          h(
            "div",
            { class: "case-foot" },
            c.url
              ? h(
                  "a",
                  {
                    class: "link-arrow",
                    href: c.url,
                    target: "_blank",
                    rel: "noopener",
                  },
                  "View the live site ",
                  h("span", { "aria-hidden": "true" }, "↗"),
                )
              : "",
            c.svc
              ? h(
                  "a",
                  {
                    class: "case-svc",
                    href: "#contact",
                    "data-service": c.svc,
                  },
                  "Related service: " + c.svc + " ",
                  h("span", { "aria-hidden": "true" }, "→"),
                )
              : "",
          ),
        ),
      ),
    );

  const QARow = ([name, note, url]) => {
    const inner = [
      h(
        "strong",
        {},
        name,
        h("span", { class: "sr-only" }, url ? " (opens in a new tab)" : ""),
      ),
      h("span", { class: "qa-desc" }, note),
      h("span", { class: "st" }, url ? "Live site" : "Localhost only"),
    ];
    return h(
      "li",
      {},
      url
        ? h(
            "a",
            { href: url, target: "_blank", rel: "noopener" },
            inner,
          )
        : h("div", {}, inner),
    );
  };

  const Job = ([when, role, org, text, logo]) =>
    h(
      "li",
      { class: "job" },
      h(
        "div",
        { class: "jobhead" },
        logo
          ? h("img", {
              class: "logo",
              src: logo,
              alt: org.split(",")[0] + " logo",
              loading: "lazy",
              width: "44",
              height: "44",
            })
          : "",
        h("time", {}, when),
      ),
      h(
        "div",
        {},
        h("h3", {}, role),
        h("p", { class: "org" }, org),
        h("p", {}, text),
      ),
    );

  const Step = ([t, d]) => h("li", {}, h("h3", {}, t), h("p", {}, d));

  const Meta = (c) =>
    [
      ["Event", c.event],
      ["Date", c.date],
      ["Venue", c.venue],
      ["Theme", c.theme],
      ["Published in", c.published],
      ["Manuscript", c.manuscript],
      ["Authors", c.authors],
      ["ISSN", c.issn],
      ["Issued by", c.issuer],
      ["Signed by", c.signed],
    ]
      .filter((r) => r[1])
      .flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)]);

  const certLabel = (c) =>
    [c.level, c.type].filter(Boolean).join(" · ");

  const Thumb = (c, big) => {
    const src = big ? c.full || c.img : c.img || c.full;
    if (!src) return h("span", { class: "noimg" }, "No photo");
    const attrs = {
      src,
      alt: c.type + ": " + c.title,
      loading: "lazy",
      decoding: "async",
    };
    if (big && c.w && c.h) {
      attrs.width = c.w;
      attrs.height = c.h;
    }
    return h("img", attrs);
  };

  const CertButton = (c, key) =>
    h(
      "button",
      {
        class: "cert-img",
        type: "button",
        "aria-label": "Enlarge certificate: " + c.title,
        "data-open": key,
      },
      Thumb(c, true),
      h("span", { class: "zoom", "aria-hidden": "true" }, "View certificate ↗"),
    );

  const CertFeatured = (c) =>
    h(
      "article",
      { class: "cert-feat" },
      CertButton(c, "feat"),
      h(
        "div",
        { class: "cert-info" },
        h("p", { class: "lvl" }, certLabel(c)),
        h("h3", {}, c.title),
        h("dl", {}, Meta(c)),
      ),
    );

  /* the Sumobot award shares its certificate with the first award row */
  const AwardFeature = (award, i) => {
    const cert = $("#medalCert"),
      lvl = $("#medalLvl"),
      meta = $("#medalMeta");
    if (!cert || i < 0) return;
    cert.replaceChildren(CertButton(award, i));
    if (lvl) lvl.textContent = certLabel(award);
    if (meta) meta.replaceChildren(...Meta(award));
  };

  const CertRow = (c, i) => {
    const inner = [
      h("span", { class: "cert-thumb" }, Thumb(c)),
      h(
        "span",
        { class: "cert-txt" },
        h("strong", {}, c.title),
        h("span", {}, (c.event ? c.event + ". " : "") + c.date),
      ),
      h(
        "span",
        { class: "cert-tag" },
        [
          c.level,
          c.type ? c.type.replace("Certificate of ", "").toLowerCase() : "",
        ]
          .filter(Boolean)
          .join(" · "),
      ),
    ];
    return h(
      "li",
      {},
      c.img || c.full
        ? h(
            "button",
            { type: "button", class: "cert-row", "data-open": i },
            inner,
          )
        : h("div", { class: "cert-row" }, inner),
    );
  };

  const CertGroup = (year, items, open) =>
    h(
      "details",
      { class: "cert-year", open: open ? "open" : undefined },
      h(
        "summary",
        {},
        h("span", { class: "year" }, String(year)),
        h(
          "span",
          { class: "count" },
          items.length + (items.length === 1 ? " certificate" : " certificates"),
        ),
        toggle(),
      ),
      h(
        "ul",
        {},
        items.map(([c, i]) => CertRow(c, i)),
      ),
    );

  /* ---------- render ---------- */
  mount("services-list", D.services.map(Service));
  mount("disciplines", D.expertise.map(Discipline));
  mount("boards", D.hardware.map(Board));
  mount("cases", D.cases.map(CaseStudy));
  /* the live-site chip sits inside <summary>: open it without toggling the row */
  const openLive = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(e.currentTarget.href, "_blank", "noopener");
  };
  $$(".case-live").forEach((a) => {
    a.addEventListener("click", openLive);
    a.setAttribute("aria-label", "Open " + a.closest(".case-sum").querySelector("h3").textContent + " live site (opens in a new tab)");
  });
  mount("qaList", D.qa.map(QARow));
  const qaCount = $("#qaCount");
  if (qaCount) qaCount.textContent = D.qa.length + " evaluations";
  mount("jobs", D.experience.map(Job));
  AwardFeature(
    D.certs.find((c) => c.type === "Certificate of First Place"),
    D.certs.findIndex((c) => c.type === "Certificate of First Place"),
  );
  mount("certFeatured", [CertFeatured(D.featuredCert)]);
  const years = [...new Set(D.certs.map((c) => c.year))];
  mount(
    "certGroups",
    years.map((y, yi) =>
      CertGroup(
        y,
        D.certs.map((c, i) => [c, i]).filter(([c]) => c.year === y),
        yi === 0,
      ),
    ),
  );
  mount("steps", D.process.map(Step));
  mount("engage", D.engage.map(Engagement));
  mount("estimate", D.estimate.map(Step));

  /* certificate viewer: native <dialog> gives focus trap and Esc to close */
  const dlg = document.getElementById("certDialog");
  const dImg = $("img", dlg),
    dTitle = $("h3", dlg),
    dMeta = $("dl", dlg),
    dLvl = $(".lvl", dlg);
  let lastBtn;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const c =
      b.dataset.open === "feat" ? D.featuredCert : D.certs[+b.dataset.open];
    lastBtn = b;
    dImg.src = c.full || c.img;
    dImg.alt = c.type + ": " + c.title;
    dTitle.textContent = c.title;
    dLvl.textContent = certLabel(c);
    dMeta.replaceChildren(...Meta(c));
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });
  dlg.addEventListener("close", () => lastBtn && lastBtn.focus());

  /* fill the form dropdowns from DATA; budget has an "enter my own" option */
  const OTHER = "__other";
  const form = $("#f");
  const fill = (name, items, other) => {
    const sel = form.elements[name];
    const opts = items.map((t) => h("option", { value: t }, t));
    if (other)
      opts.push(h("option", { value: OTHER }, "Other, I will type my own"));
    sel.append(...opts);
  };
  fill(
    "service",
    D.services.map((s) => s.name),
  );
  fill("budget", D.contact.budgets, true);
  fill("timeline", D.contact.timelines);
  $$("[data-service]").forEach((a) =>
    a.addEventListener("click", () => {
      form.elements.service.value = a.dataset.service;
    }),
  );
  const custom = $("#budgetCustom");
  form.elements.budget.addEventListener("change", (e) => {
    const on = e.target.value === OTHER;
    custom.hidden = !on;
    if (on) custom.focus();
    else custom.value = "";
  });

  /* ---------- behaviour ---------- */
  const y = $("#y");
  if (y) y.textContent = "© " + new Date().getFullYear();

  const mb = $("#mb"),
    menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    mb.setAttribute("aria-expanded", String(open));
    mb.textContent = open ? "Close" : "Menu";
  };
  mb.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("a", menu).forEach((a) =>
    a.addEventListener("click", () => setMenu(false)),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      mb.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !e.target.closest("nav"))
      setMenu(false);
  });

  const navLinks = $$("#menu a:not(.menu-cta)"),
    secs = navLinks.map((a) => $(a.getAttribute("href")));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) => a.removeAttribute("aria-current"));
          const i = secs.indexOf(e.target);
          if (i > -1) navLinks[i].setAttribute("aria-current", "true");
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    secs.forEach((s) => s && io.observe(s));
  }

  /* project filter: cases by category, QA list under its own filter */
  const fb = $$(".filters button"),
    qa = $("#qa");
  fb.forEach((b) =>
    b.addEventListener("click", () => {
      fb.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const f = b.dataset.f;
      $$(".case").forEach(
        (c) => (c.hidden = !(f === "all" || c.dataset.cat === f)),
      );
      qa.hidden = !(f === "all" || f === "qa");
      if (f === "qa") qa.open = true;
    }),
  );

  /* back-to-top visibility */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const topBtn = $("#top-btn");
  let ticking = false;
  const updateTop = () => {
    topBtn.classList.toggle("show", document.documentElement.scrollTop > 900);
    ticking = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateTop);
    },
    { passive: true },
  );
  updateTop();
  topBtn.addEventListener("click", () =>
    scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }),
  );

  /* open collapsed sections while printing */
  const openedForPrint = [];
  addEventListener("beforeprint", () => {
    $$("details").forEach((d) => {
      if (!d.open) {
        d.open = true;
        openedForPrint.push(d);
      }
    });
  });
  addEventListener("afterprint", () => {
    openedForPrint.splice(0).forEach((d) => (d.open = false));
  });

  /* contact form: validate, honeypot, then open a prefilled email (no fake submit) */
  const status = $("#fs");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    const d = {};
    $$(
      "input:not([name=website]):not([name=budget_custom]),textarea,select[name=service]",
      form,
    ).forEach((i) => {
      const v = i.value.trim(),
        err = i.parentNode.querySelector(".err");
      d[i.name] = v;
      let m = "";
      if (!v)
        m =
          i.tagName === "SELECT"
            ? "Choose a service."
            : "Enter your " + i.name + ".";
      else if (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        m = "Enter a valid email, like name@example.com.";
      i.setAttribute("aria-invalid", !!m);
      err.textContent = m;
      if (m) ok = false;
    });
    if (!ok) {
      status.textContent = "Fix the marked fields and try again.";
      $("[aria-invalid=true]", form).focus();
      return;
    }
    if (form.website.value) return;
    status.textContent =
      "Opening your email app with the message filled in. If nothing opens, write to saysonjoever9@gmail.com.";
    const bv =
      form.budget.value === OTHER ? custom.value.trim() : form.budget.value;
    const lines = [
      "Service: " + d.service,
      bv ? "Budget: " + bv : "",
      form.timeline.value ? "Timeline: " + form.timeline.value : "",
    ].filter(Boolean);
    location.href =
      "mailto:saysonjoever9@gmail.com?subject=" +
      encodeURIComponent("Project inquiry: " + d.service) +
      "&body=" +
      encodeURIComponent(
        lines.join("\n") +
          "\n\n" +
          d.message +
          "\n\n" +
          d.name +
          " (" +
          d.email +
          ")",
      );
  });
})();
