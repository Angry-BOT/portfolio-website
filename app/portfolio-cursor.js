import gsap from "gsap";

const modes = {
  default: [1, 1, ""],
  section: [1.13, 1.13, ""],
  text: [1.45, .92, ""],
  icon: [1.55, 1.55, ""],
  link: [1.65, 1.65, ""],
  project: [2.75, 1.5, "View ↗"],
  source: [2.75, 1.5, "Code ↗"],
  copy: [.56, .65, ""],
};

function pointerMode(target) {
  if (target.closest(".ind-project-arrow-link")) return "source";
  if (target.closest(".ind-employer-logo, .ind-stage-node > span, .ind-field-icon, .ind-project-icon, svg")) return "icon";
  if (target.closest(".ind-project-main")) return "project";
  if (target.closest("h1, h2, h3")) return "text";
  if (target.closest("a, button, summary")) return "link";
  if (target.closest("p, input, textarea, [contenteditable=true]")) return "copy";
  return target.closest(".ind-workflow, .ind-note, .ind-highlights") ? "section" : "default";
}

export default function mountPortfolioCursor(root) {
  const cursor = root.querySelector(".ind-cursor");
  const follower = cursor.querySelector(".ind-cursor-follower");
  const point = cursor.querySelector(".ind-cursor-point");
  const ring = cursor.querySelector(".ind-cursor-ring");
  const label = cursor.querySelector(".ind-cursor-label");
  const ripple = cursor.querySelector(".ind-cursor-ripple");
  const media = gsap.matchMedia();

  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)", () => {
    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    const pointX = gsap.quickSetter(point, "x", "px");
    const pointY = gsap.quickSetter(point, "y", "px");
    const followX = gsap.quickTo(follower, "x", { duration: .19, ease: "power3.out" });
    const followY = gsap.quickTo(follower, "y", { duration: .19, ease: "power3.out" });
    const ringWidth = gsap.quickTo(ring, "scaleX", { duration: .24, ease: "power3.out" });
    const ringHeight = gsap.quickTo(ring, "scaleY", { duration: .24, ease: "power3.out" });
    const rippleX = gsap.quickSetter(ripple, "x", "px");
    const rippleY = gsap.quickSetter(ripple, "y", "px");
    const pull = gsap.utils.clamp(-11, 11);
    const pulse = gsap.fromTo(ripple, { scale: .45, opacity: .65 }, {
      scale: 2.2, opacity: 0, duration: .48, ease: "power2.out", paused: true, immediateRender: false,
    });
    let pressed = false;
    let pointer = null;

    function resizeRing(mode) {
      const [scaleX, scaleY, caption] = modes[mode];
      const size = pressed ? .79 : 1;
      ringWidth(scaleX * size);
      ringHeight(scaleY * size);
      if (label.textContent !== caption) label.textContent = caption;
    }

    function hide() {
      pressed = false;
      pointer = null;
      delete root.dataset.cursorMode;
    }

    function track(target, x, y) {
      if (!(target instanceof Element) || !root.contains(target)) {
        hide();
        return;
      }

      const magnet = target.closest("[data-cursor-magnet]");
      const box = magnet?.getBoundingClientRect();
      const previous = root.dataset.cursorMode;
      const mode = pointerMode(target);
      if (previous !== mode) {
        root.dataset.cursorMode = mode;
        resizeRing(mode);
      }

      const followLeft = box ? x + pull((box.left + box.width / 2 - x) * .25) : x;
      const followTop = box ? y + pull((box.top + box.height / 2 - y) * .25) : y;

      pointX(x);
      pointY(y);
      if (previous) {
        followX(followLeft);
        followY(followTop);
      } else {
        followX(followLeft, followLeft);
        followY(followTop, followTop);
      }
    }

    function move(event) {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      const { clientX: x, clientY: y } = event;
      pointer = { x, y };
      track(event.target, x, y);
    }

    function syncAfterScroll() {
      if (pointer) {
        const { x, y } = pointer;
        track(document.elementFromPoint(x, y), x, y);
      }
    }

    function setPressed(event, nextPressed) {
      const mode = root.dataset.cursorMode;
      if (event.pointerType !== "mouse" || event.button !== 0 || !mode) return;
      pressed = nextPressed;
      resizeRing(mode);

      if (pressed && event.target instanceof Element && event.target.closest("a, button, summary")) {
        rippleX(event.clientX);
        rippleY(event.clientY);
        pulse.restart();
      }
    }

    root.addEventListener("pointerenter", move, options);
    root.addEventListener("pointermove", move, options);
    root.addEventListener("pointerleave", hide, options);
    root.addEventListener("pointerdown", event => setPressed(event, true), options);
    window.addEventListener("pointerup", event => setPressed(event, false), options);
    window.addEventListener("pointercancel", hide, options);
    window.addEventListener("blur", hide, options);
    // Boundary events handle links passing under a stationary pointer. Only
    // hit-test once at rest to recenter the magnetic ring on its final target.
    root.addEventListener("pointerover", move, options);
    document.addEventListener("scrollend", syncAfterScroll, options);
    window.addEventListener("keydown", event => {
      if (event.key === "Tab") hide();
    }, options);

    return () => {
      listeners.abort();
      hide();
    };
  }, root);

  return () => media.revert();
}
