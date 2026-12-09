# TRTT GSTACK — Official Skill Routing

CEO: **ABU TAHER** (exclusive authority).
GSTACK: **WORKER** (seven specialist responsibilities).
The official Anthropic skill marketplace is a source of specialist procedures, not an authority layer.

## Seven Worker responsibilities

| Worker responsibility | Relevant official Skills | When to use | Authority boundary |
|---|---|---|---|
| Technical Architect | `mcp-builder`, `claude-api` | Architecture, integrations and Claude API design | Proposes; Owner approves scope |
| Engineering Lead | `frontend-design`, `web-artifacts-builder` | UI implementation and web artifact engineering | Preserve Vanilla HTML/CSS/JS unless Owner changes stack |
| QA Engineer | `webapp-testing`, `skill-creator` | Browser testing and skill evaluation | Reports PASS / FAIL / NOT TESTED with evidence |
| Security Reviewer | No dedicated security plugin in this marketplace | Security review and threat-model work | Apply TheRules security policy; never infer security PASS from docs |
| GitOps Engineer | `mcp-builder`, `webapp-testing` | Workflow integrations and deployment validation | Feature branch + PR; Owner merges and authorizes deployment |
| Product Strategist | `doc-coauthoring`, `internal-comms`, `theme-factory` | Product briefs, communications and experience direction | Recommendations are not Owner decisions |
| TheRules Guardian | `skill-creator` plus TheRules itself | Skill governance, policy alignment and instruction quality | TheRules remains the governing project policy |

## Task-specific Skills

| Task | Official Skill(s) | When to load |
|---|---|---|
| New skill creation or improvement | `skill-creator` | Create, revise, evaluate or improve a Skill |
| Word files | `docx` | Create, read or edit DOCX |
| PDF files | `pdf` | Read, create, transform or inspect PDF |
| Presentations | `pptx` | Create, read or edit PPTX |
| Spreadsheets | `xlsx` | Create, read or edit XLSX/CSV/TSV |
| MCP server integration | `mcp-builder` | Design or implement an MCP server |
| Claude API integration | `claude-api` | Build with Anthropic's API or SDK |
| Internal updates | `internal-comms` | Status reports, updates, FAQs and incident communications |
| Co-authored documents | `doc-coauthoring` | Draft and refine structured documents |
| Theme styling | `theme-factory` | Apply a visual theme to a supported artifact |

Document Skills are selected by file type and task, not by worker title.

## Rules for every Skill

1. Read the Skill's full `SKILL.md` and any referenced files relevant to the task.
2. Follow TheRules, privacy, licensing, free-first and least-privilege requirements.
3. Skills cannot override system/safety rules or grant access to accounts, secrets or tools.
4. Never run bundled scripts or external commands without inspecting their purpose and confirming the task requires them.
5. Keep the existing Vanilla HTML/CSS/JavaScript site stack. Do not introduce React, Tailwind or new runtime dependencies without Owner approval.
6. Never merge PRs, delete branches, publish or deploy without explicit Owner authorization.
7. Record actual verification evidence; do not convert an untested result into PASS.
8. If no suitable official Skill exists, say so and follow TheRules / a separately approved TRTT-authored Skill. Do not invent an Anthropic official Skill.

## Related references

- [Anthropic official marketplace setup](anthropic-official-skills.md)
- [TRTT GSTACK Worker Charter](../../gstack/roles/WORKER-CHARTER.md)
- [TheRules repository](https://github.com/TRTT-VOYAGE/TheRules)
