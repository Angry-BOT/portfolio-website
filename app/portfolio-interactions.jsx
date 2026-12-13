"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import mountHeader from "./header-interactions";

export default function PortfolioInteractions() {
  useLayoutEffect(() => {
    const unmountHeader = mountHeader();
    function revealRole(hash = location.hash) {
      if (!/^#role-\d+$/.test(hash)) return;
      const role = document.getElementById(hash.slice(1));
      if (role) role.open = true;
    }
    const onHash = () => revealRole();
    const onCompany = event => {
      const link = event.target.closest("a");
      if (link && !event.ctrlKey && !event.metaKey) revealRole(link.hash);
    };
    const companies = document.querySelector(".companies");
    revealRole();
    companies.addEventListener("click", onCompany);
    window.addEventListener("hashchange", onHash);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({ autoRaf: true, lerp: .13, stopInertiaOnNavigate: true });
      gsap.from("[data-enter]", {
        y: 22, opacity: 0, stagger: .08, duration: .8, ease: "power3.out", clearProps: "opacity,transform",
      });
      const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add("revealed");
          observer.unobserve(target);
        });
      });
      document.querySelectorAll("[data-rise]").forEach(el => observer.observe(el));
      return () => {
        scroll.destroy();
        observer.disconnect();
      };
    });
    return () => {
      unmountHeader();
      companies.removeEventListener("click", onCompany);
      window.removeEventListener("hashchange", onHash);
      media.revert();
    };
  }, []);
  return null;
}
