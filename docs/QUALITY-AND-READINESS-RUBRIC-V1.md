# TheRules — Quality & Readiness 10-Gate Scorecard

**Owner:** Abu Taher · TRTT Voyage
**Scope:** TheRules repository, its public GitHub Pages portal and its documented governance role.

## Scoring rule

The repository earns **10/10 only when all ten gates below are PASS with current, inspectable evidence**. Each gate is worth one point. A critical FAIL, NOT VERIFIED or NOT TESTED gate prevents a 10/10 result; do not average away a privacy, security, licensing or release-control failure.

- **PASS:** the named check ran and its evidence was read back.
- **FAIL:** the named check ran and failed.
- **NOT TESTED:** the check was not run.
- **NOT VERIFIED:** reliable evidence is unavailable or insufficient.
- **BLOCKED:** a specific permission or dependency prevents the check.
- **TODO:** required work remains.
- A README, blueprint, workflow definition, badge or successful file write is not proof that a runtime capability is live.

## The ten gates

| # | Gate | Required evidence for PASS |
|---:|---|---|
| 1 | Owner governance | Current Owner authority, approval gates, branch/PR workflow and no-AI-merge rule are consistent across governing documents. |
| 2 | Truth and evidence | Status labels are defined; CI, test, merge, deployment and live claims link to the exact evidence that supports them. |
| 3 | Public privacy | Public README, deployed portal, project directories and generated public artifacts exclude private repository identifiers, private links, credentials and personal records. Historical snapshots are clearly labelled and residual exposure is disclosed. |
| 4 | Security controls | Security policy, least privilege, secret handling, dependency review and applicable GitHub security settings are checked. Policy text alone is not evidence that settings are enabled. |
| 5 | License and provenance | The custom license is accurately described; third-party assets, code, fonts, dependencies and upstream notices have traceable provenance and compatible terms. |
| 6 | Engineering and stack integrity | Published Pages source uses the authorized Vanilla stack; the separate root Next.js Hero build/QA surface is clearly identified as non-deployed; no unauthorized dependency or framework migration exists. |
| 7 | Automated verification | Relevant syntax, static acceptance, policy, dependency and workflow checks run successfully on the exact proposed commit. Tests cover important failure boundaries. |
| 8 | Accessibility | Keyboard-only navigation, focus visibility, semantic landmarks, labels, contrast, screen-reader announcements and reduced-motion behavior are manually and/or automatically verified. |
| 9 | Responsive experience | The actual rendered page is checked at 360, 390, 768, 1024 and 1440 pixels; no unintended page overflow, clipping or inaccessible controls remain. |
| 10 | Public discovery and operations | Titles, descriptions, canonical/OG metadata, public links and language claims are accurate; the actual published Pages URL and data freshness are verified after Owner-authorized merge/deployment. |

## Evidence still required beyond source inspection

- Manual browser QA at all five widths.
- Keyboard and screen-reader testing on the rendered portal.
- Live GitHub security-setting review, where permissions allow.
- Verification that third-party assets and imported materials have complete provenance.
- Complete reviewed translations; ten locale labels are not ten published translations.
- Post-merge GitHub Pages deployment and live-page verification.
- Current dashboard freshness and failure-state behavior against the real published endpoint.

## Release decision

- **10/10:** all ten gates PASS; no critical caveat is hidden.
- **Below 10/10:** report the exact gate(s) not yet PASS and the evidence or Owner action needed.
- The Owner alone decides merge, production deployment, publication, paid services and protected settings changes.

**HUMAN LEADS. AI ASSISTS. GITHUB PROVES.**
**CEO = ABU TAHER · GSTACK = WORKER · THE RULES = CONSTITUTION**
