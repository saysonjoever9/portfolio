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
      ([k, v]) => v !== undefined && v !== "" && n.setAttribute(k, v),
    );
    kids
      .flat()
      .forEach((k) =>
        n.append(k instanceof Node ? k : document.createTextNode(k)),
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

  /* ---------- components ---------- */
  const Discipline = ([name, text]) =>
    h("div", { class: "disc" }, h("h3", {}, name), h("p", {}, text));
  const Board = ([name, spec]) =>
    h("li", {}, h("strong", {}, name), h("span", {}, spec));

  const CaseStudy = (c, i) =>
    h(
      "article",
      { class: "case" + (i % 2 ? " flip" : ""), "data-cat": c.cat },
      h(
        "header",
        {},
        h("p", { class: "kind" }, c.kind),
        h("h3", {}, c.title),
        list("tags", c.stack),
      ),
      h(
        "div",
        { class: "body" },
        h("section", {}, h("h4", {}, "Problem"), h("p", {}, c.problem)),
        h("section", {}, h("h4", {}, "Solution"), h("p", {}, c.solution)),
        c.role
          ? h("section", {}, h("h4", {}, "My contribution"), list("", c.role))
          : "",
        c.url
          ? h(
              "p",
              {},
              h("a", { href: c.url, rel: "noopener" }, "View the live site"),
            )
          : "",
        c.flow
          ? h(
              "ol",
              { class: "flow", "aria-label": "System flow" },
              c.flow.map((f) => h("li", {}, f)),
            )
          : "",
      ),
    );

  const QARow = ([name, note, url]) => {
    const inner = [
      h("strong", {}, name),
      h("span", {}, note),
      h("span", { class: "st" }, url ? "Live site" : "Localhost only"),
    ];
    return h(
      "li",
      {},
      url ? h("a", { href: url, rel: "noopener" }, inner) : h("div", {}, inner),
    );
  };

  const Job = ([when, role, org, text]) =>
    h(
      "li",
      { class: "job" },
      h("time", {}, when),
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
      ["Issued by", c.issuer],
      ["Signed by", c.signed],
    ]
      .filter((r) => r[1])
      .flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)]);

  const Thumb = (c, big) =>
    c.img
      ? h("img", {
          src: c.img,
          alt: c.type + ": " + c.title,
          loading: "lazy",
          width: "1400",
          height: "1000",
        })
      : h("span", { class: "noimg" }, "No photo");

  const CertFeatured = (c) =>
    h(
      "article",
      { class: "cert-feat" },
      h(
        "button",
        {
          class: "cert-img",
          type: "button",
          "aria-label": "Enlarge certificate: " + c.title,
          "data-open": "feat",
        },
        Thumb(c, true),
      ),
      h(
        "div",
        {},
        h("p", { class: "lvl" }, c.level + ". " + c.type),
        h("h3", {}, c.title),
        h("dl", {}, Meta(c)),
      ),
    );

  const CertRow = (c, i) =>
    h(
      "li",
      {},
      h(
        c.img ? "button" : "div",
        c.img
          ? { type: "button", class: "cert-row", "data-open": i }
          : { class: "cert-row" },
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
          c.level + ", " + c.type.replace("Certificate of ", "").toLowerCase(),
        ),
      ),
    );

  const CertGroup = (year, items) =>
    h(
      "section",
      { class: "cert-year" },
      h("h4", {}, String(year)),
      h(
        "ul",
        {},
        items.map(([c, i]) => CertRow(c, i)),
      ),
    );

  /* ---------- render ---------- */
  mount("disciplines", D.expertise.map(Discipline));
  mount("boards", D.hardware.map(Board));
  mount("cases", D.cases.map(CaseStudy));
  mount("qaList", D.qa.map(QARow));
  mount("jobs", D.experience.map(Job));
  mount("certFeatured", [CertFeatured(D.featuredCert)]);
  const years = [...new Set(D.certs.map((c) => c.year))];
  mount(
    "certGroups",
    years.map((y) =>
      CertGroup(
        y,
        D.certs.map((c, i) => [c, i]).filter(([c]) => c.year === y),
      ),
    ),
  );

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
    dImg.src = c.img;
    dImg.alt = c.type + ": " + c.title;
    dTitle.textContent = c.title;
    dLvl.textContent = c.level + ". " + c.type;
    dMeta.replaceChildren(...Meta(c));
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });
  dlg.addEventListener("close", () => lastBtn && lastBtn.focus());
  mount("steps", D.process.map(Step));

  /* ---------- behaviour ---------- */
  const y = $("#y");
  if (y) y.textContent = "© " + new Date().getFullYear();

  const mb = $("#mb"),
    menu = $("#menu");
  const setMenu = (o) => {
    menu.classList.toggle("open", o);
    mb.setAttribute("aria-expanded", o);
  };
  mb.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("a", menu).forEach((a) =>
    a.addEventListener("click", () => setMenu(false)),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
      mb.focus();
    }
  });

  const links = $$("a", menu),
    secs = links.map((a) => $(a.getAttribute("href")));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => a.removeAttribute("aria-current"));
          const i = secs.indexOf(e.target);
          if (i > -1) links[i].setAttribute("aria-current", "true");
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
      fb.forEach((x) => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.f;
      $$(".case").forEach(
        (c) => (c.hidden = !(f === "all" || c.dataset.cat === f)),
      );
      qa.hidden = !(f === "all" || f === "qa");
    }),
  );

  /* contact form: validate, honeypot, then open a prefilled email (no fake submit) */
  const form = $("#f"),
    status = $("#fs");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    const d = {};
    $$("input:not([name=website]),textarea", form).forEach((i) => {
      const v = i.value.trim(),
        err = i.parentNode.querySelector(".err");
      d[i.name] = v;
      let m = "";
      if (!v) m = "Enter your " + i.name + ".";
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
    location.href =
      "mailto:saysonjoever9@gmail.com?subject=" +
      encodeURIComponent(d.subject) +
      "&body=" +
      encodeURIComponent(d.message + "\n\n" + d.name + " (" + d.email + ")");
  });
})();
