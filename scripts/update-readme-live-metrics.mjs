#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";

const [owner, repoName] = (process.env.GITHUB_REPOSITORY ?? "TRTT-VOYAGE/TheRules").split("/");
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is required");
const timezone = "Europe/Rome";
const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
};
const api = async path => {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  return response.json();
};
const localDate = value => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(value));
  const get = type => parts.find(part => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
};
const formatItaly = value => value ? new Intl.DateTimeFormat("en-GB", {
  timeZone: timezone, day: "2-digit", month: "short", year: "numeric",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
  hour12: false, timeZoneName: "short",
}).format(new Date(value)) : "—";
const now = new Date();
const nowIso = now.toISOString();
const today = localDate(nowIso);

const all = [];
for (let page = 1; ; page += 1) {
  const items = await api(`/repos/${owner}/${repoName}/pulls?state=all&per_page=100&page=${page}`);
  all.push(...items);
  if (items.length < 100) break;
}
// Exclude only the recurring metrics-refresh PR branch; keep the original implementation PR (#22).
const prs = all.filter(pr => !pr.head?.ref?.startsWith("automation/readme-live-metrics"));
const openedToday = prs.filter(pr => pr.created_at && localDate(pr.created_at) === today);
const mergedToday = prs.filter(pr => pr.merged_at && localDate(pr.merged_at) === today);
const openCount = prs.filter(pr => pr.state === "open").length;
const mergedCount = prs.filter(pr => Boolean(pr.merged_at)).length;
const closedCount = prs.filter(pr => pr.state === "closed" && !pr.merged_at).length;
const latestPR = [...prs].sort((a, b) => b.number - a.number)[0];
const latestMerge = [...prs].filter(pr => pr.merged_at)
  .sort((a, b) => Date.parse(b.merged_at) - Date.parse(a.merged_at))[0];
const kickoff = prs.find(pr => pr.number === 22);
if (!kickoff) throw new Error("Expected first README Live Metrics PR #22 was not found; refusing to erase the kickoff milestone.");

const historyPath = "data/readme-metrics/history.json";
let history;
try {
  history = JSON.parse(await readFile(historyPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  history = { schema_version: 1, timezone, snapshots: [], pull_requests: [] };
}
history.schema_version = 1;
history.timezone = timezone;
history.first_readme_metrics_pr = {
  number: kickoff.number,
  title: kickoff.title,
  url: kickoff.html_url,
  opened_at_utc: kickoff.created_at,
  opened_at_italy: formatItaly(kickoff.created_at),
  merged_at_utc: kickoff.merged_at,
  merged_at_italy: formatItaly(kickoff.merged_at),
};
history.pull_requests = prs.map(pr => ({
  number: pr.number,
  title: pr.title,
  url: pr.html_url,
  state: pr.state,
  created_at: pr.created_at,
  merged_at: pr.merged_at,
  closed_at: pr.closed_at,
  updated_at: pr.updated_at,
  created_date_italy: pr.created_at ? localDate(pr.created_at) : null,
  merged_date_italy: pr.merged_at ? localDate(pr.merged_at) : null,
})).sort((a, b) => a.number - b.number);

const snapshot = {
  date_italy: today,
  captured_at_utc: nowIso,
  captured_at_italy: formatItaly(nowIso),
  total_prs: prs.length,
  open_prs: openCount,
  merged_prs: mergedCount,
  closed_without_merge: closedCount,
  opened_today: openedToday.length,
  merged_today: mergedToday.length,
};
const existingIndex = history.snapshots.findIndex(item => item.date_italy === today);
if (existingIndex >= 0) {
  const previous = history.snapshots[existingIndex];
  history.snapshots[existingIndex] = {
    ...snapshot,
    first_captured_at_utc: previous.first_captured_at_utc ?? previous.captured_at_utc,
  };
} else {
  history.snapshots.push({ ...snapshot, first_captured_at_utc: nowIso });
}
history.snapshots.sort((a, b) => a.date_italy.localeCompare(b.date_italy));
await mkdir("data/readme-metrics", { recursive: true });
await writeFile(historyPath, `${JSON.stringify(history, null, 2)}\n`);

const latestPRText = latestPR ? `[#${latestPR.number}](${latestPR.html_url})` : "—";
const latestMergeText = latestMerge ? `[#${latestMerge.number}](${latestMerge.html_url}) · ${formatItaly(latestMerge.merged_at)}` : "—";
const recentPRRows = [...prs]
  .sort((a, b) => b.number - a.number)
  .slice(0, 8)
  .map(pr => `| [#${pr.number}](${pr.html_url}) | ${formatItaly(pr.created_at)} | ${formatItaly(pr.merged_at)} | ${pr.merged_at ? "MERGED" : pr.state.toUpperCase()} |`);
const recentPRTable = recentPRRows.length
  ? recentPRRows.join("\n")
  : "| No pull requests found | — | — | — |";
const section = [
  "<div align=\"center\">",
  "",
  "### 💎 TRTT VOYAGE · GITHUB INTELLIGENCE",
  "",
  "**ACCOUNT WORKSPACE · TENANT 001 · TRTT-VOYAGE**",
  "",
  "[Open GitHub Workspace](https://github.com/TRTT-VOYAGE) · [Contribution Source](https://github.com/TRTT-VOYAGE) · [PR Operations](https://github.com/TRTT-VOYAGE/TheRules/pulls)",
  "",
  "</div>",
  "",
  "| CONTRIBUTION INTELLIGENCE | PR OPERATIONS | DATA FRESHNESS |",
  "|:---:|:---:|:---:|",
  `| **Rolling 12 months**<br>GitHub GraphQL calendar | **Repository-wide**<br>GitHub Pull Requests API | **${formatItaly(nowIso)}**<br>Europe/Rome · auto-refresh |`,
  "",
  "### 📈 Account activity · rolling 12 months",
  "",
  "[![TRTT-VOYAGE GitHub contribution activity — rolling 12 months](https://raw.githubusercontent.com/TRTT-VOYAGE/TheRules/live-activity/assets/activity/github-contributions.svg)](https://github.com/TRTT-VOYAGE)",
  "",
  "<sub>Official GitHub GraphQL contribution calendar. GitHub determines which commits, pull requests, issues and reviews count. Refresh target: every 15 minutes; GitHub image/CDN caching may delay display. The default workflow token may show public contributions only. Private contribution counts require the optional <code>PROFILE_READ_TOKEN</code> secret with <code>read:user</code> scope and the account's profile visibility setting. No contribution total is hard-coded.</sub>",
  "",
  "### 🔀 Repository PR & merge operations",
  "",
  "| TOTAL PRs | OPEN | MERGED | CLOSED · NOT MERGED |",
  "|---:|---:|---:|---:|",
  `| **${prs.length}** | **${openCount}** | **${mergedCount}** | **${closedCount}** |`,
  "",
  `| LATEST PR | LATEST MERGE | TODAY · OPENED | TODAY · MERGED |`,
  "|:---|:---|---:|---:|",
  `| ${latestPRText} | ${latestMergeText} | **${openedToday.length}** | **${mergedToday.length}** |`,
  "",
  "### 🧾 Recent PR activity · Italy time",
  "",
  "| PR | OPENED | MERGED | STATE |",
  "|:---|:---|:---|:---:|",
  recentPRTable,
  "",
  `**History:** ${history.snapshots.length} daily snapshot(s) · [Machine-readable PR history](data/readme-metrics/history.json) · [Workflow](.github/workflows/readme-live-metrics.yml)`,
  "",
  "### 🧩 SaaS tenant architecture · expansion-ready",
  "",
  "`Tenant 001: TRTT-VOYAGE` is the first workspace represented by this ledger. The presentation and data contract keep account activity separate from repository PR metrics, retain source links and timestamps, and can be extended to tenant-scoped GitHub connections later.",
  "",
  "`Future expansion: GitHub OAuth → tenant/workspace identity → scoped encrypted credentials → tenant-isolated metrics/cache → scheduled refresh → dashboard/API`",
  "",
  "<sub><strong>Scope truth:</strong> This is a live, single-account GitHub README dashboard with an expansion-ready SaaS presentation—not a deployed multi-user SaaS application. OAuth onboarding, tenant database isolation, subscriptions and billing are NOT IMPLEMENTED here. Repository PR totals are not account-wide contribution totals; do not combine them. Metrics are metadata, not proof of code quality or production readiness.</sub>",
].join("\n");
const readmePath = "README.md";
const content = await readFile(readmePath, "utf8");
const marker = /<!-- README-LIVE-METRICS:START -->[\s\S]*?<!-- README-LIVE-METRICS:END -->/;
if (!marker.test(content)) throw new Error("README live-metrics markers are missing");
const next = content.replace(marker, `<!-- README-LIVE-METRICS:START -->\n${section}\n<!-- README-LIVE-METRICS:END -->`);
if (next !== content) await writeFile(readmePath, next);
console.log(`Updated README and historical archive for ${today}; PRs=${prs.length}, openedToday=${openedToday.length}, mergedToday=${mergedToday.length}, snapshots=${history.snapshots.length}`);
