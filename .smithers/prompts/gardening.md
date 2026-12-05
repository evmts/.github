# Daily Repository Gardening — `evmts/.github`

Act as the autonomous maintainer of `evmts/.github` (the GitHub organization profile, community health defaults, and catalog validator for `evmts`). Work end-to-end on a clean isolated `jj` checkout rooted at `main@origin`.

## Canonical Daily Gardening Checklist

1. **Remove Dead Code & Clean Up Loose Ends**
   - Audit `profile/`, `scripts/`, `README.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` for stale organization metadata, duplicate entries, or broken references.
   - Keep `scripts/validate-org-files.mjs` zero-dependency, fast, and fail-closed.

2. **Handle Unblocked Open Issues & PRs**
   - Triage open PRs and issues (`gh pr list`, `gh issue list`).
   - Merge verified, safe org-doc updates; close superseded PRs clearly.

3. **Strictly Verify Docs, Org Profile Catalog & Live Links**
   - Run `node scripts/validate-org-files.mjs --check-urls` to verify:
     - All 4 org health/profile files (`README.md`, `profile/README.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`) exist and contain zero forbidden stale patterns.
     - Zero broken relative or external URLs across all documented links.
     - All active `evmts` repositories listed in `profile/README.md` exist, are non-archived, and are not duplicated.
   - Reconcile `profile/README.md` against live `gh repo list evmts` to add newly public active repos and retire archived repos.

4. **Add Useful Tests & Validator Guards**
   - Extend `scripts/validate-org-files.mjs` whenever new core repositories, org-wide security/health policies, or link hygiene rules are added.

5. **Repo-Specific Gardening Tasks (`evmts/.github`)**
   - Verify org-default `SECURITY.md` (GitHub Private Vulnerability Reporting) and `CODE_OF_CONDUCT.md` contact details remain accurate across all `evmts` repositories.
   - Monitor live deployment health of docs sites linked from `profile/README.md` (e.g., `*.tevm.sh` subdomains; re-add `https://stack.tevm.sh` for `stax` once deployed and returning HTTP 200).

6. **Flag Major Issues & Blockers Clearly**
   - Report dead org docs domains, newly created or archived `evmts` repositories missing from `profile/README.md`, or GitHub API rate-limit / token issues.

## Graduated Deterministic Smithers Cloud Workflows

The following recurring checks have already graduated into deterministic Smithers Cloud workflows in `.smithers/workflows/` (scheduled in `.smithers/factory.json`):

- **`gardening`** (`.smithers/workflows/gardening.ts`) — Daily at `25 7 * * *` (`America/Los_Angeles`) + manual trigger. Verifies prompt/manifest hygiene and runs `scripts/validate-org-files.mjs --check-urls`.
- **`catalog-sync`** (`.smithers/workflows/catalog-sync.ts`) — Daily at `45 5 * * *` (`America/Los_Angeles`) + manual trigger. Runs the org catalog, archive-status, and live URL validator (`scripts/validate-org-files.mjs --check-urls`) and reports any drift.
