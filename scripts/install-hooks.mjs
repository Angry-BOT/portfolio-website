import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, readdirSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const current = spawnSync("git", ["config", "--get", "core.hooksPath"], { encoding: "utf8" });
if (current.status === 0 && current.stdout.trim() !== ".githooks") {
  throw new Error("Existing core.hooksPath detected. Review it before changing hooks.");
}
if (current.status === 1) {
  const dir = git("rev-parse", "--git-path", "hooks");
  if (existsSync(dir) && readdirSync(dir).some(name => !name.endsWith(".sample"))) {
    throw new Error("Existing Git hooks found. Review them before switching to .githooks.");
  }
} else if (current.status !== 0) {
  throw current.error ?? new Error(current.stderr);
}
if (process.platform !== "win32") chmodSync(".githooks/pre-commit", 0o755);
git("config", "--local", "core.hooksPath", ".githooks");
console.log("Enabled .githooks for this repository.");
