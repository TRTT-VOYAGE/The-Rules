# Coolify Adoption Plan — PLAN ONLY

**Owner:** Abu Taher  
**Project:** TRTT Voyage / DR-DK SOVEREIGN AI OS  
**Status:** PLAN ONLY — no installation, server connection, deployment, or application code changes are authorized by this document.

## Goal

Evaluate Coolify as a self-hosted deployment control plane for TRTT Voyage projects. Keep the existing Vanilla HTML/CSS/JavaScript website architecture and existing hosting workflows unchanged unless a later, separately approved implementation plan explicitly changes them.

## Evidence-based platform summary

Coolify is an open-source, self-hostable platform that manages applications, databases, and services as Docker resources on infrastructure supplied by the owner. It connects to servers over SSH and coordinates builds, deployments, domains, HTTPS, health checks, logs, and operations.

Official references:
- https://coolify.io/docs/core/what-is-coolify
- https://coolify.io/docs/core/how-coolify-works
- https://coolify.io/docs/applications/choose-deployment-method
- https://github.com/coollabsio/coolify

## Proposed scope (subject to approval)

1. Document Coolify's role as an optional deployment control plane.
2. Prefer self-hosted Coolify; do not select the paid Coolify Cloud service.
3. Evaluate one low-risk, non-production test deployment before any production workload.
4. Preserve GitHub as source of truth; deployments must use a reviewed branch/commit and explicit Owner authorization.
5. Keep existing Vercel/Cloudflare/Blogger workflows intact until a measured migration decision is approved.
6. Do not connect Supabase Cloud Memory, production databases, domains, or private repositories during the evaluation.
7. Do not store SSH private keys, passwords, API tokens, database credentials, or environment secrets in Git or PR content.

## Free-first and infrastructure gate

Coolify's self-hosted software is free and open source, but the server, domain, backups, network, and operations may still incur costs. Therefore:
- No VPS purchase, paid plan, paid add-on, or paid hosting is authorized.
- Proceed only if the Owner identifies existing infrastructure that can be used at zero additional cost.
- If no suitable free existing server is available, mark deployment **BLOCKED**; documentation/planning may remain, but do not deploy.

## Security and operations requirements

- Dedicated least-privilege SSH identity; no password or private key committed to the repository.
- Firewall and supported OS/Docker requirements reviewed before installation.
- Coolify dashboard access restricted; strong authentication and recovery plan required.
- Backups and a tested restore procedure required before production data is hosted.
- Health checks, deployment logs, rollback path, update responsibility, and incident ownership documented.
- Production deployment, DNS changes, database migration, and service exposure require explicit Owner approval.

## Acceptance criteria for a future implementation PR

- [ ] Owner confirms zero-cost server/infrastructure availability.
- [ ] Supported server OS, CPU, RAM, disk, network and firewall requirements verified.
- [ ] Security model and SSH access reviewed.
- [ ] A test-only deployment target and rollback plan selected.
- [ ] Tests cover deployment configuration, health checks, failure handling and rollback evidence.
- [ ] No existing hosting or production service is changed.
- [ ] Documentation accurately distinguishes PASS, FAIL, NOT TESTED, BLOCKED and TODO.
- [ ] Owner reviews and merges the implementation PR; AI does not merge or deploy.

## Current evidence ledger

| Item | Status |
|---|---|
| Official platform documentation reviewed | PASS |
| Self-hosted software is open source | PASS |
| Zero-cost server availability | NOT VERIFIED |
| Server suitability and security | NOT TESTED |
| Coolify installation | NOT STARTED |
| GitHub integration | NOT STARTED |
| Application deployment | NOT STARTED |
| Production readiness | NOT TESTED |

## Decision gate

This document is a planning artifact only. It does not install or activate Coolify, create a server, authorize a purchase, connect accounts, grant permissions, deploy an application, or replace existing hosting.

**Next step:** Owner approves this plan. Then prepare and run the test plan. Only after explicit test-plan approval and successful test evidence may implementation begin.
