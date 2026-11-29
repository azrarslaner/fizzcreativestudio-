"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Gentle parallax for paper scraps: [data-px="0.12"] drifts a few px with scroll. Off for reduced motion and small screens. */
export default function FxInit() {
  const path = usePathname();
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-px]"));
    if (!els.length) return;
    let ticking = false;
    const run = () => {
      ticking = false;
      if (window.innerWidth < 800) {
        els.forEach((e) => e.style.removeProperty("translate"));
        return;
      }
      const vh = window.innerHeight;
      els.forEach((e) => {
        const f = parseFloat(e.dataset.px || "0");
        const r = e.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const off = (r.top + r.height / 2 - vh / 2) * f;
        e.style.translate = `0 ${Math.max(-40, Math.min(40, off)).toFixed(1)}px`;
      });
    };
    const on = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);
  return null;
}
