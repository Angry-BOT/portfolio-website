import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const notes = [];
if (!existsSync("node_modules/next/dist/docs")) notes.push("Next.js docs are missing. Run npm ci before code changes.");
if (Number(process.versions.node.split(".")[0]) < 22) notes.push("This portfolio requires Node 22 or newer.");
try {
  const status = execFileSync("git", ["status", "--porcelain", "-uno"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  if (status.trim()) notes.push("Tracked changes already exist. Inspect git status and preserve unrelated work.");
} catch {
  notes.push("Could not check the Git working tree.");
}
if (notes.length) {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: notes.join(" ") },
  }));
}
