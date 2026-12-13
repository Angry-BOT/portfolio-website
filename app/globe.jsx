"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import land from "./land.json";
import "./globe.css";

const rad = Math.PI / 180;
// Offset the view so Hyderabad lands beside the portrait.
const center = 50 * rad;
const tilt = -3 * rad;
const roll = -12 * rad;
const sinTilt = Math.sin(tilt), cosTilt = Math.cos(tilt);

function hyderabad() {
  const lat = 17.385 * rad, lon = 78.487 * rad - center;
  const x = Math.cos(lat) * Math.sin(lon);
  const y = Math.cos(lat) * Math.cos(lon) * sinTilt - Math.sin(lat) * cosTilt;
  return {
    left: 50 + 50 * (x * Math.cos(roll) - y * Math.sin(roll)) + "%",
    top: 50 + 50 * (x * Math.sin(roll) + y * Math.cos(roll)) + "%",
  };
}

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
  ctx.clearRect(0, 0, 1000, 1000);
  ctx.translate(500, 500);
  ctx.rotate(roll);
  const s = Math.sin(angle), c = Math.cos(angle);
  ctx.strokeStyle = "rgba(104,150,203,.5)";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  function line(latitude, longitude, meridian) {
    let visible = false;
    for (let i = -180; i <= 180; i += 2) {
      const lat = meridian ? i * rad / 2 : latitude;
      const lon = meridian ? longitude - angle : i * rad;
      const z = Math.cos(lat) * Math.cos(lon);
      if (z * cosTilt + Math.sin(lat) * sinTilt < 0) {
        visible = false;
        continue;
      }
      const x = Math.cos(lat) * Math.sin(lon) * 499;
      const y = (z * sinTilt - Math.sin(lat) * cosTilt) * 499;
      if (visible) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      visible = true;
    }
  }
  for (let i = -180; i < 180; i += 15) {
    line(0, i * rad, true);
    if (Math.abs(i) < 90) line(i * rad, 0, false);
  }
  ctx.stroke();

  const ink = ctx.createLinearGradient(-470, -200, 380, 460);
  ink.addColorStop(0, "#509cac");
  ink.addColorStop(.48, "#6985d9");
  ink.addColorStop(1, "#9d7aca");
  ctx.fillStyle = ink;
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 3) {
    const z = points[i] * s + points[i + 2] * c;
    const depth = z * cosTilt + points[i + 1] * sinTilt;
    if (depth <= 0) continue;
    const x = (points[i] * c - points[i + 2] * s) * 498;
    const y = (z * sinTilt - points[i + 1] * cosTilt) * 498;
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
    const render = () => draw(context, points, view.angle);
    const resize = () => {
      const size = Math.min(1800, Math.round(canvas.current.offsetWidth * Math.max(1.5, window.devicePixelRatio)));
      if (size && (canvas.current.width !== size || canvas.current.height !== size)) {
        canvas.current.width = canvas.current.height = size;
        render();
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas.current);
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      if (!conditions.motion) {
        view.angle = center;
        render();
        return;
      }
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(view, { angle: center - 2.65 }, { angle: center, duration: 2.45, onUpdate: render })
        .from(".ind-earth", { scale: .94, opacity: 0, duration: 1.1 }, 0)
        .from(".ind-orbit", { opacity: 0, duration: 1.2, stagger: .18 }, .3)
        .from(".ind-hyderabad", { scale: 0, opacity: 0, duration: .55, ease: "back.out(1.8)" }, 1.85)
        .from(canvas.current, { filter: "blur(0px)", opacity: .88, duration: 1, clearProps: "filter,opacity" }, 1.45);
    }, globe.current);
    return () => {
      observer.disconnect();
      media.revert();
    };
  }, []);

  return (
    <div ref={globe} className="ind-globe" aria-hidden="true">
      <div className="ind-sphere">
        <div className="ind-orbit" />
        <div className="ind-orbit ind-orbit-high" />
        <div className="ind-earth"><canvas ref={canvas} /></div>
        <span className="ind-hyderabad" style={hyderabad()} />
      </div>
    </div>
  );
}
