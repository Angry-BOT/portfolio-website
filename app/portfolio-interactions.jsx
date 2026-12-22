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

function RoleLetters({ children }) {
  return [...children].map((letter, i) => (
    <span key={i} style={{ "--n": i, "--hop": (i % 2 ? 1 : -1) * (10 + i % 4 * 6) + "px" }}>{letter}</span>
  ));
}

export function RoleLabel() {
  const [take, replay] = useState(0);
  return <button type="button" className="eyebrow role-label" onClick={() => replay(n => n + 1)}
    aria-label="AI Engineer. Replay title animation" title="Replay title animation">
    <Pixel name="heart" />
    <span className="role-take" key={take} aria-hidden="true">
      <span className="role-before"><RoleLetters>Software Engineer</RoleLetters></span>
      <svg viewBox="0 0 180 21" preserveAspectRatio="none" className="scratch">
        <path d="M3 14Q74 2 176 6L14 15Q76 4 171 12" pathLength="1" />
      </svg>
      <span className="stamp">Nah!</span>
      <span className="role-after"><RoleLetters>AI Engineer</RoleLetters></span>
    </span>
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
      if (link) header.current.querySelector('a[href="#' + link[1] + '"]').click();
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
      {links.slice(1).map(([label, id]) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} aria-keyshortcuts={label[0]}>
          <span>{label}</span><span aria-hidden="true">{label}</span>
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
    <span className="trail" aria-hidden="true" />
  </header>;
}

// Keep the button on the ground while its artwork jumps, so repeat clicks still land.
function useCompanionFlight(ref, enabled) {
  useEffect(() => {
    if (!enabled) return;
    const button = ref.current;
    const scene = button.closest("section");
    const anchor = button.parentElement;
    const codex = anchor.querySelector(".codex");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame, proximityFrame, settleBy;

    // Check the moving sprites through the end of their CSS glide, then stop.
    function checkDistance(now) {
      const a = button.getBoundingClientRect();
      const b = codex.getBoundingClientRect();
      const dx = a.left + a.width / 2 - b.left - b.width / 2;
      const dy = a.top + a.height / 2 - b.top - b.height / 2;
      const close = anchor.hasAttribute("data-close");
      const near = Math.hypot(dx, dy) < a.width * (close ? 2.5 : 2.1);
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

      const { clientX } = event;
      const perched = codex?.contains(event.target) || codex?.matches(":focus-visible");
      frame = requestAnimationFrame(() => {
        const origin = anchor.getBoundingClientRect();

        const rect = button.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        if (Math.abs(clientX - center) > 5) {
          button.style.setProperty("--face", clientX < center ? 1 : -1);
        }

        // Follow along the horizon, leaving the text and links unobstructed.
        const margin = rect.width / 2 + 8;
        const homeX = origin.left + codex.offsetLeft + codex.offsetWidth / 2;
        const flyX = perched ? codex.getBoundingClientRect().left + codex.offsetWidth/2 - homeX
          : gsap.utils.clamp(-48, 48, (clientX - homeX) * .22);
        codex.toggleAttribute("data-perched", perched);
        codex.style.translate = Math.round(flyX) + "px 0";
        let x = gsap.utils.clamp(origin.left + margin, origin.right - margin, clientX);
        const gap = x - homeX - flyX;
        if (Math.abs(gap) < rect.width) x = homeX + flyX + Math.sign(gap || 1) * rect.width;
        settleBy = performance.now() + 550;
        if (!proximityFrame) proximityFrame = requestAnimationFrame(checkDistance);
        const dx = x - origin.left - button.offsetLeft - rect.width / 2;
        button.dataset.following = "";
        button.style.translate = Math.round(dx) + "px 0";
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
  }, [enabled, ref]);
}

export function Companion({ name }) {
  const button = useRef(null);
  const claude = name === "Claude";
  useCompanionFlight(button, claude);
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
      <span key={count} className={count ? "leap" : ""}><Sprite name={name} /></span>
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
      const select = gsap.utils.selector(document.body);
      select(".chapter h2").forEach(heading => {
        gsap.from(heading.querySelectorAll(".mask span"), {
          yPercent: 110, stagger: .055, duration: .72, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "clamp(top 94%)", once: true },
        });
      });
      select(".prose mark").forEach(mark => {
        gsap.from(mark, {
          "--lit": "0%", ease: "none",
          scrollTrigger: { trigger: mark, start: "top 88%", end: "top 53%", scrub: true },
        });
      });
      select(".reel").forEach(reel => {
        gsap.fromTo(reel.lastElementChild, { y: 0, yPercent: 0 }, {
          yPercent: -100, y: () => reel.getBoundingClientRect().height, duration: 1.25,
          ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: reel, start: "clamp(top 94%)", once: true, invalidateOnRefresh: true },
        });
      });
      select("[data-enter], .ind-impact-field, .projects li, .company-title h3").forEach(el => {
        gsap.from(el, {
          opacity: .35, y: 16, duration: .65, ease: "power2.out", clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "clamp(top 96%)", once: true },
        });
      });

      const avatar = select(".portrait")[0];
      const rows = select(".projects")[0];
      const eyes = avatar.querySelector("i");
      let looking = false;
      const observer = new IntersectionObserver(([entry]) => { looking = entry.isIntersecting; });
      observer.observe(avatar);
      function look(event) {
        if (!looking || event.pointerType === "touch") return;
        const rect = avatar.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        const distance = Math.max(110, Math.hypot(x,y));
        eyes.style.translate = (x/distance*2.6) + "px " + (y/distance*1.45) + "px";
      }
      function hover(event) {
        if (event.pointerType === "touch") return;
        const link = event.target.closest(".projects li");
        if (!link) return;
        const rect = link.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * .12;
        link.style.setProperty("--preview-x", x + "px");
        link.style.setProperty("--preview-y", (event.clientY - rect.top) * .29 + "px");
      }
      window.addEventListener("pointermove", look);
      rows.addEventListener("pointermove", hover);
      return () => {
        observer.disconnect();
        window.removeEventListener("pointermove", look);
        rows.removeEventListener("pointermove", hover);
        eyes.style.removeProperty("translate");
      };
    }, document.body);
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.body);
    return () => { resize.disconnect(); media.revert(); };
  }, [paused]);

  return <button aria-label={paused ? "Resume motion" : "Pause motion"} onClick={() => setPaused(!paused)}>
    <Pixel name={paused ? "play" : "pause"} /><span>{paused ? "Resume motion" : "Pause motion"}</span>
  </button>;
}
