"use client";
import { useState } from "react";
import Scene from "./Scene";

const parts = [
  ["Interface", "Dashboards and controls for the people using your system."],
  ["Software", "App logic that turns a user’s request into an action."],
  ["AI model", "Models that recognize patterns in images or readings."],
  ["Data", "Storage for the readings and decisions your app needs."],
  ["Hardware", "Sensors, cameras and motors that connect to your app."],
];
export default function Layers() {
  const [active, setActive] = useState(0);
  function move(n) {
    setActive((i) => (i + n + parts.length) % parts.length);
  }
  return (
    <figure
      className="layers"
      aria-label="Explore the five layers of a connected system"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="model">
        <div className="model-label">
          <span>System layers</span>
          <span>Drag to rotate</span>
        </div>
        <Scene active={active} choose={setActive} />
      </div>
      <div className="layerswitch">
        {[-1, 1].map((delta) => (
          <button
            type="button"
            key={delta}
            aria-label={delta === 1 ? "Next layer" : "Previous layer"}
            onClick={() => move(delta)}
          >
            <svg
              aria-hidden="true"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: delta < 0 ? "rotate(180deg)" : undefined }}
            >
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
        ))}
        <div aria-live="polite" aria-atomic="true">
          <small>
            {active + 1} / {parts.length}
          </small>
          <strong>{parts[active][0]}</strong>
          <span className="sr-only">{parts[active][1]}</span>
        </div>
      </div>
      <figcaption>{parts[active][1]}</figcaption>
    </figure>
  );
}
