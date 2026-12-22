"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThemeToggle from "./theme-toggle";
import { Pixel, Sprite } from "./pixels";

const links = [
  ["Home", "ind-home"], ["About", "ind-about"], ["Experience", "experience"],
  ["Work", "ind-project-index"], ["Contact", "ind-contact"],
];
const resumeUrl = "https://drive.google.com/file/d/1mvgj97akaX7njDnKi-RsIO_-erzbAaFj/view?usp=sharing";

function playNotes(context, notes) {
  notes.forEach((pitch, i) => {
    const start = context.currentTime + i * .069;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = pitch;
    volume.gain.setValueAtTime(.026, start);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .14);
    oscillator.connect(volume).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + .15);
  });
}

function SoundButton() {
  const [on, setOn] = useState(false);
  const audio = useRef(null);
  useEffect(() => () => { audio.current?.close(); }, []);
  useEffect(() => {
    if (!on) return;
    const play = event => {
      const item = event.target.closest("a, button, summary");
      if (!item || item.classList.contains("sound")) return;
      const melody = item.matches(".rink") ? [523, 659, 784, 1047]
        : item.matches(".codex") ? [784, 1175, 1568, 1175]
        : item.matches(".companion") ? [659, 988, 1318] : [392, 587];
      playNotes(audio.current, melody);
    };
    document.addEventListener("click", play);
    return () => document.removeEventListener("click", play);
  }, [on]);

  function toggle() {
    if (!on) {
      audio.current ??= new AudioContext();
      audio.current.resume();
      playNotes(audio.current, [392, 523, 784]);
    }
    setOn(!on);
  }
  return <button className="sound" aria-pressed={on} aria-label="Sound effects" title={on ? "Mute sounds" : "Enable sounds"} onClick={toggle}>
    <Pixel name={on ? "audio" : "mute"} />
  </button>;
}

export function Controls() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("ind-home");
  const header = useRef(null);
  const menuToggle = useRef(null);
  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id));
    const update = () => {
      const limit = document.documentElement.scrollHeight - innerHeight;
      const bottom = scrollY >= limit - 3;
      const current = sections.findLast(el => el.getBoundingClientRect().top <= innerHeight * .36);
      setActive(bottom ? "ind-contact" : current?.id ?? "ind-home");
      header.current.classList.toggle("scrolled", scrollY > 12);
      header.current.style.setProperty("--progress", Math.min(1, scrollY / Math.max(1, limit)));
    };
    const keys = event => {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        menuToggle.current.focus();
      }
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.repeat ||
          event.target.closest("input, textarea, select, [contenteditable]")) return;
      const link = links.find(([label]) => event.key.toUpperCase() === label[0]);
      if (link) header.current.querySelector('nav a[href="#' + link[1] + '"]').click();
    };
    const outside = event => {
      if (!header.current.contains(event.target)) setMenu(false);
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("keydown", keys);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("keydown", keys);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menu]);

  return <header ref={header} className="bar" onClick={e => { if (e.target.closest("a")) setMenu(false); }}>
    <a className="brand" href="#ind-home" aria-label="Shailesh Das, home">
      <img src="/portfolio/avatar.svg" alt="" width="44" height="44" /> Shailesh Das
    </a>
    <nav id="navigation" aria-label="Portfolio" className={menu ? "expanded" : ""}>
      {links.map(([label, id]) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} aria-keyshortcuts={label[0]}>
          <span aria-hidden="true">[{label[0]}]</span> {label}
        </a>
      ))}
    </nav>
    <div className="utilities">
      <SoundButton />
      <ThemeToggle />
      <a className="resume" href={resumeUrl} target="_blank" rel="noreferrer">Résumé <Pixel name="arrow" /></a>
      <button className="menu" ref={menuToggle} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="navigation" aria-label="Menu">
        <Pixel name={menu ? "close" : "menu"} />
      </button>
    </div>
    <span className="trail" aria-hidden="true"><Sprite name="Claude" /><Sprite name="Codex" /></span>
  </header>;
}

// Keep the button on the ground while its artwork jumps, so repeat clicks still land.
function useCompanionFlight(ref, enabled, kite) {
  useEffect(() => {
    if (!enabled) return;
    const button = ref.current;
    const scene = button.closest("section");
    const anchor = button.parentElement;
    const intro = scene.querySelector(".intro");
    const heading = intro?.querySelector("h1");
    const socials = intro?.querySelector(".socials");
    const codex = anchor.querySelector(".codex");
    const bar = document.querySelector(".bar");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame, proximityFrame, settleBy;

    // Check the moving sprites through the end of their CSS glide, then stop.
    function checkDistance(now) {
      const a = button.getBoundingClientRect();
      const b = codex.getBoundingClientRect();
      const dx = a.left + a.width / 2 - b.left - b.width / 2;
      const dy = a.top + a.height / 2 - b.top - b.height / 2;
      const close = anchor.hasAttribute("data-close");
      const near = Math.hypot(dx, dy) < a.width * (close ? 2.1 : 1.8);
      if (near !== close) anchor.toggleAttribute("data-close", near);
      if (near) codex.style.setProperty("--lean", dx > 0 ? "13deg" : "-13deg");
      proximityFrame = now < settleBy ? requestAnimationFrame(checkDistance) : 0;
    }

    function reset() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(proximityFrame);
      proximityFrame = 0;
      anchor.removeAttribute("data-close");
      codex?.removeAttribute("data-perched");
      codex?.style.removeProperty("translate");
      codex?.style.removeProperty("--lean");
      delete button.dataset.following;
      button.style.removeProperty("translate");
      button.style.removeProperty("--face");
    }

    function follow(event) {
      cancelAnimationFrame(frame);
      if (event.pointerType === "touch" || event.buttons || motion.matches ||
          document.documentElement.hasAttribute("data-paused") ||
          button.contains(event.target) || button.matches(":focus-visible")) return;

      const { clientX, clientY } = event;
      const perched = codex?.contains(event.target) || codex?.matches(":focus-visible");
      frame = requestAnimationFrame(() => {
        const origin = anchor.getBoundingClientRect();
        const area = (kite ? anchor.parentElement : scene).getBoundingClientRect();
        const rect = button.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        if (Math.abs(clientX - center) > 5) {
          button.style.setProperty("--face", clientX < center ? 1 : -1);
        }

        // Keep the kite on the ledge and clear of the page edges.
        const margin = rect.width / 2 + 6;
        const x = gsap.utils.clamp(area.left + margin, area.right - margin, clientX);
        let y = 0;
        if (!kite) {
          const top = Math.max(area.top, 0) + bar.offsetHeight + margin + 35;
          const bottom = area.bottom - margin - 62;
          let target = gsap.utils.clamp(top, bottom, clientY);
          // Take the low route around the copy, keeping links and text accessible.
          const text = intro.getBoundingClientRect();
          const right = Math.max(heading.getBoundingClientRect().right, socials.getBoundingClientRect().right);
          if (x < right + margin && target > text.top - margin && target < text.bottom + margin) {
            target = Math.min(bottom, text.bottom + margin + 12);
          }
          // Hold Codex at its current position while the pointer is over it.
          const radius = codex.offsetWidth / 2;
          const homeX = origin.left + codex.offsetLeft + radius;
          const homeY = origin.top + codex.offsetTop + radius;
          const vx = clientX - homeX;
          const vy = clientY - homeY;
          const distance = Math.max(1, Math.hypot(vx, vy));
          const range = gsap.utils.clamp(0, radius * 3.5, (distance - radius * 2) * .48);
          const current = perched && codex.getBoundingClientRect();
          const flyX = Math.round(perched ? current.left + radius - homeX : vx * range / distance);
          const flyY = Math.round(perched ? current.top + radius - homeY : vy * range / distance);
          codex.toggleAttribute("data-perched", perched);
          codex.style.translate = flyX + "px " + flyY + "px";
          if (Math.abs(x - homeX - flyX) < margin + radius &&
              Math.abs(target - homeY - flyY) < margin + radius) {
            target = homeY + flyY + radius + margin + 6;
          }
          settleBy = performance.now() + 550;
          if (!proximityFrame) proximityFrame = requestAnimationFrame(checkDistance);
          y = target - origin.top - button.offsetTop - rect.height / 2;
        }
        const dx = x - origin.left - button.offsetLeft - rect.width / 2;
        button.dataset.following = "";
        button.style.translate = Math.round(dx) + "px " + Math.round(y) + "px";
      });
    }

    scene.addEventListener("pointermove", follow);
    scene.addEventListener("pointerleave", reset);
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    const paused = new MutationObserver(reset);
    paused.observe(document.documentElement, { attributes: true, attributeFilter: ["data-paused"] });
    return () => {
      reset();
      scene.removeEventListener("pointermove", follow);
      scene.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
      paused.disconnect();
    };
  }, [enabled, kite, ref]);
}

export function Companion({ name, kite = false }) {
  const button = useRef(null);
  const claude = name === "Claude";
  useCompanionFlight(button, claude, kite);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!count) return;
    const reset = setTimeout(() => setCount(0), 900);
    return () => clearTimeout(reset);
  }, [count]);
  return <button ref={button} type="button" className={"companion " + name.toLowerCase()}
    aria-label={claude ? "Make Claude jump" : "Make Codex barrel roll"} onClick={() => setCount(c => c + 1)}>
    <span className="bubble">{name}</span>
    {claude ? <span className="actor">
      <span key={count} className={count ? "leap" : ""}><Sprite name={name} kite={kite} /></span>
    </span> : <span className="drone">
      <span key={count} className={count ? "boost" : ""}><Sprite name={name} /></span>
    </span>}
    {claude && count > 0 && <span className="pop" key={count}><Pixel name="heart" /></span>}
  </button>;
}

export function MotionButton() {
  const [paused, setPaused] = useState(false);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (paused) {
      root.dataset.paused = "";
      return () => { delete root.dataset.paused; };
    }
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector(".hero");
      gsap.to(".stars", {
        yPercent: 28, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.from(".monitor", {
        scaleY: .02, opacity: .2, duration: .5, ease: "steps(7)",
        scrollTrigger: { trigger: ".workbench", start: "top 84%", toggleActions: "play none none reset" },
      });
      gsap.from(".workbench", {
        y: 46, ease: "none",
        scrollTrigger: { trigger: ".bio", start: "top bottom", end: "center center", scrub: true },
      });
      gsap.utils.toArray(".ind-career-items").forEach(list => {
        gsap.from(list.children, {
          y: 11, opacity: .4, stagger: .055, duration: .28, ease: "steps(5)",
          scrollTrigger: { trigger: list, start: "top 93%", toggleActions: "play none none reset" },
        });
      });
      gsap.utils.toArray(".projects li").forEach((tile, i) => {
        const trigger = { trigger: tile, start: "top 94%", toggleActions: "play none none reset" };
        gsap.timeline({ scrollTrigger: trigger })
          .from(tile, { x: i % 2 ? 12 : -12, opacity: .45, duration: .45, ease: "power2.out" })
          .from(tile.querySelector(".cover-art"), { clipPath: "inset(49% 0)", duration: .38, ease: "steps(10)" }, 0)
          .from(tile.querySelector(".cartridge"), { y: -26, scale: 1.25, duration: .42, ease: "bounce.out" }, .18);
      });
      gsap.utils.toArray("[data-enter], .ind-impact-field").forEach(el => {
        if (el.getBoundingClientRect().top < innerHeight) return;
        gsap.from(el, {
          opacity: .55, y: 26, duration: .48, ease: "power2.out", clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "clamp(top 96%)", once: true },
        });
      });
    }, document.body);
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.body);
    return () => { resize.disconnect(); media.revert(); };
  }, [paused]);

  return <button aria-label={paused ? "Resume motion" : "Pause motion"} onClick={() => setPaused(!paused)}>
    <Pixel name={paused ? "play" : "pause"} />{paused ? "Resume motion" : "Pause motion"}
  </button>;
}
