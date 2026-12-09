# Documenso Adoption Plan — PLAN ONLY

**Owner:** Abu Taher  
**Project:** TRTT Voyage / TheRules  
**Status:** PLAN ONLY — no signing instance, account, API key, certificate, integration, or production code is created or changed.

## Goal

Evaluate Documenso Community Edition as an optional document-signing service for a future TRTT Voyage workflow, subject to licensing, legal, privacy and security review.

## Verified upstream facts

- Official documentation: https://docs.documenso.com/
- Official Community Edition policy: https://docs.documenso.com/docs/policies/community-edition
- Official licensing policy: https://docs.documenso.com/docs/policies/licenses
- Official self-hosting guide: https://docs.documenso.com/docs/self-hosting
- Community Edition is free and licensed under **AGPL-3.0**; it supports core document-signing workflows and self-hosting.
- Enterprise Edition is commercially licensed. Do not assume enterprise-only features, support or compliance guarantees are included in Community Edition.
- The AGPL network clause can require users interacting with a modified network-accessible version to be offered the corresponding source code. Obtain legal review before modifying, embedding, or offering a hosted modified version as part of a TRTT commercial product.
- Self-hosting requires operational work. Documenso's current guide states that a signing certificate must be generated; without it, signing fails. Network security, backups, email, storage and upgrades remain operator responsibilities.
- The hosted free tier has usage limits; verify current limits at the time of any future selection.

## Proposed role in TRTT Voyage

1. Evaluate Documenso as a separate document-signing service for approved contracts, consent forms or business documents.
2. Do not treat it as a general PDF editor, CRM, document database or legally sufficient signature solution for every document type.
3. Keep it optional and isolated behind a documented integration boundary; do not make the existing website depend on it.
4. Do not upload real customer documents during evaluation. Use synthetic documents and test recipients only.
5. Any future integration must use server-side authorization and narrowly scoped API credentials; never expose signing secrets in browser code or Git.

## Licensing and legal gate

- Community Edition's AGPL-3.0 obligations must be reviewed before modifying it or providing network access to a modified instance.
- Do not combine Documenso code into a proprietary TRTT application or redistribute modified code until the exact licensing boundary and obligations have been reviewed.
- Enterprise features or commercial licensing are not authorized because the project is free-first.
- Before real signatures are used, obtain appropriate legal review for the intended document type, signer identity assurance, evidence/audit trail, retention and applicable EU/Italy requirements. This plan does not certify eIDAS compliance or legal enforceability.
- Preserve upstream copyright and license notices.

## Free-first, infrastructure and security gates

- Candidate route: unmodified Community Edition only, if the use case and AGPL obligations are acceptable.
- No paid hosted plan, enterprise license, VPS, domain, email service, or other paid infrastructure is authorized.
- A zero-additional-cost production-grade hosting and backup option is **NOT VERIFIED**; if unavailable, mark deployment **BLOCKED**.
- Do not assume Coolify or any server is installed or available.
- Require TLS, secure secret storage, least privilege, access controls, audit logging, encrypted backups, restore tests, patching and incident response before production.
- Restrict outbound network access and protect internal services/metadata endpoints according to the official self-hosting security guidance.
- Generate and protect the required signing certificate; define rotation, backup and revocation procedures.
- Never store signing credentials, private keys or real signed documents in Git or public test artifacts.

## Future implementation acceptance criteria

- [ ] Owner approves a specific signing use case and document classes.
- [ ] AGPL-3.0 impact and any commercial-product implications are reviewed.
- [ ] Applicable EU/Italy legal requirements and signature assurance level are reviewed by a qualified professional.
- [ ] Free hosting, backup, email and storage prerequisites are verified; no paid services assumed.
- [ ] Threat model and data-flow map are approved.
- [ ] Synthetic-only staging instance is deployed only after explicit infrastructure approval.
- [ ] Signing certificate lifecycle, access controls, audit events and retention are tested.
- [ ] End-to-end tests cover upload, signer identity flow, signing, completion, tampering detection, audit export, failure and recovery.
- [ ] Real customer documents remain out of scope until separate production approval.
- [ ] Owner reviews and merges the implementation PR; AI does not merge or deploy.

## Evidence ledger

| Item | Status |
|---|---|
| Official Community Edition AGPL-3.0 license reviewed | PASS |
| Official self-hosting and signing-certificate requirements reviewed | PASS |
| Current hosted free-tier limits recorded for a future decision | NOT VERIFIED |
| AGPL impact on intended TRTT product reviewed by counsel | NOT STARTED |
| EU/Italy document/signature requirements reviewed | NOT STARTED |
| Zero-cost secure hosting and backup verified | NOT VERIFIED |
| Instance, certificate or integration created | NOT STARTED |
| Production signing | NOT STARTED |

## Decision gate

This is documentation-only. It does not install Documenso, create an account or instance, generate certificates or API keys, upload documents, connect an integration, or change production code.

**Next step:** Owner approves this plan. Then prepare the test plan. Only after explicit test-plan approval and successful test evidence may implementation begin.
