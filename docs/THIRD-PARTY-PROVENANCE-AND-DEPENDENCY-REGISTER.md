# Third-Party Provenance & Dependency Register

**Repository:** TRTT-VOYAGE/TheRules
**Owner:** Abu Taher · TRTT Voyage
**Register status:** Partial inventory; completeness is NOT VERIFIED.
**Last reviewed:** 2026-12-10

## Purpose and scope

This register separates Owner-authored first-party material from third-party code, skills, actions, fonts, packages and media. It is an evidence ledger, not a blanket ownership claim or permission to reuse anything.

The repository's root LICENSE is a **custom permission license, not an OSI-approved open-source license**. It applies only to original first-party materials owned by Abu Taher and expressly covered by its terms. It does not relicense third-party material. Each upstream license, notice and redistribution condition remains controlling.

## Identified third-party material

| Material | Repository evidence | Upstream / rights evidence | Current disposition |
|---|---|---|---|
| Ponytail skill | .agents/skills/ponytail/SKILL.md and adjacent LICENSE | Included MIT license names DietrichGebert (2026); original upstream repository URL is not recorded in the local skill metadata inspected. | License notice preserved. Exact upstream source and version provenance: **NOT VERIFIED**. |
| UI UX Pro Max project profile | .agents/skills/ui-ux-pro-max/SKILL.md, UPSTREAM-LICENSE | Profile identifies Next Level Builder's upstream project at https://github.com/nextlevelbuilder/ui-ux-pro-max-skill; included MIT license names Next Level Builder (2024). Local file explicitly says it is an adapter, not the full upstream engine. | Attribution and license file present. Exact upstream commit/version used for the adapted profile: **NOT VERIFIED**. |
| Next.js / React application dependencies | Root package.json: Next.js 15.5.29, React 19.2.0, React DOM 19.2.0, TypeScript and type packages; scoped Next.js PostCSS override set to 8.5.34 in PR #80. | Direct package versions are recorded. Repository Quality run 48486696005 generated an ephemeral lockfile and npm audit reported **0 vulnerabilities** on code-bearing PR candidate SHA 0f22111be3bed2ebb9d883caeea25e86b2fa90aa. No lockfile is committed. | Candidate dependency audit: **PASS** for this run. Reproducible lockfile and full package-license inventory: **NOT VERIFIED**. Repeat audit on every PR. |
| GitHub Actions | Workflows under .github/workflows/ | External uses references are pinned to full 40-character commit SHAs in the inspected workflow files. | Immutable references detected by the governance verifier. Mapping each SHA to a reviewed upstream release, provenance/SLSA attestations and update history: **NOT VERIFIED**. |
| Space Grotesk and DM Sans font families | Design tokens and CSS name these font families; no font binary is listed in the design-token directory. | The exact served font source, version and license were not established by source inspection. | Font provenance and runtime loading source: **NOT VERIFIED**. |
| Local images and SVG illustrations | assets/**, public/hero-rules.webp, TheRules.webp, and the repository-root hero image | Files exist in the repository. Their original creator, source files, embedded third-party elements, and redistribution permissions are not fully recorded in a machine-readable manifest. | Owner/creator confirmation and per-asset provenance: **NOT VERIFIED**. |

## Required controls

1. Keep each upstream license and copyright notice beside the material it governs.
2. Do not copy, modify, redistribute or commercially reuse third-party material until its source, license and required attribution are confirmed.
3. Record upstream URL, version/commit, retrieval date, license identifier, local path, modifications and attribution for every imported component.
4. Keep first-party files and third-party files clearly separated; never apply the repository's custom license to upstream material.
5. Review direct and transitive dependencies, lockfiles, advisories and maintenance status before releases.
6. Pin GitHub Actions to immutable commit SHAs and review upstream changes before updating pins.
7. Do not treat an included LICENSE file or a passing static check as proof that all repository assets have been cleared.

## Completion status

- Custom first-party license scope accurately documented: **PASS** (source text inspected).
- Ponytail and UI UX Pro Max license notices present: **PASS** (files inspected).
- All assets and imported material have complete provenance: **NOT VERIFIED**.
- PR #80 dependency vulnerability audit: **PASS** (0 vulnerabilities in run 48486696005); no persistent npm lockfile is committed, so reproducible dependency resolution remains **NOT VERIFIED**.
- Third-party Action SHA-to-release provenance: **NOT VERIFIED**.
- Owner confirmation of local media/font rights: **TODO**.

**No blanket third-party reuse permission is implied.** When provenance is uncertain, preserve the material in place and do not redistribute or adapt it until permission is established.
