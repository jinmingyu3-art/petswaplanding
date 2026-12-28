"use client";

import { useEffect } from "react";

/*
  Fades sections in as they scroll into view, and counts the points up.

  The page is complete without this. Julia's file hid every section in its
  stylesheet and relied on a script to show it, which is why the email preview
  was blank. Here the script does the hiding too, and only below the fold.
*/
export default function HomeEffects() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const below = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    below.forEach((el) => el.classList.add("rv"));

    const count = document.getElementById("pointsCount");
    let frame = 0;
    const countUp = () => {
      if (!count) return;
      const target = Number(count.textContent);
      const started = performance.now();
      const tick = (now: number) => {
        const p = Math.min(Math.max(now - started, 0) / 1200, 1);
        count.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          entry.target.classList.add("on");
          if (count && entry.target.contains(count)) countUp();
        }
      },
      { threshold: 0.12 }
    );
    below.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      below.forEach((el) => el.classList.remove("rv", "on"));
    };
  }, []);

  return null;
}
