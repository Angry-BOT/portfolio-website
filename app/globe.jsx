"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import land from "./land.json";
import "./globe.css";

const rad = Math.PI / 180;
// Turn the peninsula toward the viewer, clear of the hero button.
const center = 60 * rad;
const tilt = -43 * rad;
const roll = 8 * rad;
const sinTilt = Math.sin(tilt), cosTilt = Math.cos(tilt);
const sinRoll = Math.sin(roll), cosRoll = Math.cos(roll);

function projectHyderabad() {
  const lat = 17.385 * rad, lon = 78.487 * rad - center;
  const x = Math.cos(lat) * Math.sin(lon);
  const y = Math.cos(lat) * Math.cos(lon) * sinTilt - Math.sin(lat) * cosTilt;
  return {
    x: 498 * x,
    y: 498 * y,
  };
}

const city = projectHyderabad();
const marker = {
  left: 50 + (city.x * cosRoll - city.y * sinRoll) / 10 + "%",
  top: 50 + (city.x * sinRoll + city.y * cosRoll) / 10 + "%",
};

// Uniform surface spacing keeps the dots separate near the poles.
function continents() {
  const points = [];
  land.forEach((edges, row) => {
    const lat = Math.PI * (0.5 - (row + 0.5) / land.length);
    const radius = Math.cos(lat);
    const step = 36000 / Math.round(land.length * 2 * radius);
    for (let i = 0; i < edges.length; i += 2) {
      for (let lon = Math.ceil(edges[i] / step) * step; lon < edges[i + 1]; lon += step) {
        points.push(radius * Math.sin(lon * rad / 100), Math.sin(lat), radius * Math.cos(lon * rad / 100));
      }
    }
  });
  return new Float32Array(points);
}

function draw(ctx, points, angle) {
  const scale = ctx.canvas.width / 1000;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const visibleHeight = 1000 * ctx.canvas.height / ctx.canvas.width;
  ctx.clearRect(0, 0, 1000, visibleHeight);
  ctx.translate(500, 500);
  ctx.rotate(roll);
  const s = Math.sin(angle), c = Math.cos(angle);
  const ink = ctx.createRadialGradient(city.x, city.y, 0, city.x, city.y, 480);
  ink.addColorStop(0, "#24c5ac");
  ink.addColorStop(.14, "#39afbb");
  ink.addColorStop(.32, "#6985d9a8");
  ink.addColorStop(1, "#509caca8");
  ctx.fillStyle = ink;
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 3) {
    const z = points[i] * s + points[i + 2] * c;
    const depth = z * cosTilt + points[i + 1] * sinTilt;
    if (depth <= 0) continue;
    const x = (points[i] * c - points[i + 2] * s) * 498;
    const y = (z * sinTilt - points[i + 1] * cosTilt) * 498;
    if (500 + x * sinRoll + y * cosRoll > visibleHeight + 2) continue;
    const r = 1.1 + .84 * depth;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, 2 * Math.PI);
  }
  ctx.fill();
}

export default function Globe() {
  const globe = useRef(null);
  const canvas = useRef(null);

  useLayoutEffect(() => {
    const context = canvas.current.getContext("2d");
    if (!context) return;
    const points = continents();
    const view = { angle: center };
    let lastAngle;
    const render = () => {
      // Skip subpixel changes during the slow end of the rotation.
      if (view.angle !== center && Math.abs(lastAngle - view.angle) * context.canvas.width < 1) return;
      lastAngle = view.angle;
      draw(context, points, view.angle);
    };
    const resize = () => {
      // Render only the strip of the sphere visible in the hero.
      const { offsetWidth, offsetHeight } = canvas.current;
      if (!offsetWidth || !offsetHeight) return;
      const ratio = Math.min(2, window.devicePixelRatio);
      const width = Math.min(1800, Math.round(offsetWidth * ratio));
      const height = Math.round(width * offsetHeight / offsetWidth);
      if (width && height && (canvas.current.width !== width || canvas.current.height !== height)) {
        canvas.current.width = width;
        canvas.current.height = height;
        lastAngle = undefined;
        render();
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas.current);
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      if (!conditions.motion || location.hash || scrollY > 80) {
        view.angle = center;
        if (lastAngle !== center) render();
        return;
      }
      const onScroll = () => {
        if (scrollY <= 80) return;
        window.removeEventListener("scroll", onScroll);
        intro.timeScale(3);
      };
      const visibility = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom <= 0) intro.progress(1);
      });
      const stopListening = () => {
        window.removeEventListener("scroll", onScroll);
        visibility.disconnect();
      };
      const intro = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: stopListening })
        .fromTo(view, { angle: center - 2.65 }, { angle: center, duration: 1.55, ease: "power2.out", onUpdate: render })
        .from(".ind-earth", { y: 14, opacity: 0, duration: .65 }, 0)
        .from(".ind-hyderabad", { scale: 0, opacity: 0, duration: .34, ease: "back.out(1.5)" }, 1.4)
        .from(canvas.current, { opacity: .96, duration: .46, clearProps: "opacity" }, 1.05);
      visibility.observe(globe.current);
      window.addEventListener("scroll", onScroll, { passive: true });
      return stopListening;
    }, globe.current);
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, []);

  return (
    <div ref={globe} className="ind-globe" aria-hidden="true">
      <div className="ind-sphere">
        <div className="ind-earth"><canvas ref={canvas} /></div>
        <span className="ind-hyderabad" style={marker} />
      </div>
    </div>
  );
}
