# Security Policy

## Supported Scope

Security reports are accepted for this repository's published rules, documentation, GitHub Actions workflows, and repository configuration.

## Reporting a Vulnerability

Please do not publish exploit details, credentials, private data, or an unpatched vulnerability in a public issue or pull request.

Use GitHub's private vulnerability reporting feature for this repository when it is enabled. If it is unavailable, contact the repository owner through a private GitHub channel and include:
- The affected file or workflow and the relevant commit or branch
- A concise description of the security impact
- Reproduction steps that do not expose real secrets or personal data
- A suggested mitigation, if known

Do not send passwords, tokens, private keys, recovery codes, or production secrets in chat, issues, commits, or pull requests.

## Response and Disclosure

Reports will be reviewed as capacity permits. Please allow the owner time to investigate and prepare a fix before public disclosure. No response-time or remediation-time guarantee is implied.

## Safe Contribution Rules

- Keep Actions permissions least-privileged and read-only unless a documented job requires more.
- Pin third-party Actions to reviewed immutable commit SHAs.
- Never commit secrets or personal data.
- Keep changes reviewable and use a feature branch and pull request.
