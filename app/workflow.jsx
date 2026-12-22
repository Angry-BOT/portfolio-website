import PortfolioIcon from "./portfolio-icon";

const stages = [
  ["Scope", "architecture", "I give Claude Code the task, relevant files and a clear test for success."],
  ["Prototype", "work", "I build one flow and test it with a user, including failure cases."],
  ["Verify", "review", "I run tests, review code and check agent decisions and approvals."],
  ["Operate", "sensor", "I roll out gradually, track latency and cost, and turn failures into tests."],
];

export default function Workflow() {
  return <ol className="workflow">
    {stages.map(([label, icon, detail]) => (
      <li key={label}>
        <h4><PortfolioIcon name={icon} />{label}</h4>
        <p>{detail}</p>
      </li>
    ))}
  </ol>;
}
