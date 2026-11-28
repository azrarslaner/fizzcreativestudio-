"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export default function WorkCarousel({ children, prev, next, label }: { children: React.ReactNode; prev: string; next: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setStart] = useState(true);
  const [atEnd, setEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setStart(el.scrollLeft <= 4);
    setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".pcard");
    const step = (card?.offsetWidth ?? 380) + 22;
    el.scrollBy({ left: dir * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <>
      <div className="ctrls work-ctrls">
        <button className="ctrl" onClick={() => go(-1)} disabled={atStart} aria-label={prev}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M17 9H2M8 3 2 9l6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        <button className="ctrl" onClick={() => go(1)} disabled={atEnd} aria-label={next}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M1 9h15M10 3l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </div>
      <div className="track" ref={ref} onScroll={update} onKeyDown={onKey} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
    </>
  );
}
