import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("site/index.html", "utf8");
const css = readFileSync("site/assets/portal.css", "utf8");
const js = readFileSync("site/assets/portal.js", "utf8");
const dashboard = readFileSync("site/assets/dashboard.js", "utf8");

for (const id of ["portal", "standards", "projects", "activity", "pull-requests", "portal-search", "refresh", "avatar", "account-name", "account-link", "account-bio", "calendar", "top-repositories", "languages", "pr-table"]) {
  assert.match(html, new RegExp('id="' + id + '"'), "Missing required portal/dashboard element: " + id);
}
for (const locale of ["EN · English", "BN · বাংলা", "IT · Italiano", "AR · العربية · RTL", "HI · हिन्दी", "ES · Español", "FR · Français", "DE · Deutsch", "ZH-CN · 简体中文", "JA · 日本語"]) {
  assert.ok(html.includes(locale), "Missing locale label: " + locale);
}
assert.match(html, /assets\/dashboard\.js/);
assert.match(html, /assets\/portal\.js/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /max-width:620px/);
assert.match(js, /addEventListener\("input"/);
assert.match(dashboard, /function loadDashboard/);
console.log("PASS: portal structure, ten locale labels, responsive/reduced-motion styles and dashboard integration.");
