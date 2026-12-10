const pageUrl = process.env.PAGE_URL;
if (!pageUrl) throw new Error("PAGE_URL is required");
const root = new URL(pageUrl);
if (root.protocol !== "https:") throw new Error("Published Pages URL must use HTTPS");
if (!root.pathname.endsWith("/")) root.pathname += "/";

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function get(url) {
  let lastError;
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) return response;
      lastError = new Error("HTTP " + response.status + " for " + url);
    } catch (error) {
      lastError = error;
    }
    await pause(5000);
  }
  throw lastError ?? new Error("Published URL unavailable: " + url);
}

const pageResponse = await get(root.href);
const html = await pageResponse.text();
for (const marker of ["<title>", 'rel="canonical"', "portal-search", "assets/dashboard.js"]) {
  if (!html.includes(marker)) throw new Error("Published portal is missing marker: " + marker);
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
if (!Number.isFinite(capturedAt) || age > 2 * 60 * 60 * 1000 || age < -5 * 60 * 1000) {
  throw new Error("Published dashboard data is stale or has an invalid timestamp");
}
console.log("PASS: published portal is reachable; dashboard schema, public data and freshness verified.", JSON.stringify({
  page: root.href,
  capturedAt: data.capturedAt,
  ageMinutes: Math.round(age / 60000),
  publicRepositories: data.repositories.total,
}));
