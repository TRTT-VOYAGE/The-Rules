# Umami Analytics Integration — Plan

**Status:** PLAN APPROVED · IMPLEMENTATION NOT STARTED  
**Repository:** TRTT-VOYAGE/TheRules  
**Target:** Existing Vanilla HTML + CSS + JavaScript website  
**Decision:** Optional, privacy-conscious Umami analytics. No framework migration.

## Scope

This proposal covers an opt-in-by-configuration Umami analytics integration for the existing website. It does not activate tracking, add a tracking script, create an Umami account, provision hosting, or introduce paid services.

## Constraints

- Keep the site Vanilla HTML, CSS, and JavaScript.
- No React, build system, or runtime dependency.
- Do not commit website IDs, API keys, passwords, or other secrets.
- Do not collect form contents, credentials, or personally identifying data.
- Analytics must remain disabled when the Umami endpoint or website ID is absent.
- Do not add cookies or fingerprinting as part of this integration.
- Preserve existing page behavior when analytics is unavailable or blocked.
- Use only a free/self-hosted deployment path if the owner later chooses to configure one; hosting is not included in this PR.

## Test Plan — Required Before Implementation

1. **Configuration absent:** no analytics script is injected; page remains functional.
2. **Configuration present:** script URL and website identifier are validated before loading.
3. **Invalid configuration:** fail closed; no malformed script element is added.
4. **Script blocked / network failure:** page remains functional; no uncaught error.
5. **Privacy review:** no credentials, form values, or sensitive query parameters are sent.
6. **Compatibility:** existing Vanilla HTML/CSS/JS structure remains unchanged apart from the minimal integration.
7. **Regression:** existing navigation and dashboard interactions remain intact.
8. **Dependency review:** no new package or build dependency is introduced.

## Acceptance Criteria

- All applicable tests pass with recorded evidence.
- Analytics is disabled by default.
- Configuration is documented without exposing secrets.
- No existing dashboard feature regresses.
- The final change is limited to the minimum necessary files.
- Owner reviews and merges the implementation PR; automation does not merge.

## Execution Gate

This PR is a plan-only draft. After owner approval of this plan, the next phase is to add and run tests. Production code must not be written until test artifacts and results have been reviewed and explicitly approved by the owner.

## Current Evidence

| Item | Status |
|---|---|
| Repository identified | PASS |
| Vanilla frontend constraint recorded | PASS |
| Test plan documented | PASS |
| Umami script configured | NOT STARTED |
| Tests authored / executed | NOT STARTED |
| Implementation | NOT STARTED |
| Browser regression | NOT TESTED |
| Deployment | NOT AUTHORIZED |
