# Anthropic Official Agent Skills — TRTT Voyage Integration

**Status:** Integration guide prepared for Owner review. No Claude account, marketplace or external service was modified from this repository PR.

## Official upstream

- Repository: https://github.com/anthropics/skills
- Official marketplace manifest: https://github.com/anthropics/skills/blob/main/.claude-plugin/marketplace.json
- Agent Skills overview: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- Anthropic's engineering explanation: https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills

Anthropic describes Skills as folders containing instructions and optional scripts/resources, with a `SKILL.md` file and YAML frontmatter. The official repository is Anthropic's implementation for Claude; this does not automatically install Skills into ChatGPT or every other agent.

## Official Marketplace plugins

The upstream marketplace manifest currently declares these five plugins:

| Plugin | Skills | Purpose |
|---|---:|---|
| `document-skills` | 4 | Word, PDF, PowerPoint and spreadsheet workflows |
| `example-skills` | 12 | Design, web testing, skill authoring, MCP, communications and creative workflows |
| `claude-api` | 1 | Claude API / SDK development |
| `academy-guide` | 1 | Claude learning resources |
| `discernment-nudge` | 1 | Follow-up question patterns |
| **Total** | **19** | Five official plugin groups |

### Document Skills

- `docx`
- `pdf`
- `pptx`
- `xlsx`

### Example Skills

- `algorithmic-art`
- `brand-guidelines`
- `canvas-design`
- `doc-coauthoring`
- `frontend-design`
- `internal-comms`
- `mcp-builder`
- `skill-creator`
- `slack-gif-creator`
- `theme-factory`
- `web-artifacts-builder`
- `webapp-testing`

### Additional official Skills

- `claude-api`
- `academy-guide`
- `discernment-nudge`

The names above are read from the upstream marketplace manifest; the upstream repository remains the source of truth for additions, removals and updates.

## Install in Claude Code

In a Claude Code terminal, register the official marketplace:

```text
/plugin marketplace add anthropics/skills
```

Then install the five plugin groups:

```text
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
/plugin install claude-api@anthropic-agent-skills
/plugin install academy-guide@anthropic-agent-skills
/plugin install discernment-nudge@anthropic-agent-skills
```

Anthropic's README explicitly documents marketplace registration and direct installation for `document-skills` and `example-skills`; the remaining plugin identifiers are taken from the same official marketplace manifest. If a command is rejected by the installed Claude Code version, use its `/plugin` browser and select the plugin by the exact manifest name.

## TRTT GSTACK role routing

CEO authority remains exclusively with **ABU TAHER**. GSTACK is a Worker, not CEO. Official Skills provide specialist procedures; they do not receive Owner authority.

| TRTT Worker responsibility | Relevant official Skills | TRTT guardrail |
|---|---|---|
| Technical Architect | `mcp-builder`, `claude-api` | Architecture proposal only; Owner approves scope |
| Engineering Lead | `frontend-design`, `web-artifacts-builder` | Preserve Vanilla HTML/CSS/JS unless Owner changes the stack |
| QA Engineer | `webapp-testing`, `skill-creator` | Report PASS / FAIL / NOT TESTED with evidence |
| Security Reviewer | No dedicated security plugin in this marketplace | Apply TheRules security policy; never infer security PASS from docs |
| GitOps Engineer | `mcp-builder`, `webapp-testing` | Feature branch + PR; Owner merges and authorizes deployment |
| Product Strategist | `doc-coauthoring`, `internal-comms`, `theme-factory` | Recommendations are not Owner decisions |
| TheRules Guardian | `skill-creator` plus TheRules itself | TheRules remains the governing project policy |

Document Skills are selected by file type and task, not by worker title.

## Activation and platform boundaries

- **Claude Code:** Marketplace registration and plugin installation are performed in the user's Claude Code environment. A GitHub PR cannot execute those commands on the user's device.
- **Claude.ai:** Anthropic documents skill availability and upload separately. Availability depends on the Claude product/account experience.
- **ChatGPT:** This GitHub integration does not install or activate Anthropic Skills inside ChatGPT. ChatGPT's own available tools and skills remain separate.
- **This repository:** The PR adds discovery, installation instructions and role routing only. It does not claim that any Claude plugin has been installed or that any external account was changed.
- **Cost:** The repository guide and upstream public source are free to inspect. Claude product access, plan limits or API usage may have separate terms; no paid API or service is added by this PR.

## Trust, licensing and maintenance

- Install only from the official `anthropics/skills` marketplace.
- Read each skill's own license and retain notices before copying or redistributing its files. The upstream README says many skills are Apache-2.0; do not assume every future skill has identical terms.
- Skills may include scripts and resources. Review executable content before use; a trusted repository source does not remove the need for normal security review.
- Do not copy all upstream scripts into TheRules merely to create a mirror. Use the marketplace to obtain the official maintained files.
- Recheck the upstream marketplace manifest before changing this catalog.

**Truth status:** Official source and marketplace manifest inspected. This repository PR does not install plugins into Claude Code. Runtime activation: **NOT PERFORMED / OWNER ACTION REQUIRED**.
