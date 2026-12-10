import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = (path) => readFileSync(path, "utf8");
const readme = read("README.md");
const agents = read("AGENTS.md");
const ownerRules = read("docs/OWNER-MEMORY-AND-GITHUB-RULES.md");
const license = read("LICENSE");
const security = read("SECURITY.md");
const dependabot = read(".github/dependabot.yml");
const portal = read("site/index.html");
const portalCss = read("site/assets/portal.css");
const designMaster = read("docs/design-system/MASTER.md");
const gstack = read("gstack/README.md");
const portalBlueprint = read("docs/THE-RULES-SAAS-PORTAL-BLUEPRINT-V1.md");
const rubric = read("docs/QUALITY-AND-READINESS-RUBRIC-V1.md");
const qualityWorkflow = read(".github/workflows/quality.yml");
const pagesWorkflow = read(".github/workflows/github-pages-dashboard.yml");
const securityWorkflow = read(".github/workflows/security-policy-validation.yml");

assert.match(agents, /docs\/OWNER-MEMORY-AND-GITHUB-RULES\.md/);
assert.match(agents, /ponytail\/SKILL\.md/);
assert.match(agents, /ui-ux-pro-max\/SKILL\.md/);
assert.match(ownerRules, /T-0 through T-99/);
assert.match(ownerRules, /AI prepares PRs; Owner reviews and merges/);
assert.match(ownerRules, /Never self-approve, merge, delete branches/);
assert.match(readme, /Vanilla HTML, CSS and JavaScript/);
assert.match(readme, /T-0 through T-99/);
assert.match(readme, /custom permission license, not an OSI-approved open-source license/i);
assert.match(license, /Third-party code, text, assets, fonts, datasets/);
assert.match(security, /This file is \*\*not\*\* a penetration-test report/);

assert.match(dependabot, /package-ecosystem: "github-actions"/);
assert.match(dependabot, /package-ecosystem: "npm"/);
assert.match(dependabot, /directory: "\/"/);
assert.match(dependabot, /interval: "weekly"/);
assert.match(securityWorkflow, /permissions:\s*\n\s+contents: read/);
assert.match(securityWorkflow, /Dependabot schema and directory targets/);

const workflowDir = ".github/workflows";
for (const file of readdirSync(workflowDir).filter((name) => /\\.ya?ml$/.test(name))) {
  const source = read(join(workflowDir, file));
  for (const match of source.matchAll(/^\\s*uses:\\s*([^\\s#]+)/gm)) {
    const action = match[1];
    if (action.startsWith("./")) continue;
    assert.match(action, /@[a-f0-9]{40}$/i, `${file} must pin third-party Actions to a full commit SHA: ${action}`);
  }
}

assert.match(portal, /<html lang="en">/);
assert.match(portal, /rel="canonical"/);
assert.match(portal, /<a class="skip-link" href="#home">Skip to content<\\/a>/);
assert.match(portal, /<main id="home" tabindex="-1">/);
assert.match(portal, /aria-live="polite"/);
assert.match(portal, /aria-label="Public TRTT Voyage repositories"/);
assert.match(portal, /<label[^>]*for="portal-search"/);
const imageTags = portal.match(/<img\\b[^>]*>/g) ?? [];
assert.ok(imageTags.every((tag) => /\\balt=/.test(tag)), "Every portal image must declare alt text (empty is allowed for decorative images).");
assert.match(portalCss, /:focus-visible/);
assert.match(portalCss, /prefers-reduced-motion/);
assert.match(portalCss, /@media\\s*\\(max-width:\\s*900px\\)/);
assert.match(portalCss, /@media\\s*\\(max-width:\\s*620px\\)/);

assert.match(designMaster, /tokens are implemented in the public Vanilla portal/);
assert.doesNotMatch(gstack, /implementation proposed in a feature branch; activation on the default branch awaits Owner review and merge/i);
assert.match(gstack, /present on `main` as of 2026-12-10/);
assert.match(portalBlueprint, /privacy and quality hardening merged via PR #79/);
assert.match(rubric, /Current evidence snapshot/);

assert.match(qualityWorkflow, /verify-governance\\.mjs/);
assert.match(pagesWorkflow, /verify-governance\\.mjs/);
console.log("PASS: owner authority, trigger freeze, stack lock, custom-license boundary, Dependabot coverage, immutable Action pins, portal semantics, accessibility hooks, responsive rules and current delivery-state consistency.");
