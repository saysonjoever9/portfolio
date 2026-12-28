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
  const num = (n) => String(n + 1);
  const toggle = () => h("span", { class: "toggle", "aria-hidden": "true" });

  /* ---------- components ---------- */
  const Service = (s, i) =>
    h(
      "details",
      { class: "svc-item" },
      h(
        "summary",
        {},
        h("span", { class: "svc-no" }, num(i)),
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

  const Flip = (c) => {
    const front = c.image
      ? h(
          "div",
          { class: "flip-face flip-front has-image" },
          h("img", {
            src: c.image,
            alt: c.imageAlt || c.title,
            loading: "lazy",
            decoding: "async",
            width: "1000",
            height: "625",
          }),
        )
      : h(
          "div",
          { class: "flip-face flip-front flip-poster" },
          h("span", { class: "fp-kicker" }, c.kind),
          h("strong", { class: "fp-title" }, c.title),
        );
    const back = h(
      "div",
      { class: "flip-face flip-back", "aria-hidden": "true" },
      h(
        "div",
        { class: "fb-block" },
        h("span", { class: "fb-k" }, "System flow"),
        h(
          "ol",
          { class: "flow fb-flow" },
          (c.flow || []).map((f) => h("li", {}, f)),
        ),
      ),
      c.stack
        ? h(
            "div",
            { class: "fb-block" },
            h("span", { class: "fb-k" }, "Stack"),
            list("tags fb-tags", c.stack),
          )
        : "",
    );
    return h(
      "div",
      { class: "flip", "data-flip": c.title },
      h(
        "div",
        { class: "flip-stage" },
        h("div", { class: "flip-inner" }, front, back),
        h(
          "button",
          {
            class: "flip-btn",
            type: "button",
            "aria-pressed": "false",
            "aria-label": "Flip preview: " + c.title,
          },
          h(
            "span",
            { class: "flip-chip" },
            h("span", { "aria-hidden": "true" }, "↻"),
            h("span", { class: "flip-txt" }, "Flip preview"),
          ),
        ),
      ),
    );
  };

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
          h("span", { class: "case-no" }, num(i)),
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
          Flip(c),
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

  /* the Sumobot award sits in the recognition header, not in the yearly list */
  const AwardFeature = (award) => {
    const cert = $("#medalCert"),
      lvl = $("#medalLvl"),
      meta = $("#medalMeta");
    if (!cert || !award) return;
    cert.replaceChildren(CertButton(award, "award"));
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
  /* project preview flip */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".flip-btn");
    if (!b) return;
    const wrap = b.closest(".flip");
    const on = wrap.classList.toggle("is-flipped");
    const front = $(".flip-front", wrap),
      back = $(".flip-back", wrap);
    b.setAttribute("aria-pressed", String(on));
    $(".flip-txt", b).textContent = on ? "Show preview" : "Flip preview";
    b.setAttribute(
      "aria-label",
      (on ? "Show front preview: " : "Flip preview: ") +
        (wrap.dataset.flip || ""),
    );
    if (on) {
      front.setAttribute("aria-hidden", "true");
      back.removeAttribute("aria-hidden");
    } else {
      front.removeAttribute("aria-hidden");
      back.setAttribute("aria-hidden", "true");
    }
  });
  mount("qaList", D.qa.map(QARow));
  const qaCount = $("#qaCount");
  if (qaCount) qaCount.textContent = D.qa.length + " evaluations";
  mount("jobs", D.experience.map(Job));
  AwardFeature(D.awardCert);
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
    const openKey = b.dataset.open;
    const c =
      openKey === "feat"
        ? D.featuredCert
        : openKey === "award"
          ? D.awardCert
          : D.certs[+openKey];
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
  addEventListener("resize", () => {
    if (innerWidth > 1080 && menu.classList.contains("open")) setMenu(false);
  });

  const navLinks = $$("#menu a:not(.menu-cta)"),
    secs = navLinks.map((a) => $(a.getAttribute("href")));
  const pill = $(".nav-pill"),
    navEl = $("nav"),
    navMenu = $("#menu"),
    menuLinks = $$("#menu > li > a:not(.menu-cta)");
  let pillHover = null;
  const placePill = (a) => {
    if (!pill || !navEl) return;
    if (!a || innerWidth <= 1080) {
      pill.style.opacity = "0";
      return;
    }
    const nr = navEl.getBoundingClientRect(),
      r = a.getBoundingClientRect();
    pill.style.width = r.width.toFixed(1) + "px";
    pill.style.transform =
      "translate3d(" +
      (r.left - nr.left).toFixed(1) +
      "px," +
      (r.top - nr.top + (r.height - 36) / 2).toFixed(1) +
      "px,0)";
    pill.style.opacity = "1";
  };
  const activeLink = () =>
    menuLinks.find((a) => a.getAttribute("aria-current") === "true") || null;
  const syncPill = () => placePill(pillHover || activeLink());
  if (pill && menuLinks.length) {
    menuLinks.forEach((a) => {
      a.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch" || innerWidth <= 1080) return;
        pillHover = a;
        placePill(a);
      });
      a.addEventListener("focus", () => {
        if (innerWidth <= 1080) return;
        pillHover = a;
        placePill(a);
      });
    });
    navMenu.addEventListener("pointerleave", () => {
      pillHover = null;
      placePill(activeLink());
    });
    navMenu.addEventListener("focusout", (e) => {
      if (!navMenu.contains(e.relatedTarget)) {
        pillHover = null;
        placePill(activeLink());
      }
    });
    addEventListener("resize", () => {
      pillHover = null;
      syncPill();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncPill);
    }
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) => a.removeAttribute("aria-current"));
          const i = secs.indexOf(e.target);
          if (i > -1) navLinks[i].setAttribute("aria-current", "true");
          syncPill();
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

  /* header state, hero parallax and back-to-top visibility */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const topBtn = $("#top-btn");
  const header = $("#site-header");
  const hero = $(".hero");
  let ticking = false;

  /* liquid cursor reveal on the hero portrait + magnetic calls to action */
  if (!reduce && finePointer && hero) {
    const portrait = $(".portrait", hero);
    if (portrait) {
      let tx = 0,
        ty = 0,
        cx = 0,
        cy = 0,
        on = false,
        rafId = 0;
      const drawLiquid = () => {
        rafId = 0;
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        if (Math.abs(tx - cx) < 0.3) cx = tx;
        if (Math.abs(ty - cy) < 0.3) cy = ty;
        portrait.style.setProperty("--lx", cx.toFixed(1) + "px");
        portrait.style.setProperty("--ly", cy.toFixed(1) + "px");
        if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
          rafId = requestAnimationFrame(drawLiquid);
        }
      };
      const kickLiquid = () => {
        if (!rafId) rafId = requestAnimationFrame(drawLiquid);
      };
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = portrait.getBoundingClientRect();
        tx = Math.min(Math.max(e.clientX - r.left, -260), r.width + 260);
        ty = Math.min(Math.max(e.clientY - r.top, -260), r.height + 260);
        if (!on) {
          on = true;
          cx = tx;
          cy = ty;
          hero.classList.add("liquid-on");
        }
        kickLiquid();
      });
      const stopLiquid = () => {
        if (!on) return;
        on = false;
        hero.classList.remove("liquid-on");
      };
      hero.addEventListener("pointerleave", stopLiquid);
      addEventListener("blur", stopLiquid);
    }

    $$(".acts .btn, .explore, #site-header .cta, #contact .mail, #send").forEach(
      (el) => {
        const strength = el.classList.contains("mail") ? 9 : 5;
        const move = (e) => {
          if (e.pointerType === "touch") return;
          const r = el.getBoundingClientRect();
          const curX = parseFloat(el.style.getPropertyValue("--mag-x")) || 0;
          const curY = parseFloat(el.style.getPropertyValue("--mag-y")) || 0;
          const baseLeft = r.left - curX,
            baseTop = r.top - curY;
          const dx = r.width
            ? (e.clientX - (baseLeft + r.width / 2)) / (r.width / 2)
            : 0;
          const dy = r.height
            ? (e.clientY - (baseTop + r.height / 2)) / (r.height / 2)
            : 0;
          el.style.setProperty(
            "--mag-x",
            (Math.max(-1, Math.min(1, dx)) * strength).toFixed(2) + "px",
          );
          el.style.setProperty(
            "--mag-y",
            (Math.max(-1, Math.min(1, dy)) * strength * 0.8).toFixed(2) + "px",
          );
        };
        const reset = () => {
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        };
        el.addEventListener("pointerenter", move);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", reset);
        el.addEventListener("pointercancel", reset);
        el.addEventListener("blur", reset);
      },
    );
  }

  /* scroll reveal: blocks come in as they enter, and re-arm once fully
     off-screen so both scrolling down and scrolling up replay the motion */
  if (!reduce && "IntersectionObserver" in window) {
    const rv = [];
    const addRv = (el, variant = "up", delay = 0) => {
      if (!el || el.hasAttribute("data-rv")) return;
      el.setAttribute("data-rv", variant);
      if (delay) el.style.setProperty("--rv-delay", delay + "ms");
      rv.push(el);
    };
    const addGroup = (els, step = 60, max = 260, start = 0, variant = "up") =>
      $$(els).forEach((el, i) =>
        addRv(el, variant, start + Math.min(i * step, max)),
      );

    $$(".sec-head").forEach((head) => {
      addRv($(".eyebrow", head), "fade");
      addRv($("h2", head), "up", 30);
      addRv($(".intro", head), "up", 110);
    });
    addGroup("#services .svc-item", 45, 270, 0, "clip");
    addGroup(".filters button", 40, 120);
    addGroup("#cases .case", 70, 210);
    addRv($("#qa"), "up", 80);

    addRv($("#about > .wrap > .eyebrow"), "fade");
    addRv($("#about .statement"), "up", 40);
    $$("#about .prose p").forEach((p, i) => addRv(p, "up", i * 70));
    addRv($("#about .two .label"), "up", 80);
    $$("#about .layers li").forEach((li, i) =>
      addRv(li, "up", 140 + i * 55),
    );
    addRv($("#about .about-research"), "zoom", 40);

    addGroup("#disciplines .disc", 70, 280, 0, "clip");
    addRv($("#expertise .sub"), "up");
    addGroup("#boards li", 55, 220);

    addGroup("#jobs .job", 70, 210);

    addRv($("#recognition .medal-feat"), "zoom");
    addRv($("#certFeatured .cert-feat"), "up", 40);
    addRv($("#recognition .sub"), "up");
    addGroup("#certGroups .cert-year", 70, 140);

    addGroup("#steps li", 65, 260);

    addGroup("#engage .engage-item", 65, 195);
    addRv($("#engagement .sub"), "up");
    addGroup("#estimate li", 65, 195);
    addRv($("#engagement .cta-row"), "up", 40);

    addRv($("#contact .contact-head .eyebrow"), "fade");
    addRv($("#contact .contact-head h2"), "up", 30);
    addRv($("#contact .resp"), "up", 110);
    addRv($("#contact .mail"), "up", 40);
    addRv($("#f"), "up", 80);
    addRv($("#contact .contact-aside"), "up", 160);

    addRv($("footer .footer-brand"), "fade");
    addRv($("footer .footer-loc"), "up", 50);
    addRv($("footer #y"), "fade", 110);

    if (rv.length) {
      document.documentElement.classList.add("reveal-ready");
      const showObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("is-in");
          });
        },
        { rootMargin: "-64px 0px -8% 0px", threshold: 0.01 },
      );
      const hideObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) entry.target.classList.remove("is-in");
          });
        },
        { rootMargin: "0px", threshold: 0 },
      );
      rv.forEach((el) => {
        showObs.observe(el);
        hideObs.observe(el);
      });
    }
  }

  const updateTop = () => {
    const sy = document.documentElement.scrollTop || document.body.scrollTop;
    topBtn.classList.toggle("show", sy > 900);
    if (header) header.classList.toggle("scrolled", sy > 12);
    if (hero && !reduce) {
      const span = Math.max(1, hero.offsetHeight * 0.9);
      hero.style.setProperty(
        "--hp",
        Math.min(1, Math.max(0, sy / span)).toFixed(4),
      );
    }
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
  addEventListener(
    "resize",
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
