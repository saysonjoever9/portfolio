/* Background: faint circuit traces with signal pulses. Ties to the hardware-software theme.
   Static when reduced motion is requested; pauses when the tab is hidden. */
(function () {
  "use strict";
  const cv = document.getElementById("bg");
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CELL = 56;
  let W,
    H,
    traces = [],
    raf = 0,
    last = 0,
    line,
    pulse;

  const rnd = (n) => Math.floor(Math.random() * n);

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement);
    line = css.getPropertyValue("--bd").trim();
    pulse = css.getPropertyValue("--blue").trim();
    const cols = Math.floor(W / CELL),
      rows = Math.floor(H / CELL);
    const count = Math.max(5, Math.min(12, Math.round(W / 140)));
    traces = [];
    for (let t = 0; t < count; t++) {
      let x = rnd(cols),
        y = rnd(rows),
        dir = rnd(2); // 0 horizontal, 1 vertical
      const pts = [[x * CELL, y * CELL]];
      for (let s = 0; s < 3 + rnd(3); s++) {
        const step = (2 + rnd(5)) * (Math.random() < 0.5 ? -1 : 1);
        if (dir) y = Math.max(0, Math.min(rows, y + step));
        else x = Math.max(0, Math.min(cols, x + step));
        pts.push([x * CELL, y * CELL]);
        dir = 1 - dir;
      }
      let len = 0;
      const seg = [];
      for (let i = 1; i < pts.length; i++) {
        const l =
          Math.abs(pts[i][0] - pts[i - 1][0]) +
          Math.abs(pts[i][1] - pts[i - 1][1]);
        seg.push(l);
        len += l;
      }
      traces.push({
        pts,
        seg,
        len,
        pos: Math.random() * len,
        speed: 40 + rnd(50),
      });
    }
  }

  function at(t, d) {
    // point at distance d along trace
    for (let i = 0; i < t.seg.length; i++) {
      if (d <= t.seg[i]) {
        const f = t.seg[i] ? d / t.seg[i] : 0,
          a = t.pts[i],
          b = t.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      d -= t.seg[i];
    }
    return t.pts[t.pts.length - 1];
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = line;
    ctx.fillStyle = line;
    ctx.globalAlpha = 0.32;
    traces.forEach((t) => {
      ctx.beginPath();
      t.pts.forEach((p, i) =>
        i
          ? ctx.lineTo(p[0] + 0.5, p[1] + 0.5)
          : ctx.moveTo(p[0] + 0.5, p[1] + 0.5),
      );
      ctx.stroke();
      [t.pts[0], t.pts[t.pts.length - 1]].forEach((p) =>
        ctx.strokeRect(p[0] - 3, p[1] - 3, 6, 6),
      );
    });
    if (still) return;
    ctx.strokeStyle = pulse;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.45;
    traces.forEach((t) => {
      const tail = Math.max(0, t.pos - 36),
        a = at(t, tail),
        b = at(t, t.pos);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      t.pts.forEach((p, i) => {
        /* keep corners between tail and head */
        const d = t.seg.slice(0, i).reduce((s, v) => s + v, 0);
        if (d > tail && d < t.pos) ctx.lineTo(p[0], p[1]);
      });
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    });
  }

  function frame(ts) {
    const dt = Math.min((ts - last) / 1000, 0.05);
    last = ts;
    traces.forEach((t) => {
      t.pos += t.speed * dt;
      if (t.pos > t.len + 36) t.pos = 0;
    });
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (still || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  build();
  draw();
  start();
  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      build();
      draw();
    }, 150);
  });
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    build();
    draw();
  });
})();
