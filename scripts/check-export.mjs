import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

if (!process.argv.includes("--verify-only")) {
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const build = spawnSync(process.execPath, [next, "build"], {
    env: { ...process.env, PORTFOLIO_STATIC_EXPORT: "true" },
    stdio: "inherit",
  });
  if (build.error) throw build.error;
  if (build.status !== 0) process.exit(build.status ?? 1);
}

// Inspect rendered markup without matching serialized React data.
const source = readFileSync("out/index.html", "utf8");
const html = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
assert.match(html, /<h1\b/);
const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0];
assert.ok(nav?.includes('href="#'), "Missing portfolio navigation");
const ids = new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]));
const assets = new Set();
for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith("#") && url.length > 1) {
    assert.ok(ids.has(url.slice(1)), `Broken anchor ${url}`);
  }
  if (/^\/(?:portfolio|fonts|_next\/static)\//.test(url)) assets.add(url.split(/[?#]/)[0]);
}
assert.ok(assets.size, "No local assets found");
for (const path of assets) assert.ok(existsSync("out" + decodeURIComponent(path)), `Missing ${path}`);
console.log(`Verified exported heading, navigation, anchors and ${assets.size} local assets.`);

const profile = JSON.parse(source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]);
assert.equal(profile["@type"], "ProfilePage");
assert.equal(profile.mainEntity["@type"], "Person");
assert.equal(profile.mainEntity.jobTitle, "AI Engineer");
assert.ok(html.includes('rel="canonical" href="' + profile.url + '"'));
assert.equal(profile.mainEntity.url, profile.url);
const metaTags = html.match(/<meta\b[^>]*>/g) ?? [];
for (const [attribute, name, value] of [
  ["property", "og:url", profile.url],
  ["property", "og:image", profile.mainEntity.image],
  ["name", "twitter:image", profile.mainEntity.image],
]) {
  assert.ok(metaTags.some(tag => tag.includes(attribute + '="' + name + '"') &&
    tag.includes('content="' + value + '"')), "Missing or inconsistent " + name);
}
const socialImage = new URL(profile.mainEntity.image);
assert.equal(socialImage.origin, new URL(profile.url).origin);
assert.ok(existsSync("out" + decodeURIComponent(socialImage.pathname)), "Missing social-card image");
assert.ok(readFileSync("out/sitemap.xml", "utf8").includes("<loc>" + profile.url + "</loc>"));
assert.ok(readFileSync("out/robots.txt", "utf8").includes("Sitemap: " + profile.url + "sitemap.xml"));
const guide = readFileSync("out/llms.txt", "utf8");
assert.ok(guide.includes(profile.mainEntity.name));
for (const [, url, id] of guide.matchAll(/\((https?:\/\/[^)#]+)#([^)]+)\)/g)) {
  assert.equal(url, profile.url, "Inconsistent llms.txt URL " + url);
  assert.ok(ids.has(id), "Broken llms.txt anchor #" + id);
}
console.log("Verified profile data, canonical URL, sitemap, robots.txt and llms.txt.");
