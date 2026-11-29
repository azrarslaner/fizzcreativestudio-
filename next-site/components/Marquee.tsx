"use client";
import { useState } from "react";

export default function Marquee({ items, pauseLabel, playLabel }: { items: string[]; pauseLabel: string; playLabel: string }) {
  const [paused, setPaused] = useState(false);
  const set = (hidden: boolean) => (
    <div className="band-set" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <span className="band-item" key={it}>
          {it}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`band${paused ? " paused" : ""}`} role="region" aria-label={items.join(", ")}>
      <div className="band-track">
        {set(false)}
        {set(true)}
        {set(true)}
        {set(true)}
      </div>
      <button className="band-btn" aria-pressed={paused} aria-label={paused ? playLabel : pauseLabel} onClick={() => setPaused((p) => !p)}>
        {paused ? (
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5 12 7l-9 5.5z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1h3v12H3zM8 1h3v12H8z" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  );
}
