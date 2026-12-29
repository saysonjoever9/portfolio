"use client";
import { useRef, useState } from "react";
import { MathUtils, Matrix4 } from "three";

// Orthographic projection. SVG keeps the etched details sharp at any pixel density.
function projection(yaw, pitch) {
  const m = new Matrix4()
    .makeRotationX(-pitch)
    .multiply(new Matrix4().makeRotationY(yaw)).elements;
  const plane = (u, v, x, y, z) =>
    "matrix(" +
    [
      m[u],
      m[u + 1],
      m[v],
      m[v + 1],
      m[0] * x + m[4] * y + m[8] * z,
      m[1] * x + m[5] * y + m[9] * z,
    ].join(" ") +
    ")";
  return {
    top: plane(0, 8, -108, 0, -82),
    front: plane(0, 4, -108, 0, 82),
    side: plane(8, 4, 108, 0, -82),
    lift: m[5],
    dx: m[8],
    dy: m[9],
  };
}
const marks = [
  "M-18-12h36v24h-36zM-18-5h36M-6-5v17",
  "M-10-9l-10 9 10 9M10-9l10 9-10 9M5-14l-10 28",
  "M-18 12l11-24L6 7l12-18M-18 12l24-5M-7-12l25 1",
  "M-16-10a16 5 0 1 0 32 0a16 5 0 1 0-32 0v20a16 5 0 0 0 32 0v-20M-16 0a16 5 0 0 0 32 0",
  "M-14-12h28v24h-28zM-6-5h12V5H-6zM-20 0h6M14 0h6M0-18v6M0 12v6",
];
function Face({ index, on }) {
  return (
    <>
      <rect
        width="216"
        height="164"
        rx="17"
        fill={on ? "url(#ember)" : "url(#ceramic)"}
        stroke={on ? "#ffbb85" : "#fff"}
        strokeWidth="2"
      />
      <rect
        x="7"
        y="7"
        width="202"
        height="150"
        rx="12"
        stroke={on ? "#ffe6bb" : "#8b93a2"}
        strokeOpacity=".55"
        fill="none"
      />
      {[18, 198].flatMap((x) =>
        [18, 146].map((y) => (
          <g key={x + ":" + y}>
            <circle
              cx={x}
              cy={y}
              r="4.2"
              fill="#333842"
              stroke="#fff9"
              strokeWidth="1.4"
            />
            <path d={`M${x - 2} ${y + 1}l4-2`} stroke="#9b9ea4" />
          </g>
        )),
      )}
      <g transform="translate(108 82)">
        {[0, 90, 180, 270].map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle})`}
            stroke={on ? "#fff5df" : "#87909c"}
            opacity=".7"
          >
            {[-2, -1, 0, 1, 2].map((n) => (
              <g key={n}>
                <path
                  d={`M${n * 8} 28v10l${n * 8} 12v${16 - Math.abs(n) * 4}`}
                  fill="none"
                  strokeWidth="1.4"
                />
                <circle
                  cx={n * 16}
                  cy={66 - Math.abs(n) * 4}
                  r="2"
                  fill="currentColor"
                />
              </g>
            ))}
          </g>
        ))}
        <rect
          x="-34"
          y="-28"
          width="68"
          height="60"
          rx="12"
          fill="#101421"
          opacity=".42"
        />
        <rect
          x="-34"
          y="-32"
          width="68"
          height="60"
          rx="12"
          fill="url(#chip)"
          stroke="#fff9"
          strokeWidth="1.6"
        />
        <path
          d={marks[index]}
          transform="translate(0 -2)"
          stroke="#fff"
          fill="none"
          strokeWidth="3.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}
export default function Scene({ active, choose }) {
  const drag = useRef(null);
  const [[yaw, pitch], rotate] = useState([-0.56, 0.425]);
  const p = projection(yaw, pitch);
  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      yaw,
      pitch,
      id: e.pointerId,
      index: e.target.closest("[data-layer]")?.dataset.layer,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const x = e.clientX - d.x,
      y = e.clientY - d.y;
    if (Math.hypot(x, y) < 5 && !d.moved) return;
    d.moved = true;
    rotate([
      MathUtils.clamp(d.yaw + x * 0.006, -1.16, -0.15),
      MathUtils.clamp(d.pitch - y * 0.004, 0.23, 0.54),
    ]);
  }
  function finish(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    if (!d.moved && d.index != null) choose(Number(d.index));
    drag.current = null;
  }
  return (
    <svg
      viewBox="0 0 400 360"
      aria-hidden="true"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onLostPointerCapture={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <defs>
        {[
          ["ember", "#ffb36b", "#ff5019", "#ed3c08"],
          ["ceramic", "#ffffff", "#edeef1", "#b8c0cb"],
          ["chip", "#525865", "#252934", "#12151e"],
          ["rim", "#6f7889", "#ecf0f3", "#969eae"],
          ["copper", "#ad2c07", "#ff8b46", "#e3400b"],
        ].map(([id, a, b, c]) => (
          <linearGradient
            key={id}
            id={id}
            x2="1"
            y2={["rim", "copper"].includes(id) ? "0" : "1"}
          >
            <stop stopColor={a} />
            <stop offset=".46" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </linearGradient>
        ))}
        <radialGradient id="footprint">
          <stop stopColor="#121723" stopOpacity=".42" />
          <stop offset="1" stopColor="#121723" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="305" rx="156" ry="44" fill="url(#footprint)" />
      {[4, 3, 2, 1, 0].map((i) => {
        const on = i === active;
        const push = on ? 42 : 0;
        const y = 165 + (i - 2) * 39 + (i === active ? 0 : i < active ? -9 : 9);
        return (
          <g
            key={i}
            data-layer={i}
            className="module"
            style={{
              transform: `translate(${206 + p.dx * push}px,${y + p.dy * push}px)`,
            }}
          >
            <g>
              {[22, 19, 16, 13, 10, 7, 4, 1].map((n) => (
                <rect
                  key={n}
                  x="0"
                  y="0"
                  width="216"
                  height="164"
                  rx="17"
                  transform={`translate(0 ${n * p.lift}) ${p.top}`}
                  fill={
                    n === 22 ? "#333945" : on ? "url(#copper)" : "url(#rim)"
                  }
                />
              ))}
            </g>
            <g transform={p.front}>
              <rect
                x="17"
                width="182"
                height="19"
                fill={on ? "#dd390a" : "#a9b0bc"}
              />
              {Array.from({ length: 11 }, (_, n) => (
                <rect
                  key={n}
                  x={136 + 5 * n}
                  y="6"
                  width="2.5"
                  height="9"
                  rx="1.2"
                  fill="#343640"
                />
              ))}
              <rect
                x="27"
                y="6"
                width="26"
                height="9"
                rx="4.5"
                fill="#282c37"
              />
              <rect
                x="30"
                y="8.5"
                width="20"
                height="4"
                rx="2"
                fill={on ? "#fff4b6" : "#858f9c"}
              />
            </g>
            <g transform={p.side}>
              <rect
                x="17"
                width="130"
                height="19"
                fill={on ? "#b33209" : "#77808e"}
              />
              {[0, 1, 2, 3, 4].map((n) => (
                <rect
                  key={n}
                  x={40 + n * 10}
                  y="6"
                  width="5"
                  height="9"
                  rx="1.5"
                  fill="#272c36"
                />
              ))}
            </g>
            <g transform={p.top}>
              <Face index={i} on={on} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
