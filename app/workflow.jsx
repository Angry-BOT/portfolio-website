"use client";

import { useRef, useState } from "react";
import PortfolioIcon from "./portfolio-icon";

const stages = [
  {
    label: "Scope",
    title: "Scope the change",
    icon: "architecture",
    detail: "I give Claude Code the files, constraints, and acceptance criteria. I review the plan and pick the smallest useful change I can verify.",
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
    detail: "I build one path with representative data, including empty and error states. Agents handle specific code or tests. I try the result with a user.",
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
    detail: "I pair CI tests with human code review. For agents, I check outcomes, tool failures, and actions that need approval.",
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
    detail: "I roll out gradually, tracking errors, latency, and model cost. I trace failures, roll back if needed, and turn recurring issues into regression tests.",
    path: [
      { icon: "work", label: "Gradual rollout" },
      { icon: "sensor", label: "Traces and alerts" },
      { icon: "harness", label: "Regression tests" },
    ],
  },
];

export default function Workflow() {
  const [active, setActive] = useState(0);
  const tabs = useRef(null);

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
    <div className="ind-workflow">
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
        <span className="ind-workflow-indicator" style={{ transform: "translateX(" + active * 100 + "%)" }} aria-hidden="true" />
      </div>
      <div className="ind-stage-panels">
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
