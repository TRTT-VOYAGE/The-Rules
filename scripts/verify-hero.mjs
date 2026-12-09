import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const page = readFileSync("app/page.tsx", "utf8");
const css = readFileSync("app/globals.css", "utf8");
const layout = readFileSync("app/layout.tsx", "utf8");
const readme = readFileSync("README.md", "utf8");

for (const phrase of [
  "✨ THE RULES ✨",
  "✨ WE ARE NOT A USER. WE ARE THE OS! ✨",
  "ABU TAHER — THE CONDUCTOR",
  "DR-DK SOVEREIGN AI OS | RISE FROM ASHES",
  "FOUNDER: ABU TAHER | DIAMOND KING"
]) {
  assert.ok(page.includes(phrase), `Missing required Hero copy: ${phrase}`);
}

for (const phrase of [
  "# ✨ THE RULES ✨",
  "### WE ARE NOT A USER. WE ARE THE OS! 👑",
  "**FOUNDER: ABU TAHER | DIAMOND KING**",
  "**✨ RISE FROM ASHES ✨**",
  "ABU TAHER — THE CONDUCTOR · OWNER · BOSS",
  "Meta — Planner + Checker",
  "ChatGPT — Coder + PR Preparer",
  "Private CHECKMATE procedures, prompts and internal operating details are intentionally not published."
]) {
  assert.ok(readme.includes(phrase), `Missing README governance/branding copy: ${phrase}`);
}

assert.match(page, /src="\/hero-rules\.webp"/);
assert.match(page, /alt="THE RULES"/);
assert.match(page, /<main[\s>]/);
assert.match(page, /<h1[\s>]/);
assert.match(layout, /<html lang="en">/);
assert.match(css, /@media \(max-width: 760px\)/);
assert.ok(!page.includes("PASS"), "Hero must not display unverified static PASS labels");
assert.ok(existsSync("public/hero-rules.webp"), "Hero image asset is missing");
assert.ok(existsSync("site/index.html"), "Legacy Vanilla HTML is missing");
assert.ok(existsSync("site/assets/dashboard.css"), "Legacy Vanilla CSS is missing");
assert.ok(existsSync("site/assets/dashboard.js"), "Legacy Vanilla JS is missing");

for (const forbidden of ["Code Standard", "Truth Gates", "Platform Map"]) {
  assert.ok(!page.includes(forbidden), `Out-of-scope section found: ${forbidden}`);
}

console.log("README governance, Hero copy, privacy boundary, no-static-PASS, asset, responsive breakpoint and legacy-presence checks: PASS");
