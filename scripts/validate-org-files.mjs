#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const checkUrls = process.argv.includes("--check-urls");

const markdownFiles = [
  "README.md",
  "profile/README.md",
  "CODE_OF_CONDUCT.md",
  "SECURITY.md",
];

const errors = [];
const externalUrls = new Set();
const evmtsRepos = new Map();

const linkRe = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const forbiddenPatterns = [
  { re: /wagmi\.sh/i, reason: "stale copy-pasted wagmi.sh reference" },
  { re: /evmts\/voltaire-skills/i, reason: "stale repo name (use evmts/skills)" },
];

for (const relPath of markdownFiles) {
  const fullPath = resolve(root, relPath);
  if (!existsSync(fullPath)) {
    errors.push(`Missing required file: ${relPath}`);
    continue;
  }

  const content = readFileSync(fullPath, "utf8");
  for (const { re, reason } of forbiddenPatterns) {
    if (re.test(content)) {
      errors.push(`${relPath}: contains forbidden pattern (${reason})`);
    }
  }

  let match;
  while ((match = linkRe.exec(content)) !== null) {
    const [, label, target] = match;
    if (!label.trim()) {
      errors.push(`${relPath}: empty link label for (${target})`);
    }
    if (target.startsWith("http://") || target.startsWith("https://")) {
      if (target.includes("<") || target.includes(">")) continue;
      externalUrls.add(target);
      const repoMatch = target.match(/^https:\/\/github\.com\/evmts\/([A-Za-z0-9._-]+)\/?$/);
      if (repoMatch && relPath === "profile/README.md") {
        const repoName = repoMatch[1];
        evmtsRepos.set(repoName, (evmtsRepos.get(repoName) || 0) + 1);
      }
    } else if (!target.startsWith("#") && !target.startsWith("mailto:")) {
      const localPath = resolve(dirname(fullPath), target.split("#")[0]);
      if (!existsSync(localPath)) {
        errors.push(`${relPath}: broken relative link ${target}`);
      }
    }
  }
}

for (const [repo, count] of evmtsRepos.entries()) {
  if (count > 1) {
    errors.push(`profile/README.md: duplicate repo link for evmts/${repo} (${count} times)`);
  }
}

const requiredCoreRepos = [
  "voltaire",
  "guillotine",
  "guillotine-mini",
  "guillotine-rs",
  "zevm",
  "tevm",
  "tevm-effect",
  "stax",
  "krome",
  "chop",
  "compiler",
  "chains",
  "skills",
  "z-ens-normalize",
  "tevm-games",
  "evm-client-benchmarks",
  "benchmark-methodology",
];

for (const repo of requiredCoreRepos) {
  if (!evmtsRepos.has(repo)) {
    errors.push(`profile/README.md: missing expected active repo evmts/${repo}`);
  }
}

async function runWithConcurrency(items, limit, fn) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift();
      await fn(item);
    }
  });
  await Promise.all(workers);
}

if (checkUrls) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
  const ghHeaders = {
    "user-agent": "evmts-dotgithub-validator",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };

  const urlsToCheck = [...externalUrls].filter(
    (url) => !(url.includes("/actions/workflows/") && url.endsWith("/badge.svg"))
  );

  await runWithConcurrency(urlsToCheck, 8, async (url) => {
    try {
      const res = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        headers: { "user-agent": "evmts-dotgithub-validator" },
        signal: AbortSignal.timeout(10000),
      });
      if (res.status === 405 || res.status === 403) {
        const getRes = await fetch(url, {
          method: "GET",
          redirect: "follow",
          headers: { "user-agent": "evmts-dotgithub-validator" },
          signal: AbortSignal.timeout(10000),
        });
        await getRes.body?.cancel();
        if (!getRes.ok) {
          errors.push(`URL returned HTTP ${getRes.status}: ${url}`);
        }
      } else {
        await res.body?.cancel();
        if (!res.ok) {
          errors.push(`URL returned HTTP ${res.status}: ${url}`);
        }
      }
    } catch (err) {
      errors.push(`URL check failed for ${url}: ${err instanceof Error ? err.message : String(err)}`);
    }
  });

  let rateLimited = false;
  await runWithConcurrency([...evmtsRepos.keys()], 8, async (repo) => {
    if (rateLimited) return;
    try {
      const res = await fetch(`https://api.github.com/repos/evmts/${repo}`, {
        headers: ghHeaders,
        signal: AbortSignal.timeout(10000),
      });
      if (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0") {
        rateLimited = true;
        console.warn("Skipping remaining GitHub API archive checks due to rate limit.");
        return;
      }
      if (!res.ok) {
        errors.push(`GitHub API check failed for evmts/${repo}: HTTP ${res.status}`);
        return;
      }
      const data = await res.json();
      if (data.archived) {
        errors.push(`profile/README.md links to archived repository: evmts/${repo}`);
      }
    } catch (err) {
      errors.push(`GitHub API check failed for evmts/${repo}: ${err instanceof Error ? err.message : String(err)}`);
    }
  });
}

if (errors.length > 0) {
  console.error("Validation failed:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `OK: validated ${markdownFiles.length} files, ${evmtsRepos.size} evmts repo links, ${externalUrls.size} external URLs` +
    (checkUrls ? " (live HTTP + archive checks passed)" : " (structural checks passed)")
);
