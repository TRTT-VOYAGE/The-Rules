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
const accountWorkflow = read(".github/workflows/account-dashboard.yml");
const contributionWorkflow = read(".github/workflows/github-profile-contributions.yml");
const metricsWorkflow = read(".github/workflows/readme-live-metrics.yml");
const contributionGenerator = read("scripts/update-github-profile-contributions.mjs");
const publishedVerifier = read("scripts/verify-published-pages.mjs");
const packageJsonSource = read("package.json");
const packageJson = JSON.parse(packageJsonSource);
const dashboardBuilder = read("scripts/build-pages-dashboard.mjs");

assert.ok(agents.includes("docs/OWNER-MEMORY-AND-GITHUB-RULES.md"));
assert.ok(agents.includes("ponytail/SKILL.md"));
assert.ok(agents.includes("ui-ux-pro-max/SKILL.md"));
assert.ok(ownerRules.includes("T-0 through T-99"));
assert.ok(ownerRules.includes("AI prepares PRs; Owner reviews and merges"));
assert.ok(ownerRules.includes("Never self-approve, merge, delete branches"));
assert.ok(readme.includes("Vanilla HTML, CSS and JavaScript"));
assert.ok(readme.includes("T-0 through T-99"));
assert.ok(readme.toLowerCase().includes("custom permission license, not an osi-approved open-source license"));
assert.ok(license.includes("Third-party code, text, assets, fonts,"));
assert.ok(security.includes("not** a penetration-test report"));

assert.ok(dependabot.includes('package-ecosystem: "github-actions"'));
assert.ok(dependabot.includes('package-ecosystem: "npm"'));
assert.ok(dependabot.includes('directory: "/"'));
assert.ok(dependabot.includes('interval: "weekly"'));
assert.ok(securityWorkflow.includes("contents: read"));
assert.ok(securityWorkflow.includes("Dependabot schema and directory targets"));
assert.ok(accountWorkflow.includes("permissions:\n  contents: read"));
assert.ok(accountWorkflow.includes("refresh:\n    if: github.event_name != 'pull_request'\n    permissions:\n      contents: write"));
assert.ok(contributionWorkflow.includes("permissions:\n  contents: read"));
assert.ok(contributionWorkflow.includes("refresh-graph:\n    if: github.event_name != 'pull_request'\n    permissions:\n      contents: write"));
assert.ok(metricsWorkflow.includes("permissions:\n  contents: read"));
assert.ok(metricsWorkflow.includes("pull-requests: write"));
assert.ok(!metricsWorkflow.includes("git push --force"));
assert.ok(metricsWorkflow.includes("git merge --no-edit origin/main"));
assert.ok(pagesWorkflow.includes("run: node scripts/verify-published-pages.mjs"));
assert.ok(publishedVerifier.includes("45 * 60 * 1000"));
assert.ok(publishedVerifier.includes('src="./assets/dashboard.js"'));
assert.ok(publishedVerifier.includes('src="./assets/portal.js"'));
assert.equal(packageJson.dependencies.react, packageJson.dependencies["react-dom"], "React and React DOM must use the same exact version.");
assert.equal((packageJsonSource.match(/"react"\\s*:/g) || []).length, 1, "package.json must declare React exactly once.");
assert.equal((packageJsonSource.match(/"react-dom"\\s*:/g) || []).length, 1, "package.json must declare React DOM exactly once.");
assert.ok(publishedVerifier.includes("expectedCanonical"));
assert.ok(pagesWorkflow.includes("Checkout source for post-deploy verification"));
assert.ok(contributionGenerator.includes("process.env.PROFILE_READ_TOKEN || process.env.GITHUB_TOKEN"));
assert.ok(dashboardBuilder.includes("batch.filter(item=>!item.private)"));
assert.ok(dashboardBuilder.includes("||item.private"));
assert.ok(readme.includes("historical private repository names and links"));

const workflowDir = ".github/workflows";
for (const file of readdirSync(workflowDir).filter((name) => name.endsWith(".yml") || name.endsWith(".yaml"))) {
  const source = read(join(workflowDir, file));
  for (const line of source.split("\n").map((item) => item.trim()).filter((item) => item.startsWith("uses:"))) {
    const action = line.slice("uses:".length).trim().split(" ")[0];
    if (action.startsWith("./")) continue;
    const sha = action.slice(action.lastIndexOf("@") + 1);
    assert.ok(/^[a-f0-9]{40}$/i.test(sha), `${file} must pin third-party Actions to a full commit SHA: ${action}`);
  }
}

assert.ok(portal.includes('<html lang="en">'));
assert.ok(portal.includes('rel="canonical"'));
assert.ok(portal.includes('<a class="skip-link" href="#home">Skip to content</a>'));
assert.ok(portal.includes('<main id="home" tabindex="-1">'));
assert.ok(portal.includes('aria-live="polite"'));
assert.ok(portal.includes('aria-label="Public TRTT Voyage repositories"'));
assert.ok(portal.includes('for="portal-search"'));
const imageTags = portal.split("<img").slice(1).map((part) => part.split(">")[0]);
assert.ok(imageTags.every((tag) => tag.includes("alt=")), "Every portal image must declare alt text (empty is allowed for decorative images).");
assert.ok(portalCss.includes(":focus-visible"));
assert.ok(portalCss.includes("prefers-reduced-motion"));
assert.ok(portalCss.includes("@media(max-width:900px)"));
assert.ok(portalCss.includes("@media(max-width:620px)"));

assert.ok(designMaster.includes("tokens are implemented in the public Vanilla portal"));
assert.ok(!gstack.toLowerCase().includes("implementation proposed in a feature branch; activation on the default branch awaits owner review and merge"));
assert.ok(gstack.includes("present on `main` as of 2026-12-10"));
assert.ok(portalBlueprint.includes("privacy and quality hardening merged via PR #79"));
assert.ok(rubric.includes("Current evidence snapshot"));
assert.ok(qualityWorkflow.includes("verify-governance.mjs"));
assert.ok(pagesWorkflow.includes("verify-governance.mjs"));
assert.ok(pagesWorkflow.includes("Checkout source for post-deploy verification"));
assert.ok(pagesWorkflow.includes("scripts/verify-published-pages.mjs"));

console.log("PASS: owner authority, trigger freeze, stack lock, custom-license boundary, Dependabot coverage, immutable Action pins, portal semantics, accessibility hooks, responsive rules and current delivery-state consistency.");

assert.ok(contributionGenerator.includes("process.env.PROFILE_READ_TOKEN || process.env.GITHUB_TOKEN"));
