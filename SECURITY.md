# Security Policy

**Project:** TheRules — TRTT Voyage  
**Owner / Copyright holder:** Abu Taher / TRTT Voyage  
**Canonical repository:** https://github.com/TRTT-VOYAGE/TheRules

This policy explains how to report security vulnerabilities affecting this repository and how contributors must protect the project and its users. It complements the repository's governing rules; it does not promise that every system or deployment has been security-audited.

## Supported Scope

Security reports are accepted for the current published state of:

- TheRules source files, governance documents and published security guidance.
- GitHub Actions workflows and repository automation maintained here.
- Repository configuration, dependency declarations and project-owned integrations documented here.

Third-party services and upstream projects are outside this repository's direct control. Reports involving them may be acknowledged as external dependencies, but remediation must be coordinated with their maintainers.

## Reporting a Vulnerability Privately

**Please do not publish exploit details, credentials, personal data, private records, or an unpatched vulnerability in a public issue, discussion, commit, or pull request.**

1. Use GitHub's **Report a vulnerability** / private vulnerability reporting feature on this repository's Security tab if GitHub makes it available.
2. If private vulnerability reporting is unavailable, contact the repository owner through a private GitHub communication channel. Do not post sensitive details publicly while requesting contact.
3. Include only the information needed to understand and reproduce the issue safely:
   - Affected file, workflow, component, branch or commit.
   - Impact and realistic attack conditions.
   - Minimal reproduction steps using synthetic data and no real secrets.
   - Suggested mitigation, if known.

Never send passwords, access tokens, private keys, recovery codes, database credentials, service-role keys, or production secrets in chat, email, issues, commits, or pull requests. Do not attach real user data.

## What to Expect

- Reports are reviewed as the owner's capacity permits.
- The owner may ask for clarification or a safe reproduction.
- A fix, advisory, or coordinated disclosure plan will be considered based on severity, impact, and available evidence.
- Please allow reasonable time for investigation and remediation before public disclosure.
- No acknowledgement, response-time, fix-time, or service-level guarantee is implied.

If a report is not in scope, cannot be reproduced, or concerns a third-party service, that limitation will be communicated when practical.

## Coordinated Disclosure

Please coordinate public disclosure with the repository owner. Do not publish a working exploit, sensitive data, or technical details that would put users at risk before a mitigation is available. Once a fix or mitigation is available, the owner and reporter may agree on an appropriate public summary that avoids exposing users.

## Contributor Security Requirements

All contributions must follow TheRules:

- **Default deny and least privilege:** grant only the permissions a workflow or service demonstrably needs.
- **Protect credentials:** never commit secrets; use approved secret storage and rotate/revoke any credential suspected of exposure.
- **GitHub Actions:** set restrictive workflow and job-level permissions; use read-only permissions unless a documented job requires more.
- **Third-party Actions:** pin Actions to reviewed full-length immutable commit SHAs; review updates before changing pins.
- **Input handling:** validate untrusted input, avoid shell injection, and do not interpolate untrusted values directly into executable commands.
- **Dependencies:** review provenance, license, maintenance status and security advisories before adding or upgrading dependencies.
- **Data protection:** use synthetic test data; minimize collection, access, logging and retention of personal or confidential data.
- **Change control:** use a feature branch and pull request; inspect the diff and relevant checks; do not bypass Owner review or merge authorization.
- **Honest reporting:** distinguish verified results from assumptions. Use PASS, FAIL, NOT TESTED, NOT VERIFIED, BLOCKED or TODO accurately.

## Secrets or Sensitive Data Accidentally Published

If a secret is exposed:

1. Revoke or rotate it immediately at the service that issued it; deleting the commit alone does not make a leaked credential safe.
2. Review relevant access and audit logs for suspicious use.
3. Remove the exposed value from the repository and affected history where appropriate, without delaying revocation.
4. Replace it with a properly scoped secret stored in an approved secret manager or GitHub Actions secret.
5. Record the incident and verify that the replacement is not exposed in source, build artifacts, logs or client bundles.

Do not copy the exposed secret into an issue or incident report.

## Database and Supabase Security Baseline

For projects governed by TheRules that use Supabase or another database:

- Ordinary users must access data only through approved application APIs; do not grant direct database access by default.
- Enable and test Row Level Security on protected tables, and verify database grants as well as policies.
- Keep service-role keys, secret keys and database passwords server-side only.
- Authenticate and authorize every privileged operation on the server; authentication alone is not authorization.
- Enforce owner, role and tenant boundaries on every read and write.
- Test denied anonymous access, denied unauthorized access, permitted owner operations and cross-tenant isolation.
- Keep audit, backup and recovery controls appropriate to the data and service.

A documented baseline is not proof that a particular deployment is correctly configured. Report actual test evidence and remaining gaps.

## Security Status and Limitations

This file publishes the repository's security-reporting and contribution policy. It is **not** a penetration-test report, code-scanning result, dependency audit, certification, or guarantee of vulnerability-free software.

Security controls in GitHub repository settings—such as private vulnerability reporting, secret scanning, push protection, Dependabot alerts, and code scanning—must be checked independently in the repository's Security settings. The presence of this file does not enable those controls automatically.

---

**Truth First · Evidence Before Claims · Default Deny · Least Privilege**

TRTT VOYAGE · RISE FROM ASHES | FOUNDER
