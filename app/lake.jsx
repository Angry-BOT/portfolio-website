"use client";

import { useEffect, useRef, useState } from "react";

// The supplied Claude sprite sits under a knitted cap. Separate boots let each
// skate push off, lift, and come back to the ice independently.
function Skater() {
  return <svg className="skater" aria-hidden="true" viewBox="0 0 111 99" shapeRendering="crispEdges">
    {[0, 1, 2, 3].map((leg) => <g key={leg} className="skate" transform={"translate(" + [30,42,60,72][leg] + " 76)"}>
      <g>
        <path fill="#d97757" d="M0 0h7v11H0z"/>
        <path fill="var(--boots)" d="M0 10h7v3h4v3H0z"/>
        <path fill="#898988" d="M1 16h2v2h5v-2h2v2h3v2H-2v-2h3z"/>
      </g>
    </g>)}
    <g className="skater-body">
      <svg x="18" y="42" width="72" height="36" viewBox="0 48 72 36">
        <image href="/portfolio/claude-kite.png" width="111" height="99"/>
      </svg>
      <path fill="#d97757" d="M84 54h6v3h-6z"/>
      <g className="beanie">
        <path fill="#1d4776" d="M30 45V28h4v-9h-5V7h5V3h10v4h5v8h6v4h10v4h8v5h6v8h4v11H30z"/>
        <path fill="#377ac1" d="M33 7h10v4h3v8H36v-4h-3zm5 15h16v3h11v3h7v5h4v4H34v-9h4z"/>
        <path fill="#68a6de" d="M35 7h4v5h-4zm6 6h3v4h-3zm7 10h6v4h-6zm8 4h7v4h-7zm9 4h6v4h-6z"/>
        <path fill="#5794d3" d="M33 36h45v3h3v6H33z"/>
        <path fill="#2b639d" d="M36 36h3v9h-3zm12 0h3v9h-3zm12 0h3v9h-3zm12 0h3v9h-3z"/>
      </g>
    </g>
  </svg>;
}

const wrap = (x, width) => ((x % width) + width) % width;
const noise = i => wrap(Math.sin(i * 417.31) * 7269.42, 1);

// Draw each repeating dot layer once. The mountains, pines, and ice pass
// at different speeds, with all dots on the same nine-pixel lattice.
function landscape() {
  const peaks = [[0,33],[8,37],[25,24],[42,33],[51,24],[63,33],[85,24],[93,25],[106,31],[117,37],[134,24],[148,33]];
  const hills = [], trees = [], ice = [];
  for (let i = 1; i < peaks.length; i++) {
    const [a, y] = peaks[i - 1], [b, end] = peaks[i];
    for (let x = a; x < b; x++) {
      const top = Math.round(y + (end - y) * (x - a) / (b - a));
      const depth = end < y ? 9 : 4;
      for (let h = 0; h < depth; h++) {
        const grain = noise(x * 18 + h);
        if (h && grain < .17) continue;
        hills.push([x, top + h, (.9 + grain * 1.9) * (1 - h / depth * .72)]);
      }
      hills.push([x,40,1.2]);
    }
  }
  for (const [x, base, height] of [[4,46,13],[17,45,11],[30,45,10],[46,46,14],[92,45,11],[107,46,13]]) {
    for (let y = 0; y < height; y++) {
      const radius = Math.floor(y * .32 + (y % 4) * .42);
      for (let k = -radius; k <= radius; k++) {
        const grain = noise((x + k) * 14 + y);
        if (grain > .18 || !k) trees.push([x + k, base - height + y, 1 + grain * 1.9]);
      }
    }
    trees.push([x,base,2]);
  }
  for (let i = 0; i < 105; i++) {
    const x = Math.floor(noise(i + 4) * 148);
    const y = 51 + Math.floor(noise(i + 378) * 32);
    for (let k = 0; k < 2 + noise(i + 408) * 6; k++) {
      ice.push([x + k, y, noise(k + i) + .72]);
    }
  }
  return { hills, trees, ice };
}

export default function Rink() {
  const field = useRef(null);
  const player = useRef(null);
  const steering = useRef(null);
  const [jump, setJump] = useState(0);
  useEffect(() => {
    const canvas = field.current;
    const footer = canvas.parentElement;
    const rink = player.current.parentElement;
    const ctx = canvas.getContext("2d");
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const { hills, trees, ice } = landscape();
    let width, height, step, shore, color, frame, last;
    let visible = false, paused = false, time = 0, lane = 60, distance = 0;
    const trail = [];

    function dot(x, y, r) {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }

    function draw(now) {
      if (last && now - last < 1000 / 32) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const dt = paused || !last ? 0 : Math.min(.065, (now - last) / 1000);
      last = now;
      time += dt;
      const target = steering.current ?? 61 + Math.sin(time * .62) * 5 + Math.cos(time * 1.4) * 1.6;
      lane += (target - lane) * (1 - Math.exp(-dt * 3.5));
      distance += dt * 16;
      player.current.style.transform = "translate(-50%, -100%) translateY(" + Math.round(lane * step) + "px)";

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.globalAlpha = .64;
      ctx.beginPath();
      for (let i = 0; i < width * height / 5200; i++) {
        const speed = noise(i + 15);
        const x = wrap(noise(i + 90) * width - time * (8 + 12 * speed) + 8 * Math.sin(time + i), width);
        const y = wrap(noise(i + 31) * height + time * (14 + speed * 25), height);
        dot(x, y, speed * 1.7 + .8);
      }
      ctx.fill();

      ctx.save();
      ctx.translate(0, shore);
      ctx.scale(step / 9, step / 9);
      ctx.globalAlpha = 1;
      ctx.beginPath();
      const columns = width / step;
      const layer = (points, speed) => {
        const offset = Math.floor(distance * speed) % 148;
        for (let start = -offset - 148; start < columns + 6; start += 148) {
          for (const [x, y, r] of points) {
            if (x + start >= -1 && x + start <= columns + 1) dot(9 * (start + x), 9 * y, r);
          }
        }
      };
      layer(hills, .035);
      layer(trees, .23);
      layer(ice, 1);
      for (let i = 0; i <= columns; i++) {
        for (let j = 47; j <= 49; j++) dot(i * 9, j * 9, 2.5);
      }
      for (let x = -5; x <= 5; x++) {
        for (let y = -6; y <= 6; y++) {
          if (Math.abs(x * y) > 2) continue;
          dot(9 * (Math.round(columns * .245) + x), 9 * (14 + y),
            Math.max(.6, 3 - .43 * (Math.abs(x) + Math.abs(y)) + .35 * Math.sin(time * 3)));
        }
      }
      if (trail[0]?.x !== Math.floor(distance)) {
        trail.unshift({ x: Math.floor(distance), y: Math.round(lane) });
        if (trail.length > 23) trail.pop();
      }
      trail.forEach(({ y }, i) => dot(9 * (Math.floor(columns / 2) - i), 9 * y, 2.6 - i * .09));
      ctx.fill();
      ctx.restore();
      if (!paused && visible) frame = requestAnimationFrame(draw);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      paused = root.hasAttribute("data-paused") || reduced.matches;
      width = footer.clientWidth;
      height = footer.clientHeight;
      const scale = Math.min(2, devicePixelRatio);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      color = getComputedStyle(canvas).color;
      step = rink.clientHeight / 83;
      shore = height - rink.clientHeight;
      last = 0;
      if (visible) draw(0);
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh();
      else cancelAnimationFrame(frame);
    });
    const size = new ResizeObserver(refresh);
    const theme = new MutationObserver(refresh);
    view.observe(footer);
    size.observe(footer);
    theme.observe(root, {attributes:true,attributeFilter:["data-portfolio-theme","data-paused"]});
    reduced.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      size.disconnect();
      theme.disconnect();
      reduced.removeEventListener("change", refresh);
    };
  }, []);

  function steer(event) {
    const box = event.currentTarget.getBoundingClientRect();
    steering.current = Math.max(53, Math.min(77, (event.clientY - box.top) * 83 / box.height));
  }
  function keys(event) {
    if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    steering.current = Math.max(53, Math.min(77, (steering.current ?? 61) + (event.key === "ArrowUp" ? -4 : 4)));
  }

  return <>
    <canvas className="snow" ref={field} aria-hidden="true" />
    <button className="rink" aria-label="Make Claude jump on the ice" type="button"
      onPointerMove={steer} onPointerLeave={() => { steering.current = null; }}
      onKeyDown={keys} onClick={() => setJump(n => n + 1)}>
      <span className="glide" ref={player}>
        <span key={jump} className={jump ? "ice-jump" : ""}><Skater /></span>
      </span>
    </button>
  </>;
}
