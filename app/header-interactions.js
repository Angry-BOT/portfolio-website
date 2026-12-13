export default function mountHeader() {
  const head = document.querySelector(".ind-head");
  const hero = document.querySelector(".hero");
  const nav = head.querySelector(".ind-nav-links");
  const contact = head.querySelector(".ind-quick-contact");
  const progress = head.querySelector(".ind-scroll-progress");
  const mobile = matchMedia("(max-width: 680px)");
  const targets = Array.from(nav.querySelectorAll("a"), link => ({
    link, section: document.querySelector(link.hash),
  }));
  const listeners = new AbortController();
  const listen = (target, type, handler) => {
    target.addEventListener(type, handler, { signal: listeners.signal });
  };

  let frame = 0;
  let current;
  function update() {
    frame = 0;
    const range = document.documentElement.scrollHeight - innerHeight;
    const active = range - scrollY < 32 ? targets.at(-1) :
      targets.findLast(({ section }) => section.getBoundingClientRect().top <= head.offsetHeight + 22);
    const compact = !mobile.matches && hero.getBoundingClientRect().bottom < Math.min(innerHeight * .48, 360);

    progress.style.transform = "scaleX(" + Math.max(0, Math.min(1, scrollY / (range || 1))) + ")";
    head.classList.toggle("is-scrolled", scrollY > 20);
    if (current !== active) {
      current?.link.removeAttribute("aria-current");
      active?.link.setAttribute("aria-current", "location");
      current = active;
    }
    // Avoid hiding a link while a keyboard user is interacting with it.
    if (compact === nav.inert || (!mobile.matches && head.querySelector(":focus-visible"))) return;
    head.classList.toggle("is-compact", compact);
    nav.inert = compact;
    contact.inert = !compact;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  listen(window, "scroll", schedule);
  listen(window, "resize", schedule);
  listen(head, "focusout", schedule);
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);
  update();

  const buildMenu = head.querySelector(".ind-build-menu");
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

  return () => {
    listeners.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
