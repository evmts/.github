# EVMts Organization Community Health Files

[![Validate Org Files](https://github.com/evmts/.github/actions/workflows/ci.yml/badge.svg)](https://github.com/evmts/.github/actions/workflows/ci.yml)

Default community health files and GitHub organization profile for all [`evmts`](https://github.com/evmts) repositories.

## Contents

- [`profile/README.md`](./profile/README.md) — Organization profile displayed at [github.com/evmts](https://github.com/evmts), including the index of public agent skills and MCP servers
- [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) — Default Code of Conduct for `evmts` repositories
- [`SECURITY.md`](./SECURITY.md) — Default security reporting policy for `evmts` repositories
- [`scripts/validate-org-files.mjs`](./scripts/validate-org-files.mjs) — Validation script for markdown links, repo references, and org hygiene

## Verification

```bash
node scripts/validate-org-files.mjs
# Also verify live HTTP status of every external URL and GitHub repo reference:
node scripts/validate-org-files.mjs --check-urls
```

Read [GitHub's docs on default community health files](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file) to learn more.
