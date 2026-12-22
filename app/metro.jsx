"use client";

import { useLayoutEffect, useRef, useState } from "react";

function Train() {
  return <svg viewBox="0 0 24 28" className="train" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#25242a" d="M7 0h10v2h3v2h2v18h-3v2h2v2h2v2h-5v-2H6v2H1v-2h2v-2h2v-2H2V4h2V2h3z"/>
    <path fill="#d8d9d5" d="M4 5h2V4h12v1h2v14h-2v2H6v-2H4z"/>
    <path fill="#373f49" d="M5 7h14v7H5z"/>
    <path fill="#9ac7cc" d="M6 8h5v5H6zm7 0h5v5h-5z"/>
    <path fill="#dd6846" d="M4 15h16v4H4z"/>
    <path fill="#fff8c8" d="M5 16h3v2H5zm11 0h3v2h-3zM8 5h8v1H8z"/>
  </svg>;
}

export default function Metro({ stops, children }) {
  const [current, setCurrent] = useState(0);
  const journey = useRef(null);
  useLayoutEffect(() => {
    const section = journey.current;
    const articles = [...section.querySelectorAll("article")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let offsets;
    const update = () => {
      const distance = innerHeight * .40 - section.getBoundingClientRect().top;
      const stop = Math.max(0, offsets.findLastIndex(y => y <= distance + 30));
      const y = motion.matches || root.hasAttribute("data-paused")
        ? offsets[stop] : Math.max(0, Math.min(distance, offsets.at(-1)));
      section.style.setProperty("--travel", y + "px");
      articles.forEach((el,i) => el.classList.toggle("current", i === stop));
      setCurrent(stop);
    };
    const measure = () => {
      offsets = articles.map(a => a.offsetTop);
      section.style.setProperty("--route", offsets.at(-1) + "px");
      measureStops();
      update();
    };
    function measureStops() {
      section.querySelectorAll("nav a").forEach((el,i) => { el.style.top = offsets[i] + "px"; });
    }
    measure();
    const resize = new ResizeObserver(measure);
    articles.forEach(a => resize.observe(a));
    const paused = new MutationObserver(update);
    paused.observe(root, {attributes: true, attributeFilter: ["data-paused"]});
    motion.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      paused.disconnect();
      motion.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return <div ref={journey} className="journey">
    <nav aria-label="Career stops">
      {stops.map(({id, company, year}, i) =>
        <a key={id} href={"#ind-company-" + id} aria-label={year + " " + company}
          aria-current={current === i ? "step" : undefined}><span>{year}</span></a>)}
      <Train />
    </nav>
    <div className="companies">{children}</div>
  </div>;
}
