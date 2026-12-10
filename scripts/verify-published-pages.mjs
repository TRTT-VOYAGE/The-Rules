const pageUrl = process.env.PAGE_URL;
if (!pageUrl) throw new Error("PAGE_URL is required");
const root = new URL(pageUrl);
if (root.protocol !== "https:" || root.hostname !== "trtt-voyage.github.io") {
  throw new Error("Unexpected GitHub Pages deployment URL");
}
if (!root.pathname.endsWith("/")) root.pathname += "/";
const expectedCanonical = root.href;

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function get(url) {
  let lastError;
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", headers: { "User-Agent": "TheRules-Pages-Smoke-Check" } });
      if (response.ok) return response;
      lastError = new Error("HTTP " + response.status + " for " + url);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 12) await pause(5000);
  }
  throw lastError ?? new Error("Published URL unavailable: " + url);
}

const pageResponse = await get(root.href);
const html = await pageResponse.text();
for (const marker of [
  `<link rel="canonical" href="${expectedCanonical}">`,
  "<title>TheRules · TRTT Voyage Master Portal</title>",
  'id="portal-search"',
  'src="./assets/dashboard.js"',
  'src="./assets/portal.js"',
]) {
  if (!html.includes(marker)) throw new Error("Published portal is missing or has stale marker: " + marker);
}

const dataResponse = await get(new URL("data/dashboard.json", root));
const data = await dataResponse.json();
if (data.schemaVersion !== 1) throw new Error("Published dashboard schema mismatch");
if (data.account?.login !== "TRTT-VOYAGE") throw new Error("Published dashboard account mismatch");
if (!Array.isArray(data.contributions?.days) || !data.contributions.days.length) throw new Error("Published contribution data is empty");
if (!Array.isArray(data.pullRequests?.recent)) throw new Error("Published pull request data is invalid");
if (!Array.isArray(data.repositories?.top) || !Array.isArray(data.repositories?.recentlyUpdated)) {
  throw new Error("Published repository data is invalid");
}
for (const item of [...data.repositories.top, ...data.repositories.recentlyUpdated]) {
  if (!item.name || !item.url?.startsWith("https://github.com/TRTT-VOYAGE/")) {
    throw new Error("Published repository record is not an Owner public-repository URL");
  }
  if (Object.keys(item).some(key => !["name", "url", "stars", "forks", "updatedAt"].includes(key))) {
    throw new Error("Unexpected field in published repository record");
  }
}
const forbiddenKeys = new Set(["private", "token", "password", "secret", "email", "phone", "address"]);
function inspectPublicKeys(value) {
  if (Array.isArray(value)) return value.forEach(inspectPublicKeys);
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      if (forbiddenKeys.has(key.toLowerCase())) throw new Error("Sensitive field in published data: " + key);
      inspectPublicKeys(nested);
    }
  }
}
inspectPublicKeys(data);

const capturedAt = Date.parse(data.capturedAt);
const age = Date.now() - capturedAt;
if (!Number.isFinite(capturedAt) || age > 45 * 60 * 1000 || age < -5 * 60 * 1000) {
  throw new Error("Published dashboard data is stale or has an invalid timestamp");
}
console.log("PASS: published portal reachable; canonical URL, dashboard schema, public data and freshness verified.", JSON.stringify({
  page: root.href,
  capturedAt: data.capturedAt,
  ageMinutes: Math.round(age / 60000),
  publicRepositories: data.repositories.total,
}));
