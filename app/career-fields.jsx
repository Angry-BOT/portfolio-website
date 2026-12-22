const engineering = [
  "Enterprise payroll",
  "Influencer marketing",
  "Agentic QA",
];

const ai = [
  "Claude Agent SDK",
  "LangChain",
  "LangGraph",
  "Harness engineering",
  "Kubernetes (K8s)",
  "System design",
  "Human-in-the-loop workflows",
];

const tools = [
  "Claude Code",
  "Codex",
  "Google Antigravity",
];

const hobbies = [
  "Reverse engineering",
  "Gaming",
  "Building AI-enabled IoT devices",
  "Exploring new technology",
  "Reading technical articles",
];

function CareerItems({ items }) {
  return (
    <ul className="ind-career-items">
      {items.map(name => <li key={name}>{name}</li>)}
    </ul>
  );
}

function Reel({ value }) {
  return <span className="reel">
    <span className="sr-only">{value}</span>
    <span aria-hidden="true">{Array.from({length: value+1}, (_,i)=><span key={i}>{i}</span>)}</span>
  </span>;
}

export default function CareerFields() {
  return (
    <div className="ind-impact-fields">
      <div className="ind-impact-field">
        <h3>Total experience</h3>
        <p className="ind-field-metric"><strong><Reel value={6} />+</strong> years</p>
        <p className="ind-field-summary">Software engineering since April 2020, including internships.</p>
        <CareerItems items={engineering} />
        <a className="ind-career-link" href="#experience">View company experience <span aria-hidden="true">↗</span></a>
      </div>
      <div className="ind-impact-field">
        <h3>AI Experience</h3>
        <p className="ind-field-metric"><strong><Reel value={2} />+</strong> years</p>
        <p className="ind-field-summary">Building AI agents and the systems around them.</p>
        <CareerItems items={ai} />
      </div>
      <div className="ind-impact-field ind-impact-compact">
        <h3>Agentic tools I love</h3>
        <CareerItems items={tools} />
      </div>
      <div className="ind-impact-field ind-impact-compact">
        <h3>Hobbies</h3>
        <CareerItems items={hobbies} />
      </div>
    </div>
  );
}
