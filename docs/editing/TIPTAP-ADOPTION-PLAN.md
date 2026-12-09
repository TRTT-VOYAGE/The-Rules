# Tiptap Adoption Plan — PLAN ONLY

**Owner:** Abu Taher  
**Project:** TRTT Voyage / TheRules  
**Status:** PLAN ONLY — no editor package, account, cloud service, document store, or production code is installed or changed.

## Goal

Evaluate Tiptap's open-source editor as an optional rich-text editing engine for future TRTT Voyage content and document workflows.

## Verified upstream facts

- Official documentation: https://tiptap.dev/docs
- Official open-source overview: https://tiptap.dev/open-source-to-platform
- Official pricing/features: https://tiptap.dev/pricing
- Tiptap Editor is an open-source, MIT-licensed, headless and framework-agnostic editor based on ProseMirror.
- Tiptap's managed Platform features such as cloud collaboration, comments, document history and some AI/Pro extensions may require paid plans or managed infrastructure. Do not treat those as free OSS features.

## Proposed role in TRTT Voyage

1. Use only the MIT-licensed open-source editor core and individually reviewed OSS extensions for the initial evaluation.
2. Consider Tiptap for a future article/content editor or document authoring surface only when a real product requirement is approved.
3. Preserve the current site architecture: **Vanilla HTML + CSS + JavaScript**. Do not convert the site to React, Vue, Svelte, TypeScript or a framework merely to use Tiptap.
4. Tiptap is an editor engine, not a complete CMS, database, publishing pipeline, collaboration backend or document storage service.
5. Keep application-owned UI, validation, persistence and accessibility behavior under TRTT control.
6. Prefer storing portable structured document JSON with an explicit schema/version and safe HTML rendering rules; do not assume editor JSON is automatically safe to render.

## Free-first and dependency gate

- Initial candidate: MIT open-source editor core only.
- No paid Tiptap Platform, Pro extensions, AI features, hosted collaboration or enterprise/on-prem service is authorized.
- Review package footprint, transitive dependencies, maintenance, security advisories and browser support before selecting packages.
- Add only the minimum extensions required by an approved use case.
- If a required feature is available only through a paid service, mark that feature **BLOCKED** rather than silently introducing cost.

## Security, privacy and accessibility

- Sanitize untrusted HTML at the rendering boundary; validate document JSON against an explicit schema.
- Do not execute pasted HTML, embedded scripts, arbitrary URLs or untrusted custom nodes.
- Apply authorization on the server for document reads/writes; client-side editor controls are not access control.
- Avoid storing secrets or sensitive personal data in editor documents unless a separate data-protection review approves it.
- Support keyboard navigation, semantic output, labels, focus management and accessible toolbars.
- Test paste handling, malformed documents, oversized content, XSS payloads, autosave failure and concurrent update behavior if those features are implemented.

## Future implementation acceptance criteria

- [ ] Owner approves a concrete editor use case and target page/workflow.
- [ ] A minimal vanilla-JavaScript integration spike is designed without changing the existing site framework.
- [ ] Exact MIT package and selected extensions are recorded with versions and license notices.
- [ ] Document schema, persistence boundary, sanitization and authorization are specified.
- [ ] Unit tests cover parsing, serialization, validation and unsafe input.
- [ ] Browser tests cover keyboard access, paste, mobile layout and save/error states.
- [ ] Bundle-size and dependency review is recorded.
- [ ] No paid feature or cloud dependency is introduced.
- [ ] Owner reviews and merges the implementation PR; AI does not merge.

## Evidence ledger

| Item | Status |
|---|---|
| Official MIT editor core and framework-agnostic scope reviewed | PASS |
| Paid Platform feature boundary reviewed | PASS |
| Concrete TRTT editor use case selected | NOT STARTED |
| Package installation | NOT STARTED |
| Vanilla JS integration spike | NOT STARTED |
| Security/accessibility tests | NOT STARTED |
| Production deployment | NOT STARTED |

## Decision gate

This is documentation-only. It does not install Tiptap, create an account, activate Platform features, add dependencies, create a database, or modify production code.

**Next step:** Owner approves this plan. Then prepare the test plan. Only after explicit test-plan approval and successful test evidence may implementation begin.
