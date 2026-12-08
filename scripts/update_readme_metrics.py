#!/usr/bin/env python3
"""Refresh the README's GitHub PR/merge metrics using the GitHub REST API."""
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

OWNER = "TRTT-VOYAGE"
REPO = "The-Rules"
README_PATH = "README.md"
API = "https://api.github.com"
TOKEN = os.environ["GITHUB_TOKEN"]
HEADERS = {
    "Accept": "application/vnd.github+json",
    "Authorization": f"Bearer {TOKEN}",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "TRTT-Voyage-README-Live-Metrics",
}


def api_get(path):
    request = urllib.request.Request(API + path, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def search(query, **params):
    values = {"q": query, **params}
    return api_get("/search/issues?" + urllib.parse.urlencode(values))


def main():
    repository = f"repo:{OWNER}/{REPO} is:pr"
    all_prs = search(repository)
    open_prs = search(repository + " is:open")
    merged_prs = search(repository + " is:merged", sort="updated", order="desc")

    total = all_prs["total_count"]
    opened = open_prs["total_count"]
    merged = merged_prs["total_count"]

    last_merge_text = "No merged PR recorded yet"
    last_merge_link = ""
    if merged_prs.get("items"):
        item = merged_prs["items"][0]
        number = item["number"]
        detail = api_get(f"/repos/{OWNER}/{REPO}/pulls/{number}")
        merged_at = detail.get("merged_at")
        if merged_at:
            parsed = datetime.fromisoformat(merged_at.replace("Z", "+00:00"))
            local = parsed.astimezone(ZoneInfo("Europe/Rome"))
            last_merge_text = f"PR #{number} · {local:%Y-%m-%d %H:%M:%S %Z}"
            last_merge_link = f"[PR #{number}]({detail['html_url']})"

    now = datetime.now(timezone.utc)
    local_now = now.astimezone(ZoneInfo("Europe/Rome"))
    section = (
        "<!-- LIVE-PR-METRICS:START -->\n"
        "## 📊 Live GitHub PR & Merge Metrics\n\n"
        "> Automatically refreshed by GitHub Actions. Counts are repository-wide and sourced from GitHub's Pull Request search API.\n\n"
        "| Metric | Live value |\n"
        "|---|---:|\n"
        f"| Total PRs | **{total}** |\n"
        f"| Open PRs | **{opened}** |\n"
        f"| Merged PRs | **{merged}** |\n"
        f"| Latest merge | {last_merge_text} {last_merge_link} |\n"
        f"| Last refreshed (Italy) | **{local_now:%Y-%m-%d %H:%M:%S %Z}** |\n"
        f"| Last refreshed (UTC) | **{now:%Y-%m-%d %H:%M:%S UTC}** |\n\n"
        "<!-- LIVE-PR-METRICS:END -->"
    )

    path = "/repos/{}/{}/contents/{}".format(OWNER, REPO, urllib.parse.quote(README_PATH))
    current = api_get(path)
    content = base64.b64decode(current["content"]).decode("utf-8")
    pattern = r"<!-- LIVE-PR-METRICS:START -->.*?<!-- LIVE-PR-METRICS:END -->"
    if re.search(pattern, content, flags=re.S):
        updated = re.sub(pattern, lambda _: section, content, count=1, flags=re.S)
    else:
        updated = content.rstrip() + "\n\n" + section + "\n"

    if updated == content:
        print("README metrics already current; no commit needed.")
        return

    payload = {
        "message": "chore(readme): refresh live PR and merge metrics",
        "content": base64.b64encode(updated.encode("utf-8")).decode("ascii"),
        "sha": current["sha"],
        "branch": "main",
    }
    request = urllib.request.Request(
        API + path,
        data=json.dumps(payload).encode("utf-8"),
        headers={**HEADERS, "Content-Type": "application/json"},
        method="PUT",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        result = json.load(response)
    print("README metrics updated:", result["commit"]["html_url"])


if __name__ == "__main__":
    try:
        main()
    except (urllib.error.HTTPError, urllib.error.URLError, KeyError, ValueError) as error:
        print(f"ERROR: {error}", file=sys.stderr)
        raise
