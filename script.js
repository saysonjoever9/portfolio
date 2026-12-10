/* Components render from DATA (data.js). No dependencies. */
(function() {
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
            "ul", { class: cls },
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
            "article", { class: "case" + (i % 2 ? " flip" : ""), "data-cat": c.cat },
            h(
                "header", {},
                h("p", { class: "kind" }, c.kind),
                h("h3", {}, c.title),
                list("tags", c.stack),
            ),
            h(
                "div", { class: "body" },
                h("section", {}, h("h4", {}, "Problem"), h("p", {}, c.problem)),
                h("section", {}, h("h4", {}, "Solution"), h("p", {}, c.solution)),
                c.role ?
                h("section", {}, h("h4", {}, "My contribution"), list("", c.role)) :
                "",
                c.url ?
                h(
                    "p", {},
                    h("a", { href: c.url, rel: "noopener" }, "View the live site"),
                ) :
                "",
                c.flow ?
                h(
                    "ol", { class: "flow", "aria-label": "System flow" },
                    c.flow.map((f) => h("li", {}, f)),
                ) :
                "",
            ),
        );

    const QARow = ([name, note, url]) => {
        const inner = [
            h("strong", {}, name),
            h("span", {}, note),
            h("span", { class: "st" }, url ? "Live site" : "Localhost only"),
        ];
        return h(
            "li", {},
            url ? h("a", { href: url, rel: "noopener" }, inner) : h("div", {}, inner),
        );
    };

    const Job = ([when, role, org, text, logo]) =>
        h(
            "li", { class: "job" },
            h(
                "div", { class: "jobhead" },
                logo ?
                h("img", {
                    class: "logo",
                    src: logo,
                    alt: org.split(",")[0] + " logo",
                    loading: "lazy",
                    width: "56",
                    height: "56",
                }) :
                "",
                h("time", {}, when),
            ),
            h(
                "div", {},
                h("h3", {}, role),
                h("p", { class: "org" }, org),
                h("p", {}, text),
            ),
        );

    const Step = ([t, d]) => h("li", {}, h("h3", {}, t), h("p", {}, d));

    const Meta = (c) => [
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
        c.img ?
        h("img", {
            src: c.img,
            alt: c.type + ": " + c.title,
            loading: "lazy",
            width: "1400",
            height: "1000",
        }) :
        h("span", { class: "noimg" }, "No photo");

    const CertFeatured = (c) =>
        h(
            "article", { class: "cert-feat" },
            h(
                "button", {
                    class: "cert-img",
                    type: "button",
                    "aria-label": "Enlarge certificate: " + c.title,
                    "data-open": "feat",
                },
                Thumb(c, true),
            ),
            h(
                "div", {},
                h("p", { class: "lvl" }, c.level + ". " + c.type),
                h("h3", {}, c.title),
                h("dl", {}, Meta(c)),
            ),
        );

    const CertRow = (c, i) =>
        h(
            "li", {},
            h(
                c.img ? "button" : "div",
                c.img ?
                { type: "button", class: "cert-row", "data-open": i } :
                { class: "cert-row" },
                h("span", { class: "cert-thumb" }, Thumb(c)),
                h(
                    "span", { class: "cert-txt" },
                    h("strong", {}, c.title),
                    h("span", {}, (c.event ? c.event + ". " : "") + c.date),
                ),
                h(
                    "span", { class: "cert-tag" },
                    c.level + ", " + c.type.replace("Certificate of ", "").toLowerCase(),
                ),
            ),
        );

    const CertGroup = (year, items) =>
        h(
            "section", { class: "cert-year" },
            h("h4", {}, String(year)),
            h(
                "ul", {},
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
            }), { rootMargin: "-40% 0px -55% 0px" },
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

    /* scroll reveal: fade sections in as they enter the viewport */
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = $$("main > section");
    if (!reduce && "IntersectionObserver" in window) {
        revealEls.forEach((s) => s.classList.add("reveal"));
        const ro = new IntersectionObserver(
            (es) =>
            es.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    ro.unobserve(e.target);
                }
            }), { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
        );
        revealEls.forEach((s) => ro.observe(s));
    }

    /* scroll progress bar + back-to-top visibility */
    const bar = $("#progress"),
        topBtn = $("#top-btn");
    const onScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const p = max > 0 ? (doc.scrollTop / max) * 100 : 0;
        if (bar) bar.style.width = p + "%";
        if (topBtn) topBtn.classList.toggle("show", doc.scrollTop > 600);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (topBtn)
        topBtn.addEventListener("click", () =>
            scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }),
        );

    /* animated stat counters in the hero */
    const counters = $$("[data-count]");
    const runCount = (el) => {
        const target = +el.dataset.count,
            suffix = el.dataset.suffix || "";
        if (reduce) {
            el.textContent = target + suffix;
            return;
        }
        const dur = 1100,
            t0 = performance.now();
        const tick = (t) => {
            const f = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - f, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (f < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if (counters.length) {
        if ("IntersectionObserver" in window) {
            const co = new IntersectionObserver(
                (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        runCount(e.target);
                        co.unobserve(e.target);
                    }
                }), { threshold: 0.5 },
            );
            counters.forEach((c) => co.observe(c));
        } else counters.forEach(runCount);
    }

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
                i.tagName === "SELECT" ?
                "Choose a service." :
                "Enter your " + i.name + ".";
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