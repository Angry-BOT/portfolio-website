"use client";

import { useLayoutEffect, useRef, useState } from "react";

function Train() {
  return <svg viewBox="0 0 102 22" className="train" shapeRendering="crispEdges" aria-hidden="true">
    {[0, 50].map(offset => <g key={offset} transform={"translate(" + offset + ",0)"}>
      <path fill="#15132e" d="M0 4h2V2h6V0h26v2h9v2h3v3h2v5h2v7h-5v3h-8v-2H13v2H5v-3H0z" />
      <path fill="#d3d5ec" d="M2 4h40v2h2v2h2v5h2v4H2z"/>
      <path fill="#9f99c1" d="M6 3h30v1H6zM2 15h46v2H2z"/>
      <path fill="#f56153" d="M2 12h45v2H2z"/>
      <path fill="#191c43" d="M2 6h42v2h2v4H2z"/>
      <path fill="#53bed8" d="M39 7h4v2h2v2h-6z"/>
      {[4, 11, 23, 30].map(x => <path key={x} fill="var(--windows, #ffd593)" d={"M" + x + " 7h5v4h-5z"}/>)}
      <path fill="#5d6489" d="M17 5h5v12h-5z" />
      <path fill="#fff7c3" d="M18 7h3v5h-3zM44 14h4v2h-4z"/>
    </g>)}
  </svg>;
}

export default function Metro({ stops, children }) {
  const [current, setCurrent] = useState(0);
  const journey = useRef(null);
  useLayoutEffect(() => {
    const articles = [...journey.current.querySelectorAll("article")];
    const rail = journey.current.querySelector(".station");
    const stacked = matchMedia("(max-width:820px) and (min-height:620px)");
    let line;
    const update = () => {
      const index = articles.findLastIndex(el => el.getBoundingClientRect().top <= line);
      const stop = Math.max(0, index);
      articles.forEach((el, i) => el.classList.toggle("current", i === stop));
      setCurrent(stop);
    };
    const measure = () => {
      line = stacked.matches
        ? parseFloat(getComputedStyle(rail).top) + rail.offsetHeight + 92
        : innerHeight * .47;
      update();
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(journey.current);
    resize.observe(rail);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return <div ref={journey} className="journey" style={{"--stop": current}}>
    <div className="station">
      <div className="metro-art">
        <div className="skyline" />
        <div className="tracks"><Train /></div>
        <div className="destination" key={current}>
          <span>Stop 0{current + 1}</span> {stops[current].company}
        </div>
      </div>
      <nav aria-label="Career stops">
        {stops.map(({id, company, year}, i) =>
          <a key={id} href={"#ind-company-" + id} aria-label={year + " " + company}
            aria-current={current === i ? "step" : undefined}>{year}</a>)}
      </nav>
    </div>
    <div className="companies">{children}</div>
  </div>;
}
