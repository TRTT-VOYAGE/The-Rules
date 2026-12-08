#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const login = process.env.GITHUB_PROFILE_LOGIN ?? "TRTT-VOYAGE";
const token = process.env.PROFILE_READ_TOKEN ?? process.env.GITHUB_TOKEN;
const outputPath = process.env.OUTPUT_FILE ?? "assets/activity/github-contributions.svg";
if (!token) throw new Error("PROFILE_READ_TOKEN or GITHUB_TOKEN is required");

const to = new Date();
const from = new Date(to.getTime() - 365 * 24 * 60 * 60 * 1000);
const query = `
  query ContributionCalendar($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              weekday
              contributionCount
              color
            }
          }
        }
      }
    }
  }
`;

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
  },
  body: JSON.stringify({
    query,
    variables: { login, from: from.toISOString(), to: to.toISOString() },
  }),
});
if (!response.ok) throw new Error(`GitHub GraphQL HTTP ${response.status}: ${await response.text()}`);
const payload = await response.json();
if (payload.errors?.length) throw new Error(`GitHub GraphQL errors: ${payload.errors.map(error => error.message).join("; ")}`);
const user = payload.data?.user;
if (!user) throw new Error(`GitHub user not found: ${login}`);
const calendar = user.contributionsCollection?.contributionCalendar;
if (!calendar || !Array.isArray(calendar.weeks)) throw new Error("GitHub did not return a contribution calendar");

const weeks = calendar.weeks;
const days = weeks.flatMap(week => week.contributionDays);
if (!days.length) throw new Error("GitHub returned an empty contribution calendar");

const cell = 11;
const gap = 3;
const step = cell + gap;
const left = 34;
const top = 32;
const width = left + weeks.length * step + 8;
const height = top + 7 * step + 24;
const safeColor = value => /^#[0-9a-f]{6}$/i.test(value ?? "") ? value : "#ebedf0";
const monthLabels = [];
const seenMonths = new Set();
const rects = [];
for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
  for (const day of weeks[weekIndex].contributionDays) {
    const date = new Date(`${day.date}T00:00:00Z`);
    const monthKey = day.date.slice(0, 7);
    if (!seenMonths.has(monthKey)) {
      seenMonths.add(monthKey);
      monthLabels.push(`<text x="${left + weekIndex * step}" y="20" font-size="10" fill="#57606a">${date.toLocaleString("en", { month: "short", timeZone: "UTC" })}</text>`);
    }
    const weekday = Number(day.weekday);
    if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) throw new Error(`Invalid weekday for ${day.date}`);
    const count = Number(day.contributionCount);
    if (!Number.isInteger(count) || count < 0) throw new Error(`Invalid contribution count for ${day.date}`);
    rects.push(
      `<rect x="${left + weekIndex * step}" y="${top + weekday * step}" width="${cell}" height="${cell}" rx="2" fill="${safeColor(day.color)}"><title>${count} contributions on ${day.date}</title></rect>`,
    );
  }
}
const total = Number(calendar.totalContributions);
if (!Number.isInteger(total) || total < 0) throw new Error("GitHub returned an invalid contribution total");
const tokenMode = process.env.PROFILE_READ_TOKEN
  ? "Profile token configured; private totals require the read:user scope and profile visibility setting"
  : "Public contribution data; private contribution totals may be omitted";
const capturedAt = new Date().toISOString();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${login}: ${total.toLocaleString("en-US")} GitHub contributions in the last 12 months</title>
<desc id="desc">Contribution calendar retrieved from GitHub GraphQL for ${login}. Captured at ${capturedAt}. ${tokenMode}.</desc>
<rect width="100%" height="100%" fill="#ffffff" rx="8"/>
<text x="${left}" y="14" font-size="12" font-weight="600" fill="#1f2328">${total.toLocaleString("en-US")} contributions in the last 12 months</text>
${monthLabels.join("\n")}
<text x="0" y="${top + 8}" font-size="9" fill="#57606a">Sun</text>
<text x="0" y="${top + 3 * step + 8}" font-size="9" fill="#57606a">Wed</text>
<text x="0" y="${top + 6 * step + 8}" font-size="9" fill="#57606a">Sat</text>
${rects.join("\n")}
<text x="${left}" y="${height - 5}" font-size="9" fill="#57606a">Source: GitHub GraphQL · ${capturedAt} · ${tokenMode}</text>
</svg>
`;
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, svg, "utf8");
console.log(`Generated ${outputPath}: login=${login}, total=${total}, days=${days.length}, weeks=${weeks.length}, capturedAt=${capturedAt}`);
