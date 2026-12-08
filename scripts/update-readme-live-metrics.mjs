#!/usr/bin/env node
import { readFile } from "node:fs/promises";

const owner = process.env.GITHUB_REPOSITORY?.split("/")[0] ?? "TRTT-VOYAGE";
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "The-Rules";
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is required");

const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
};
const all = [];
for (let page = 1; ; page += 1) {
  const url = `https://api.github.com/repos/${owner}/${repo}/pulls?state=all&per_page=100&page=${page}`;
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  const items = await response.json();
  all.push(...items);
  if (items.length < 100) break;
}
const prs = all.filter(pr => !pr.head?.ref?.startsWith("automation/readme-live-metrics"));
const tz = "Europe/Rome";
const parts = new Intl.DateTimeFormat("en-CA", {
  timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
}).formatToParts(new Date());
const part = type => parts.find(item => item.type === type)?.value;
const today = `${part("year")}-${part("month")}-${part("day")}`;
const stamp = value => new Intl.DateTimeFormat("en-GB", {
  timeZone: tz, day: "2-digit", month: "short", year: "numeric",
  hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short",
}).format(new Date(value));
const dateKey = value => {
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(value));
  const get = type => dateParts.find(item => item.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
};
const openedToday = prs.filter(pr => pr.created_at && dateKey(pr.created_at) === today);
const mergedToday = prs.filter(pr => pr.merged_at && dateKey(pr.merged_at) === today);
const open = prs.filter(pr => pr.state === "open").length;
const merged = prs.filter(pr => Boolean(pr.merged_at)).length;
const closed = prs.filter(pr => pr.state === "closed" && !pr.merged_at).length;
const latestPR = [...prs].sort((a,b) => b.number-a.number)[0];
const latestMerge = [...prs].filter(pr=>pr.merged_at).sort((a,b)=>Date.parse(b.merged_at)-Date.parse(a.merged_at))[0];
const activity = prs.filter(pr => openedToday.includes(pr) || mergedToday.includes(pr))
  .sort((a,b) => Date.parse(a.created_at)-Date.parse(b.created_at));
const rows = activity.map(pr => {
  const opened = openedToday.includes(pr) ? stamp(pr.created_at) : "—";
  const mergedAt = mergedToday.includes(pr) ? stamp(pr.merged_at) : "—";
  const status = pr.merged_at ? "MERGED" : pr.state === "open" ? "OPEN" : "CLOSED · NOT MERGED";
  return `| [#${pr.number}](${pr.html_url}) · ${pr.title.replaceAll("|","\\|")} | ${opened} | ${mergedAt} | ${status} |`;
});
const now = stamp(new Date().toISOString());
const latestPRText = latestPR ? `[#${latestPR.number}](${latestPR.html_url})` : "—";
const latestMergeText = latestMerge ? `[#${latestMerge.number}](${latestMerge.html_url}) · ${stamp(latestMerge.merged_at)}` : "—";
const table = rows.length ? rows.join("\n") : "| No PR activity recorded for this local date | — | — | — |";
const section = [
  `> **Last synchronized:** ${now} · **Timezone:** ${tz} · **Date:** ${today}`,
  "",
  "| Repository-wide PRs | Count |",
  "|---|---:|",
  `| Total PRs (excluding this metrics automation) | ${prs.length} |`,
  `| Open | ${open} |`,
  `| Merged | ${merged} |`,
  `| Closed without merge | ${closed} |`,
  `| Opened today | ${openedToday.length} |`,
  `| Merged today | ${mergedToday.length} |`,
  `| Latest PR number | ${latestPRText} |`,
  `| Latest merge | ${latestMergeText} |`,
  "",
  "### Today's PR & merge timeline",
  "",
  "| PR / work | Opened (Italy time) | Merged (Italy time) | Status |",
  "|---|---|---|---|",
  table,
  "",
  "<sub>Automatically generated from GitHub Pull Requests API. Times use Europe/Rome. PRs are counted once; a closed PR without a merge is not counted as merged. This dashboard is metadata, not a code-quality or production-readiness claim.</sub>",
].join("\n");
const path = "README.md";
const content = await readFile(path, "utf8");
const marker = /<!-- README-LIVE-METRICS:START -->[\s\S]*?<!-- README-LIVE-METRICS:END -->/;
if (!marker.test(content)) throw new Error("README live-metrics markers are missing");
const next = content.replace(marker, `<!-- README-LIVE-METRICS:START -->\n${section}\n<!-- README-LIVE-METRICS:END -->`);
if (next !== content) await (await import("node:fs/promises")).writeFile(path, next);
console.log(`Updated README metrics for ${today}; PRs=${prs.length}, openedToday=${openedToday.length}, mergedToday=${mergedToday.length}`);
