"use client";

import { useState } from "react";

const example = [
  ["Test request", "Can a customer add a phone to their cart and remove it again?", "Tester"],
  ["Agent run", "Added one phone. Tapped Remove. Opened the cart again.", "T-Crawl"],
  ["Review finding", "The cart still shows one item. Expected an empty cart after removal.", "Human review"],
];

export default function Walkthrough() {
  const [step, setStep] = useState(0);
  const [title, copy, owner] = example[step];
  return (
    <div className="demo" data-rise>
      <div className="demo-head"><strong>T-Crawl</strong>Illustrative run</div>
      <div className="trace" aria-hidden="true">
        <svg viewBox="0 0 400 100" preserveAspectRatio="none">
          {Array.from({ length: 21 }, (_, i) =>
            <path key={i} d={`M0 50 Q55 ${50-i*4.4} 100 50 T200 50 T300 50 T400 50`} />
          )}
        </svg>
        {example.map(([label], i) => <i key={label} className={i === step ? "active" : ""} />)}
      </div>
      <div className="demo-text" aria-live="polite" aria-atomic="true">
        <div key={step}><small>{owner} &nbsp; / &nbsp; {title}</small><p>{copy}</p></div>
      </div>
      <div className="controls">
        <span>0{step + 1} &nbsp; / &nbsp; 03</span>
        <button type="button" onClick={() => setStep((step + 1) % example.length)}>
          {["Run example →", "View finding →", "Replay ↺"][step]}
        </button>
      </div>
    </div>
  );
}
