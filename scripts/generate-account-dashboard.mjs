#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";

const login = process.env.GITHUB_ACCOUNT_LOGIN ?? "TRTT-VOYAGE";
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
const output = process.env.OUTPUT_FILE ?? "dist/account-dashboard.svg";
if (!token) throw new Error("GITHUB_TOKEN is required");
const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
};
async function api(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API ${response.status} for ${path}: ${await response.text()}`);
  return response.json();
}
const profile = await api(`/users/${encodeURIComponent(login)}`);
if (profile.login?.toLowerCase() !== login.toLowerCase()) {
  throw new Error(`GitHub account mismatch: expected ${login}, received ${profile.login ?? "unknown"}`);
}
const repositories = [];
for (let page = 1; page <= 20; page += 1) {
  const batch = await api(`/users/${encodeURIComponent(login)}/repos?type=public&sort=updated&direction=desc&per_page=100&page=${page}`);
  if (!Array.isArray(batch)) throw new Error("GitHub repository endpoint returned a non-array response");
  repositories.push(...batch);
  if (batch.length < 100) break;
  if (page === 20) throw new Error("Repository pagination safety limit reached; refusing to publish incomplete metrics");
}
const unique = [...new Map(repositories.map(repo => [repo.full_name, repo])).values()];
if (unique.length !== repositories.length) throw new Error("Duplicate repository records detected");
if (unique.some(repo => repo.owner?.login?.toLowerCase() !== login.toLowerCase() || repo.private)) {
  throw new Error("Unexpected owner or non-public repository returned by public-only endpoint");
}
const sum = key => unique.reduce((total, repo) => total + (Number(repo[key]) || 0), 0);
const languages = new Map();
for (const repo of unique) {
  if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1);
}
const topLanguages = [...languages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
const topRepos = [...unique].sort((a, b) =>
  (Number(b.stargazers_count) || 0) - (Number(a.stargazers_count) || 0) ||
  Date.parse(b.updated_at) - Date.parse(a.updated_at)
).slice(0, 5);
const latestRepos = [...unique].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)).slice(0, 5);
const capturedAt = new Date().toISOString();
const fmt = value => Number(value || 0).toLocaleString("en-US");
const esc = value => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const card = (x, y, label, value, note) => `
  <rect x="${x}" y="${y}" width="238" height="90" rx="14" fill="#1b2140" stroke="#424b72"/>
  <text x="${x + 18}" y="${y + 27}" font-size="12" fill="#c6cbe0">${esc(label)}</text>
  <text x="${x + 18}" y="${y + 59}" font-size="27" font-weight="700" fill="#ffffff">${esc(value)}</text>
  <text x="${x + 18}" y="${y + 78}" font-size="10" fill="#aeb7d8">${esc(note)}</text>`;
const langRows = topLanguages.length ? topLanguages.map(([name, count], i) => {
  const y = 247 + i * 22;
  const max = Math.max(1, topLanguages[0][1]);
  const barWidth = Math.round(150 * count / max);
  return `<text x="42" y="${y}" font-size="11" fill="#e8eaf5">${esc(name)}</text>
    <rect x="142" y="${y - 10}" width="150" height="8" rx="4" fill="#343d62"/>
    <rect x="142" y="${y - 10}" width="${barWidth}" height="8" rx="4" fill="#67e8f9"/>
    <text x="302" y="${y}" font-size="10" fill="#b9c3e6">${count}</text>`;
}).join("\n") : '<text x="42" y="247" font-size="11" fill="#c6cbe0">No language metadata available</text>';
const repoRows = (items, x, y) => items.map((repo, i) => {
  const rowY = y + i * 24;
  const detail = `★ ${fmt(repo.stargazers_count)} · updated ${repo.updated_at?.slice(0, 10) ?? "unknown"}`;
  return `<a href="${esc(repo.html_url)}"><text x="${x}" y="${rowY}" font-size="11" fill="#67e8f9">${esc(repo.name)}</text></a>
    <text x="${x}" y="${rowY + 13}" font-size="9" fill="#aeb7d8">${esc(detail)}</text>`;
}).join("\n");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1100" height="430" viewBox="0 0 1100 430" role="img" aria-labelledby="title desc">
<title id="title">TRTT-VOYAGE live GitHub account dashboard</title>
<desc id="desc">Live public repository metrics retrieved from GitHub REST API for ${esc(login)}. Private repository data is intentionally excluded. Captured ${esc(capturedAt)}.</desc>
<rect width="1100" height="430" rx="20" fill="#11152d"/>
<text x="32" y="38" font-size="22" font-weight="700" fill="#ffffff">TRTT VOYAGE · GITHUB ACCOUNT DASHBOARD</text>
<text x="32" y="60" font-size="11" fill="#b9c3e6">LIVE PUBLIC DATA · SOURCE: GITHUB REST API · REFRESH TARGET: 15 MINUTES</text>
<a href="https://github.com/${esc(login)}"><text x="1065" y="38" text-anchor="end" font-size="12" fill="#67e8f9">@${esc(login)}</text></a>
${card(32, 82, "PUBLIC REPOSITORIES", fmt(unique.length), "Owner repositories · forks included")}
${card(286, 82, "PUBLIC STARS", fmt(sum("stargazers_count")), "Across listed public repositories")}
${card(540, 82, "PUBLIC FORKS", fmt(sum("forks_count")), "Forks received by repositories")}
${card(794, 82, "FOLLOWERS", fmt(profile.followers), "GitHub public profile")}
<text x="32" y="218" font-size="14" font-weight="700" fill="#ffffff">LANGUAGE MIX</text>
${langRows}
<text x="390" y="218" font-size="14" font-weight="700" fill="#ffffff">TOP PUBLIC REPOSITORIES · BY STARS</text>
${repoRows(topRepos, 390, 244)}
<text x="760" y="218" font-size="14" font-weight="700" fill="#ffffff">RECENTLY UPDATED</text>
${repoRows(latestRepos, 760, 244)}
<line x1="32" y1="390" x2="1068" y2="390" stroke="#424b72"/>
<text x="32" y="410" font-size="10" fill="#b9c3e6">Captured: ${esc(capturedAt)} · Public repositories only; private repos and private activity are not included.</text>
<text x="1068" y="410" text-anchor="end" font-size="10" fill="#b9c3e6">TRTT VOYAGE · THE RULES</text>
</svg>
`;
await mkdir(output.split("/").slice(0, -1).join("/") || ".", { recursive: true });
await writeFile(output, svg, "utf8");
console.log(JSON.stringify({
  account: login, publicRepositories: unique.length,
  publicStars: sum("stargazers_count"), publicForks: sum("forks_count"),
  followers: Number(profile.followers) || 0, languages: topLanguages.length,
  capturedAt, output,
}));
