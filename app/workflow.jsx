"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PortfolioIcon from "./portfolio-icon";

const stages = [
  {
    label: "Scope",
    title: "Scope the change",
    icon: "architecture",
    detail: "Give Claude Code the relevant files, constraints, and acceptance criteria. Review its plan, pick the smallest useful change, and agree on how to verify it.",
    path: [
      { icon: "book", label: "Repository context" },
      { icon: "harness", label: "Claude Code plan" },
      { icon: "review", label: "Reviewed scope" },
    ],
  },
  {
    label: "Prototype",
    title: "Prototype one real workflow",
    icon: "work",
    detail: "Build one end-to-end path with representative data, including empty and failure states. Give coding agents bounded implementation or test tasks, then try the workflow with a user.",
    path: [
      { icon: "architecture", label: "Representative data" },
      { icon: "work", label: "Working prototype" },
      { icon: "review", label: "User feedback" },
    ],
  },
  {
    label: "Verify",
    title: "Verify before merging",
    icon: "review",
    detail: "Run tests in CI and have a person review the diff. For agents, add evals for the final outcome, tool failures, and actions that require human approval.",
    path: [
      { icon: "harness", label: "CI tests" },
      { icon: "architecture", label: "Agent evals" },
      { icon: "review", label: "Human review" },
    ],
  },
  {
    label: "Operate",
    title: "Ship and monitor",
    icon: "sensor",
    detail: "Roll out gradually. Watch error rates, latency, and model cost. Use traces to diagnose failed calls, roll back when needed, and turn recurring issues into regression tests.",
    path: [
      { icon: "work", label: "Gradual rollout" },
      { icon: "sensor", label: "Traces and alerts" },
      { icon: "harness", label: "Regression tests" },
    ],
  },
];

export default function Workflow() {
  const [active, setActive] = useState(0);
  const workflow = useRef(null);
  const tabs = useRef(null);
  const indicator = useRef(null);
  const panels = useRef(null);
  const previous = useRef(active);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const before = previous.current;
    previous.current = active;
    const changedStage = before !== active;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slide = changedStage ? gsap.to(indicator.current, {
      xPercent: active * 100,
      x: active * 3,
      duration: reduceMotion ? 0 : .34,
      ease: "power3.out",
    }) : null;

    const outgoing = panels.current.children[before];
    const incoming = panels.current.children[active];
    const direction = Math.sign(active - before);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const nodes = incoming.querySelectorAll(".ind-stage-node > span");
      const connector = incoming.querySelector(".ind-stage-fill");
      const signal = incoming.querySelector(".ind-stage-signal");
      const firstNodeAt = changedStage ? .25 : 0;
      const nodeInterval = .21;
      const travelTime = nodeInterval * (nodes.length - 1);
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: changedStage ? undefined : {
          trigger: workflow.current,
          start: "clamp(top 81%)",
          once: true,
        },
      });

      if (changedStage) {
        timeline
          .fromTo(outgoing, { autoAlpha: 1, x: 0 }, { autoAlpha: 0, x: direction * -12, duration: .19 }, 0)
          .fromTo(incoming, { opacity: 0, x: direction * 15 }, { opacity: 1, x: 0, duration: .36 }, .075);
      }

      if (changedStage) {
        timeline.from(incoming.querySelectorAll(".ind-stage-copy > *"), {
          opacity: .4, y: 11, duration: .33, stagger: .065,
        }, .13);
      }

      timeline
        .addLabel("signal", firstNodeAt)
        .from(connector, { scaleX: 0, duration: travelTime, ease: "none" }, "signal")
        .fromTo(signal, { opacity: 1, xPercent: 0 }, {
          xPercent: 100, ease: "none", duration: travelTime,
        }, "signal")
        .to(signal, { opacity: 0, duration: .15 }, firstNodeAt + travelTime)
        .from(nodes, {
          scale: .78, opacity: .62, duration: .39, stagger: nodeInterval, ease: "back.out(1.7)",
        }, "signal");
    }, workflow.current);

    return () => {
      slide?.kill();
      media.revert();
    };
  }, [active]);

  function handleKeys(event, index) {
    const last = stages.length - 1;
    const nextIndex = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key];

    if (!Number.isInteger(nextIndex)) return;
    event.preventDefault();
    setActive(nextIndex);
    tabs.current.children[nextIndex].focus();
  }

  return (
    <div className="ind-workflow" ref={workflow}>
      <div className="ind-workflow-tabs" role="tablist" aria-label="Engineering stages" ref={tabs}>
        {stages.map(({ label, icon }, index) => (
          <button
            key={label}
            type="button"
            id={"ind-stage-tab-" + index}
            role="tab"
            aria-selected={active === index}
            aria-controls={"ind-stage-panel-" + index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => handleKeys(event, index)}
          >
            <PortfolioIcon name={icon} />
            <span>{label}</span>
          </button>
        ))}
        <span className="ind-workflow-indicator" ref={indicator} aria-hidden="true" />
      </div>
      <div className="ind-stage-panels" ref={panels}>
        {stages.map(({ label, title, detail, path }, index) => (
          <div
            className="ind-stage-panel"
            key={label}
            id={"ind-stage-panel-" + index}
            role="tabpanel"
            aria-labelledby={"ind-stage-tab-" + index}
            aria-hidden={active !== index}
            inert={active !== index}
            tabIndex={active === index ? 0 : -1}
          >
            <div className="ind-stage-copy">
              <p className="ind-label">Stage {index + 1} of {stages.length}</p>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
            <div className="ind-stage-diagram">
              <div className="ind-stage-track" aria-hidden="true">
                <span className="ind-stage-fill" />
                <span className="ind-stage-signal" />
              </div>
              <ol aria-label={label + " workflow"}>
                {path.map(({ icon, label: node }) => (
                  <li className="ind-stage-node" key={node}>
                    <span><PortfolioIcon name={icon} /></span>
                    {node}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
