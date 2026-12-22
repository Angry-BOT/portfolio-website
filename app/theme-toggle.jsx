"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { localTheme, readThemePreference, themeStorageKey } from "./theme-preference";

function prepareReveal(root, button) {
  const bounds = button.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const width = root.clientWidth;
  const height = root.clientHeight;
  const reach = Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y)));

  root.style.setProperty("--ind-theme-x", x + "px");
  root.style.setProperty("--ind-theme-y", y + "px");
  root.style.setProperty("--ind-theme-reach", reach + "px");
  root.dataset.themeReveal = "";
}

function clearReveal(root) {
  delete root.dataset.themeReveal;
  ["x", "y", "reach"].forEach(property => root.style.removeProperty("--ind-theme-" + property));
}

export default function ThemeToggle() {
  const glyph = useRef(null);
  const override = useRef(null);
  const animation = useRef(null);
  const transition = useRef(null);
  const [choice, setChoice] = useState("auto");
  const [hint, setHint] = useState(false);

  function applyTheme(mode) {
    document.documentElement.dataset.portfolioTheme = mode;
  }

  function stopReveal() {
    if (!transition.current) return;
    transition.current.skipTransition();
    transition.current = null;
    clearReveal(document.documentElement);
  }

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncTheme = () => {
      stopReveal();
      setChoice(override.current ?? "auto");
      applyTheme(override.current ?? localTheme());
    };
    const checkTime = () => {
      if (!override.current && !document.hidden && document.documentElement.dataset.portfolioTheme !== localTheme()) syncTheme();
    };
    const syncStorage = event => {
      if (event.key !== themeStorageKey && event.key !== null) return;
      override.current = readThemePreference();
      syncTheme();
    };
    const stopAnimation = () => {
      animation.current?.revert();
      animation.current = null;
    };

    override.current = readThemePreference();
    syncTheme();
    setHint(!override.current);
    const dismiss = setTimeout(() => setHint(false), 8000);
    const clock = setInterval(checkTime, 30000);
    document.addEventListener("visibilitychange", checkTime);
    window.addEventListener("storage", syncStorage);
    const syncMotion = () => {
      if (!reducedMotion.matches) return;
      stopAnimation();
      syncTheme();
    };
    reducedMotion.addEventListener("change", syncMotion);
    return () => {
      clearTimeout(dismiss);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", checkTime);
      window.removeEventListener("storage", syncStorage);
      reducedMotion.removeEventListener("change", syncMotion);
      stopAnimation();
      stopReveal();
    };
  }, []);

  function toggleTheme(event) {
    const root = document.documentElement;
    const value = event.currentTarget.value;
    const mode = value === "auto" ? localTheme() : value;
    override.current = value === "auto" ? null : value;
    setChoice(value);
    setHint(false);
    stopReveal();
    try {
      if (override.current) localStorage.setItem(themeStorageKey, value);
      else localStorage.removeItem(themeStorageKey);
    } catch {
      // Theme switching also works when browser storage is unavailable.
    }
    animation.current?.revert();
    animation.current = null;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || root.hasAttribute("data-paused");
    const animateGlyph = () => {
      if (reduced) return;
      animation.current = gsap.fromTo(glyph.current, {
        rotate: mode === "dark" ? -48 : 48, scale: .72, opacity: .52,
      }, {
        rotate: 0, scale: 1, opacity: 1, duration: .40, ease: "back.out(1.4)", clearProps: "transform,opacity",
      });
    };

    if (reduced || typeof document.startViewTransition !== "function" ||
        typeof CSS.registerProperty !== "function" || root.dataset.portfolioTheme === mode) {
      applyTheme(mode);
      animateGlyph();
      return;
    }

    prepareReveal(root, event.currentTarget);
    const reveal = document.startViewTransition(() => {
      if (transition.current === reveal) flushSync(() => applyTheme(mode));
    });
    transition.current = reveal;
    reveal.ready.then(() => {
      if (transition.current === reveal) animateGlyph();
    }, () => {});
    const cleanup = () => {
      if (transition.current !== reveal) return;
      transition.current = null;
      clearReveal(root);
    };
    reveal.finished.then(cleanup, cleanup);
  }

  return (
    <label className="ind-theme-toggle">
      <span className="ind-theme-glyph" ref={glyph} aria-hidden="true">
        <svg className="ind-theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.1" fill="currentColor" fillOpacity=".18" />
          <path d="M12 2.7v2m0 14.6v2M2.7 12h2m14.6 0h2M5.4 5.4l1.4 1.4m10.4 10.4 1.4 1.4m0-13.2-1.4 1.4M6.8 17.2l-1.4 1.4" />
        </svg>
        <svg className="ind-theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M20.9 14.2A8.6 8.6 0 0 1 9.8 3.1a9 9 0 1 0 11.1 11.1Z" fill="currentColor" fillOpacity=".2" />
          <path d="m16.7 3.1.8 2.3 2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8Z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="theme-choice" aria-hidden="true">{choice}</span>
      <svg className="theme-caret" aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="m2 4 4 4 4-4"/>
      </svg>
      <select aria-label="Theme" aria-describedby="theme-hint" value={choice} onChange={toggleTheme}>
        <option value="auto">Auto (local time)</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <span id="theme-hint" className={hint && choice === "auto" ? "show-hint" : ""}>
        {choice === "auto" ? "Using local time. Switch to light or dark." : "Choose Auto to follow your local time."}
      </span>
    </label>
  );
}
