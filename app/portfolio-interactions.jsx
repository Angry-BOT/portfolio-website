"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import mountPortfolioCursor from "./portfolio-cursor";

export default function PortfolioInteractions() {
  useLayoutEffect(() => mountPortfolio(document.getElementById("sd-indigo")), []);
  return null;
}

function mountPortfolio(root) {
  if (!root) return;
  const listeners = new AbortController();
  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, { ...options, signal: options?.signal ?? listeners.signal });
  };
  const find = selector => root.querySelector(selector);
  const motion = gsap;
  motion.registerPlugin(ScrollTrigger, ScrambleTextPlugin);
  const unmountCursor = mountPortfolioCursor(root);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const mobileHeader = matchMedia("(max-width: 680px)");
  const canAnimate = () => Boolean(motion && !reduced.matches);
  const head = find(".ind-head");
  const hero = find(".ind-hero");
  const nav = head.querySelector(".ind-nav-links");
  const navLinks = Array.from(nav.querySelectorAll("a"));
  const navTargets = [
    { hash: "#ind-about", section: find("#about") },
    { hash: "#ind-project-index", section: find(".ind-project-index") },
    { hash: "#ind-contact", section: find("#contact") },
  ];
  const contact = find(".ind-quick-contact");
  const logo = find(".ind-logo");
  const name = find(".ind-wordmark-text");

  function swap(incoming, outgoing) {
    if (!canAnimate()) return;
    const elements = [incoming, outgoing];
    motion.killTweensOf(elements);
    const done = "transform,opacity,visibility";
    motion.fromTo(incoming, {autoAlpha:0,y:7,scale:.96}, {autoAlpha:1,y:0,scale:1,duration:.33,ease:"power3.out",clearProps:done});
    motion.fromTo(outgoing, {autoAlpha:1,y:0,scale:1}, {autoAlpha:0,y:-7,scale:.96,duration:.22,ease:"power2.out",clearProps:done});
  }

  let scrollFrame = 0;
  let activeHash;
  let compactAt, endAt;
  // Cache the section offsets until the layout changes.
  function measureHeader() {
    const y = scrollY;
    const offset = head.offsetHeight + 22;
    for (const target of navTargets) {
      target.start = target.section.getBoundingClientRect().top + y - offset;
    }
    compactAt = hero.getBoundingClientRect().bottom + y - Math.min(innerHeight * .48, 360);
    endAt = document.documentElement.scrollHeight - innerHeight - 32;
    scheduleHeader();
  }
  function updateHeader() {
    scrollFrame = 0;
    const y = scrollY;
    const activeTarget = y >= endAt ? navTargets.at(-1) : navTargets.findLast(target => y >= target.start);
    if (activeTarget?.hash !== activeHash) {
      activeHash = activeTarget?.hash;
      navLinks.forEach(link => {
        if (link.hash === activeHash) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    const compact = !mobileHeader.matches && y > compactAt;
    if (compact === head.classList.contains("is-compact") || (!mobileHeader.matches && head.querySelector(":focus-visible"))) return;
    head.classList.toggle("is-compact", compact);
    nav.inert = compact;
    contact.inert = !compact;
    if (mobileHeader.matches) {
      motion.killTweensOf([nav, contact, logo, name]);
      motion.set([nav, contact, logo, name], { clearProps: "transform,opacity,visibility" });
      return;
    }
    swap(compact ? contact : nav, compact ? nav : contact);
    swap(compact ? logo : name, compact ? name : logo);
  }
  function scheduleHeader() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeader);
  }
  listen(window,"scroll", scheduleHeader, {passive:true});
  const layout = new ResizeObserver(measureHeader);
  for (const element of [root, head, ...find("main").children]) layout.observe(element);
  listen(window,"resize", measureHeader, {passive:true});
  listen(window,"hashchange", scheduleHeader);
  listen(document,"scrollend", scheduleHeader);
  listen(head,"focusout", scheduleHeader);
  measureHeader();
  function showName(show) {
    if (!head.classList.contains("is-compact")) return;
    head.classList.toggle("show-name", show);
    swap(show ? name : logo, show ? logo : name);
  }
  const wordmark = find(".ind-mark");
  listen(wordmark,"pointerenter", () => showName(true));
  listen(wordmark,"pointerleave", () => showName(wordmark.matches(":focus-visible")));
  listen(wordmark,"focus", () => showName(true));
  listen(wordmark,"blur", () => showName(wordmark.matches(":hover")));

  const buildMenu = find(".ind-build-menu");
  const buildTrigger = buildMenu.querySelector("summary");
  let buildOpenedByHover = false;

  function closeBuildMenu() {
    buildOpenedByHover = false;
    buildMenu.open = false;
  }

  listen(buildMenu, "pointerenter", event => {
    if (event.pointerType !== "mouse" || buildMenu.open) return;
    buildOpenedByHover = true;
    buildMenu.open = true;
  });
  listen(buildMenu, "pointerleave", event => {
    if (event.pointerType === "mouse" && buildOpenedByHover && !buildMenu.contains(document.activeElement)) {
      closeBuildMenu();
    }
  });
  listen(buildTrigger, "click", event => {
    if (!buildOpenedByHover) return;
    event.preventDefault();
    buildOpenedByHover = false;
  });
  listen(buildMenu, "focusout", event => {
    if (!buildMenu.contains(event.relatedTarget) && !(buildOpenedByHover && buildMenu.matches(":hover"))) {
      closeBuildMenu();
    }
  });
  listen(document, "pointerdown", event => {
    if (buildMenu.open && !buildMenu.contains(event.target)) closeBuildMenu();
  });
  listen(document, "keydown", event => {
    if (event.key !== "Escape" || !buildMenu.open) return;
    const restoreFocus = buildMenu.contains(document.activeElement);
    closeBuildMenu();
    if (restoreFocus) buildTrigger.focus({ preventScroll: true });
  });

  const profile = find(".ind-profile");
  const profileTrigger = profile.querySelector("button");
  const profileLinks = find(".ind-profile-links");
  const profileActions = Array.from(profileLinks.querySelectorAll("a"));
  let pinned = false;
  let profileAnimation;

  function clearProfileAnimation() {
    const animation = profileAnimation;
    profileAnimation = undefined;
    animation?.revert();
  }

  function createProfileAnimation() {
    const destinations = profileActions.map(link => ({
      x: profileLinks.clientWidth / 2 - link.offsetLeft,
      y: profileLinks.clientHeight / 2 - link.offsetTop,
    }));
    const openScale = Number(getComputedStyle(profile).getPropertyValue("--portrait-open-scale"));

    return motion.timeline({ paused: true, onReverseComplete: clearProfileAnimation })
      .fromTo(profileTrigger, { scale: 1 }, { scale: openScale, duration: .36, ease: "power3.out" }, 0)
      .fromTo(profileActions, {
        x: i => destinations[i].x, y: i => destinations[i].y, scale: .48, autoAlpha: 0,
      }, {
        x: 0, y: 0, scale: 1, autoAlpha: 1, duration: .44,
        stagger: { each: .045, from: "center" }, ease: "back.out(1.12)",
      }, .03);
  }

  function toggleProfile(open) {
    if (profile.classList.contains("is-open") === open) return;
    profile.classList.toggle("is-open", open);
    profileTrigger.setAttribute("aria-expanded", String(open));
    profileLinks.inert = !open;
    if (!canAnimate()) return;
    if (open) {
      profileAnimation ??= createProfileAnimation();
      profileAnimation.play();
    } else {
      profileAnimation?.reverse();
    }
  }
  listen(profile,"pointerenter", event => { if (event.pointerType === "mouse" && fine.matches) toggleProfile(true); });
  listen(profile,"pointerleave", () => { if (!pinned && !profileLinks.contains(document.activeElement)) toggleProfile(false); });
  listen(profileTrigger,"click", () => { pinned=!pinned; toggleProfile(pinned); });
  listen(profile,"keydown", event => {
    if (event.key === "Escape") { pinned=false; profileTrigger.focus(); toggleProfile(false); }
  });
  listen(profile,"focusout", event => {
    if (!profile.contains(event.relatedTarget) && !profile.matches(":hover")) { pinned=false; toggleProfile(false); }
  });
  listen(document,"pointerdown", event => {
    if (!profile.contains(event.target)) { pinned=false; toggleProfile(false); }
  });

  const employers = find(".ind-companies");
  const hoverEmployer = find(".ind-employer-float");
  const selectedEmployer = find(".ind-employer-selection");
  const employerButtons = Array.from(employers.querySelectorAll("button[data-employer]"));
  function copyContent(panel, source) {
    panel.replaceChildren(...Array.from(source.childNodes, child => child.cloneNode(true)));
  }
  function fillEmployer(panel, button) {
    copyContent(panel, find(button.dataset.employer));
  }
  function hideEmployer() {
    if (motion) motion.to(hoverEmployer,{autoAlpha:0,scale:.97,duration:canAnimate()?.18:0,overwrite:true});
    else hoverEmployer.style.visibility="hidden";
  }
  function placeEmployer(event, immediate=false) {
    const bounds=employers.getBoundingClientRect();
    const x=Math.max(0,Math.min(event.clientX-bounds.left+16,bounds.width-hoverEmployer.offsetWidth));
    const y=event.clientY-bounds.top+(event.clientY+hoverEmployer.offsetHeight+20>innerHeight?-hoverEmployer.offsetHeight-12:18);
    if (motion) {
      if (immediate || !canAnimate()) motion.set(hoverEmployer,{x,y});
      else motion.to(hoverEmployer,{x,y,duration:.26,ease:"power3.out",overwrite:"auto"});
    } else hoverEmployer.style.transform=`translate(${x}px,${y}px)`;
  }
  const employerLogos = employerButtons.map(button => button.querySelector(".ind-employer-logo"));

  function animateEmployerLogo(button, tapped = false) {
    if (!canAnimate()) return;
    const mark = button.querySelector(".ind-employer-logo");
    motion.killTweensOf(mark);
    motion.timeline()
      .to(mark, { y: tapped ? -3 : -5, scale: 1.08, duration: .18, ease: "power2.out" })
      .to(mark, { y: 0, scale: 1, duration: .34, ease: "back.out(1.6)", clearProps: "transform" });
  }
  listen(reduced, "change", () => {
    motion.killTweensOf(employerLogos);
    motion.set(employerLogos, { clearProps: "transform" });
  });

  employerButtons.forEach(button => {
    listen(button,"pointerenter", event => {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      animateEmployerLogo(button);
      if (mobileHeader.matches || button.getAttribute("aria-expanded") === "true") return;
      fillEmployer(hoverEmployer,button);
      placeEmployer(event,true);
      if (motion) motion.fromTo(hoverEmployer,{autoAlpha:0,scale:.96},{autoAlpha:1,scale:1,duration:canAnimate()?.28:0,ease:"power3.out",overwrite:"auto"});
      else { hoverEmployer.style.opacity=1; hoverEmployer.style.visibility="visible"; }
    });
    listen(button,"pointermove", event => {
      if (event.pointerType === "mouse" && fine.matches && !mobileHeader.matches) placeEmployer(event);
    });
    listen(button,"pointerleave",hideEmployer);
    listen(button,"click", () => {
      animateEmployerLogo(button, true);
      const open=button.getAttribute("aria-expanded")!=="true";
      employerButtons.forEach(item=>item.setAttribute("aria-expanded",String(open&&item===button)));
      selectedEmployer.hidden=!open;
      hideEmployer();
      if (open) {
        fillEmployer(selectedEmployer,button);
        selectedEmployer.setAttribute("aria-labelledby",button.id);
        if (canAnimate()) motion.fromTo(selectedEmployer,{opacity:0,y:9},{opacity:1,y:0,duration:.28,ease:"power2.out",clearProps:"transform,opacity",overwrite:true});
      }
      if (canAnimate()) ScrollTrigger.refresh(true);
    });
  });
  listen(employers,"keydown", event => {
    if (event.key !== "Escape") return;
    employerButtons.find(button => button.getAttribute("aria-expanded")==="true")?.click();
    hideEmployer();
  });

  const index = find(".ind-project-index");
  const preview = find(".ind-hover-preview");
  const previewLayers = Array.from(preview.children);
  const projectRows = Array.from(index.querySelectorAll("[data-preview]"));
  let activePreview;
  let activeLayer;
  let pointerRow;
  let pointerPosition;
  let previewVisible = false;
  let moveX;
  let moveY;

  function movePreview(row, event, immediate) {
    const bounds = index.getBoundingClientRect();
    const previewWidth = preview.offsetWidth;
    const previewHeight = preview.offsetHeight;
    const x = event
      ? motion.utils.clamp(0, Math.max(0, bounds.width - previewWidth), event.clientX - bounds.left + 24)
      : bounds.width - previewWidth;
    const y = event
      ? motion.utils.clamp(-80, Math.max(-80, bounds.height - previewHeight), event.clientY - bounds.top - previewHeight * .78)
      : row.getBoundingClientRect().top - bounds.top - previewHeight - 8;

    if (immediate || !event) {
      if (moveX) {
        moveX.tween.kill();
        moveY.tween.kill();
        moveX = moveY = undefined;
      }
      motion.set(preview, { x, y });
      return;
    }

    moveX ??= motion.quickTo(preview, "x", { duration: .26, ease: "power3.out" });
    moveY ??= motion.quickTo(preview, "y", { duration: .26, ease: "power3.out" });
    moveX(x);
    moveY(y);
  }

  function showPreview(row, event) {
    const entering = !previewVisible;
    const crossfade = !entering || Number(motion.getProperty(preview, "opacity")) > 0;
    movePreview(row, event, !crossfade);

    if (row !== activePreview) {
      const outgoing = activeLayer;
      const incoming = previewLayers.find(layer => layer !== outgoing);
      motion.killTweensOf(previewLayers);
      copyContent(incoming, find(row.dataset.preview));
      if (outgoing) motion.set(outgoing, { zIndex: 0, autoAlpha: 1 });
      motion.set(incoming, { zIndex: 1 });
      motion.fromTo(incoming, { autoAlpha: crossfade ? 0 : 1 }, {
        autoAlpha: 1,
        duration: crossfade ? .2 : 0,
        ease: "power2.out",
        onComplete: () => {
          if (!outgoing) return;
          motion.set(outgoing, { autoAlpha: 0 });
          outgoing.replaceChildren();
        },
      });
      activeLayer = incoming;
      activePreview = row;
    }

    if (!entering) return;
    previewVisible = true;
    motion.to(preview, { autoAlpha: 1, duration: .21, ease: "power2.out", overwrite: "auto" });
  }

  function hidePreview() {
    if (!previewVisible) return;
    previewVisible = false;
    motion.to(preview, { autoAlpha: 0, duration: .16, overwrite: "auto" });
  }

  function resetPreview() {
    moveX?.tween.kill();
    moveY?.tween.kill();
    moveX = moveY = undefined;
    motion.killTweensOf([preview, ...previewLayers]);
    motion.set([preview, ...previewLayers], { clearProps: "transform,opacity,visibility,zIndex" });
    previewLayers.forEach(layer => layer.replaceChildren());
    activePreview = activeLayer = pointerRow = pointerPosition = undefined;
    previewVisible = false;
  }

  function updatePreview() {
    if (mobileHeader.matches || !canAnimate()) return;
    const focusedRow = document.activeElement?.matches(":focus-visible")
      ? document.activeElement.closest("[data-preview]")
      : null;
    if (focusedRow && index.contains(focusedRow)) showPreview(focusedRow);
    else if (pointerRow && fine.matches) showPreview(pointerRow, pointerPosition);
    else hidePreview();
  }

  projectRows.forEach(row => {
    function trackPointer(event) {
      if (event.pointerType !== "mouse" || !fine.matches || mobileHeader.matches || !canAnimate()) return;
      pointerRow = row;
      pointerPosition = event;
      updatePreview();
    }

    listen(row, "pointerenter", trackPointer);
    listen(row, "pointermove", trackPointer);
    listen(row, "pointerleave", event => {
      if (pointerRow !== row) return;
      pointerRow = pointerPosition = undefined;
      const nextRow = event.relatedTarget?.closest?.("[data-preview]");
      if (!nextRow || !index.contains(nextRow)) updatePreview();
    });
  });

  listen(index, "focusin", updatePreview);
  listen(index, "focusout", event => {
    if (!index.contains(event.relatedTarget)) hidePreview();
  });
  [reduced, fine, mobileHeader].forEach(query => listen(query, "change", () => {
    resetPreview();
    updatePreview();
  }));

  function openLinkedDetails(hash) {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches(".ind-employer-button[aria-expanded=false]")) target.click();
  }

  listen(window, "hashchange", () => openLinkedDetails(window.location.hash));
  openLinkedDetails(window.location.hash);

  const media = motion.matchMedia();
  const revealed = new WeakSet();
  let introduced = Boolean(location.hash) || scrollY > 80;
  const introLabel = hero.querySelector("[data-decode-label]");
  const footer = find(".ind-footer");
  const labels = Array.from(root.querySelectorAll("[data-decode-label]"), label => [label, label.textContent]);
  const originalLabels = new Map(labels);
  const decoded = new WeakSet();
  const decodeVars = label => ({
    scrambleText: { text: originalLabels.get(label), chars: "01+-", speed: .65, revealDelay: .035 },
    duration: .42,
    ease: "none",
  });
  media.add("(prefers-reduced-motion: no-preference)", context => {
    const interact = new AbortController();
    const options = { signal: interact.signal };
    listen(root, "click", event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest("a[href^='#']");
      if (!link?.hash || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target || !root.contains(target)) return;

      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      openLinkedDetails(link.hash);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, options);

    if (!introduced) {
      introduced = true;
      hero.classList.add("is-entering");
      const intro = motion.timeline({
        defaults: { ease: "power3.out", clearProps: "transform,opacity" },
        onComplete: () => hero.classList.remove("is-entering"),
      })
        .addLabel("headline", .05)
        .from(".ind-profile", { opacity: .64, scale: .93, y: 12, duration: .48 }, 0)
        .from(".ind-intro", { opacity: .52, y: 9, duration: .38 }, .07)
        .to(introLabel, decodeVars(introLabel), .08)
        .from(".ind-hero-object", { opacity: 0, y: 14, scale: .8, duration: .55, stagger: .08 }, .09)
        .from("#ind-title b .ind-letter", {
          opacity: .4, yPercent: 70, duration: .48, stagger: .016, ease: "power3.out",
        }, "headline")
        .from("#ind-title em .ind-letter", {
          opacity: .4, yPercent: 75, rotation: -5, duration: .53,
          stagger: { amount: .18, from: "center" }, ease: "power3.out",
        }, "headline+=.12")
        .from(".ind-summary,.ind-hero-action", { opacity: .65, y: 9, duration: .37, stagger: .055 }, "headline+=.26");
      listen(window, "scroll", () => intro.timeScale(2.5), { ...options, once: true, passive: true });
    }

    if (!CSS.supports("animation-timeline: scroll(root block)")) {
      motion.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: 0, end: "max", scrub: true },
      })
        .to(".ind-page-wash", { xPercent: -4.5, yPercent: 1.4, duration: .30 })
        .to(".ind-page-wash", { xPercent: 1.7, yPercent: 3.8, duration: .37 })
        .to(".ind-page-wash", { xPercent: -5.5, yPercent: 1.2, duration: .33 })
        .to(".ind-scroll-progress", { scaleX: 1, duration: 1 }, 0);
    }

    motion.to(".ind-hero-object img", {
      yPercent: index => index === 0 ? -30 : 28,
      rotation: index => index === 0 ? -12 : 13,
      opacity: .30,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });

    if (fine.matches) {
      for (const section of [hero, footer]) {
        const objects = Array.from(section.querySelectorAll(".ind-hero-object img, .ind-footer-object img"), image => ({
          x: motion.quickTo(image, "x", { duration: .44, ease: "power3.out" }),
          y: motion.quickTo(image, "y", { duration: .44, ease: "power3.out" }),
        }));
        listen(section, "pointermove", event => {
          if (event.pointerType !== "mouse") return;
          const bounds = section.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          objects.forEach((object, index) => {
            const direction = index === 0 ? 1 : -1;
            object.x(x * 28 * direction);
            object.y(y * 18 * direction);
          });
        }, options);
        listen(section, "pointerleave", () => objects.forEach(object => {
          object.x(0);
          object.y(0);
        }), options);
      }
    }

    context.add("decodeLabel", label => {
      if (label.getBoundingClientRect().bottom <= 0) return;
      decoded.add(label);
      motion.to(label, decodeVars(label));
    });
    originalLabels.forEach((_, label) => {
      if (label === introLabel || decoded.has(label)) return;
      ScrollTrigger.create({
        trigger: label,
        start: "clamp(top 97%)",
        once: true,
        onEnter: () => context.decodeLabel(label),
      });
    });

    const evidence = find(".ind-evidence-highlight");
    motion.fromTo(evidence, { "--evidence-progress": 0 }, {
      "--evidence-progress": 1, ease: "none",
      scrollTrigger: { trigger: evidence, start: "top 93%", end: "top 74%", scrub: true },
    });
    document.fonts.ready.then(() => {
      if (!interact.signal.aborted) ScrollTrigger.refresh(true);
    });
    context.add("letter", (slot,direction) => {
      const glyph=slot.firstElementChild;
      if (motion.isTweening(glyph) || (hero.classList.contains("is-entering") && hero.contains(slot))) return;
      const travel=innerWidth<681?7:13;
      motion.timeline({onComplete:()=>motion.set(glyph,{clearProps:"transform,filter"})})
        .to(glyph,{x:direction*travel,y:-travel*.78,rotate:direction*8,filter:"blur(.42px)",duration:.24,ease:"power2.out"})
        .to(glyph,{x:0,y:0,rotate:0,filter:"blur(0px)",duration:.39,ease:"back.out(1.45)"});
    });
    root.querySelectorAll(".ind-letter").forEach(slot=>listen(slot,"pointerenter",event=>{
      if (event.pointerType !== "mouse" || !fine.matches || ScrollTrigger.isScrolling()) return;
      context.letter(slot, event.clientX < slot.getBoundingClientRect().left + slot.offsetWidth / 2 ? 1 : -1);
    },options));
    find(".ind-footer-title").addEventListener("focus",event=>{
      if(event.currentTarget.matches(":focus-visible")) Array.from(event.currentTarget.querySelectorAll(".ind-letter")).slice(0,5).forEach((slot,i)=>context.letter(slot,i%2===0?1:-1));
    },options);
    context.add("rise", heading => {
      if (heading.getBoundingClientRect().bottom <= 0) return;
      revealed.add(heading);
      const footerTitle = heading.querySelector(".ind-footer-title");
      if (footerTitle) {
        motion.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" } })
          .from(footerTitle.children, { opacity: .55, y: 16, stagger: .065, duration: .44 }, 0)
          .from(footer.querySelectorAll(".ind-footer-object"), {
            opacity: 0, scale: .74, y: 23, x: index => index === 0 ? -17 : 17,
            stagger: .08, duration: .56, ease: "back.out(1.2)",
          }, .04)
          .from(footer.querySelectorAll(".ind-footer-glint"), {
            opacity: 0, scale: .38, duration: .32, stagger: .07,
          }, .22);
        return;
      }

      // Reuse the two typeset phrases so line wrapping never changes mid-scroll.
      const reveal = motion.timeline({
        defaults: { ease: "power3.out", clearProps: "transform,opacity" },
      }).from(heading.children, {
        opacity: .55, y: 16, duration: .43, stagger: .065,
      });

      if (heading.id === "ind-about-title") {
        reveal.from(".ind-introduction-copy p", {
          opacity: .67, y: 10, duration: .38, stagger: .06,
        }, .08);
      }
    });

    root.querySelectorAll("[data-text-reveal]").forEach(heading => {
      if (revealed.has(heading)) return;
      ScrollTrigger.create({
        trigger: heading,
        start: "clamp(top 96%)",
        once: true,
        onEnter: () => context.rise(heading),
      });
    });

    context.add("riseDetails", elements => motion.from(elements, {
      opacity: .65, y: 9, stagger: .04, duration: .34,
      ease: "power3.out", clearProps: "transform,opacity",
    }));
    ScrollTrigger.batch(root.querySelectorAll(".ind-project-row strong, .ind-field-metric strong"), {
      start: "clamp(top 96%)",
      once: true,
      onEnter: elements => context.riseDetails(elements),
    });

    return () => {
      interact.abort();
      originalLabels.forEach((text, label) => { label.textContent = text; });
      hero.classList.remove("is-entering");
      clearProfileAnimation();
      motion.killTweensOf([hoverEmployer,nav,contact,logo,name,selectedEmployer]);
      motion.set([hoverEmployer,nav,contact,logo,name,selectedEmployer],{clearProps:"transform,opacity,visibility"});
    };
  },root);

  root.dataset.interactive = "true";
  return () => {
    delete root.dataset.interactive;
    listeners.abort();
    layout.disconnect();
    cancelAnimationFrame(scrollFrame);
    media.revert();
    unmountCursor();
    clearProfileAnimation();
    resetPreview();
    motion.killTweensOf([hoverEmployer, nav, contact, logo, name, selectedEmployer, ...employerLogos]);
    motion.set(employerLogos, { clearProps: "transform" });
  };
}
