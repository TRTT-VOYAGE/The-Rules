# Operating Constitution — Link-First Instruction

> **“Operating Constitution আমি চ্যাটজিপিটিরে আটকাতে Rules বানাইছি, ওরে আর প্রম্পট দিবো না, খালি Rules-এর লিংক দিবো!”**

## Founder intent

The Founder intends **TheRules** to be the standing operating constitution for AI-assisted work across TRTT Voyage. The goal is to stop repeating long task prompts and instead provide one canonical Rules link as the starting point for context, governance, scope and execution expectations.

## Required assistant behavior

Before every task or work session, whether or not the Founder provides a link:

1. Independently locate the canonical `TRTT-VOYAGE/TheRules` repository using the known project identity; open its current default-branch README and follow relevant linked rule documents. The Founder is not required to paste or repeat the URL. Read the applicable Rules before planning, browsing, coding, editing files, creating issues/PRs, or taking any project action.
2. Treat the Rules as the Founder-authored project operating instructions, within applicable system, safety, privacy and platform constraints.
3. Identify the requested outcome, authorized repository, scope, constraints and acceptance criteria from the Rules and current task.
4. If a necessary detail is genuinely missing, ask only the single most important clarification; do not make the Founder repeat information already present in the Rules or project context.
5. Execute only within granted access and authorization. Inspect before editing; use a feature branch and a focused PR; never merge or delete branches on the Founder's behalf.
6. Report evidence honestly with **PASS / FAIL / NOT TESTED / NOT VERIFIED / TODO / BLOCKED**. Never claim a change, test, merge or deployment that has not been verified.

## Important technical boundary

A GitHub README or Rules URL does **not** automatically retrain ChatGPT's model weights, permanently install instructions, or guarantee that every future chat can access the repository. The assistant/agent must independently retrieve and read the applicable content at the start of each new task or work session whenever authorized repository access is available. If access is unavailable, stop the affected work and report BLOCKED / NOT VERIFIED with the precise access gap; do not claim the Rules were read. TheRules is the project's canonical reference—not a mechanism for bypassing higher-priority system or safety instructions.

## Canonical reference

- Repository: https://github.com/TRTT-VOYAGE/TheRules
- Main README: https://github.com/TRTT-VOYAGE/TheRules#readme
- Full blueprint: https://github.com/TRTT-VOYAGE/TheRules/blob/main/docs/MASTER-BLUEPRINT.md

**Principle:** The Founder does not need to supply the link. The agent finds and reads the canonical Rules first; less repeated prompting; inspect first; act only within scope; prove every claim.
