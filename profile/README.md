# EVMts / TEVM

**Next-generation Ethereum infrastructure — written in Zig, Rust, and TypeScript.**

From formally verified EVM engines and zero-overhead native primitives to local-first full-stack Ethereum tooling that runs in browsers, servers, mobile, and desktop.

## The Stack

| Layer | Repository | What it is | Docs |
|---|---|---|---|
| **Primitives & Crypto** | [`evmts/voltaire`](https://github.com/evmts/voltaire) | Type-safe Ethereum primitives, ABI, RLP, and native cryptography (Zig + TS + C ABI) | [voltaire.tevm.sh](https://voltaire.tevm.sh) |
| **Performance EVM** | [`evmts/guillotine`](https://github.com/evmts/guillotine) | Ultra-high-performance Zig EVM with native AArch64/x86_64 JIT, Block-STM, and formal verification | [guillotine.tevm.sh](https://guillotine.tevm.sh) |
| **Spec-First EVM** | [`evmts/guillotine-mini`](https://github.com/evmts/guillotine-mini) | Minimal, spec-first Zig EVM (Frontier–Osaka) with C/WASM ABI and Lean 4 oracle | [mini.tevm.sh](https://mini.tevm.sh) |
| **Embeddable Node** | [`evmts/zevm`](https://github.com/evmts/zevm) | Embeddable Zig Ethereum execution & light-client node (CLI, C ABI, Node-API, WASM, Lean 4 spec) | [zevm.sh](https://zevm.sh) |
| **JS/TS Ethereum Node** | [`evmts/tevm`](https://github.com/evmts/tevm) | Run an Ethereum node in Browser, Bun, Deno, and Node.js — powered by ZEVM & Voltaire | [tevm.sh](https://tevm.sh) |
| **Full-Stack Framework** | [`evmts/stax`](https://github.com/evmts/stax) | Local-first, agentic full-stack Ethereum framework and trustless wallet browser | — |
| **Native Apps** | [`evmts/krome`](https://github.com/evmts/krome) | Build tiny, fast native desktop & mobile blockchain applications (Tauri + Svelte 5) | — |
| **Effect SDK** | [`evmts/tevm-effect`](https://github.com/evmts/tevm-effect) | Effect-native, dependency-injected TEVM powered by ZEVM and Voltaire | — |
| **CLI / TUI / MCP** | [`evmts/chop`](https://github.com/evmts/chop) | Ethereum developer CLI, terminal UI, and MCP server | — |

## Ecosystem Packages

- **Tooling & Compilers:** [`tevm-bundler`](https://github.com/evmts/tevm-bundler) ([bundler.tevm.sh](https://bundler.tevm.sh)) · [`compiler`](https://github.com/evmts/compiler) · [`tevm-cli`](https://github.com/evmts/tevm-cli) ([docs](https://tevm-cli-docs.vercel.app))
- **Libraries & Testing:** [`tevm-contract`](https://github.com/evmts/tevm-contract) ([docs](https://tevm-contract-docs.vercel.app)) · [`tevm-test`](https://github.com/evmts/tevm-test) ([test.tevm.sh](https://test.tevm.sh)) · [`tevm-ethers`](https://github.com/evmts/tevm-ethers) ([ethers.tevm.sh](https://ethers.tevm.sh)) · [`tevm-logger`](https://github.com/evmts/tevm-logger) ([docs](https://tevm-logger-docs.vercel.app)) · [`chains`](https://github.com/evmts/chains)
- **Bindings & Utilities:** [`guillotine-rs`](https://github.com/evmts/guillotine-rs) · [`z-ens-normalize`](https://github.com/evmts/z-ens-normalize) · [`skills`](https://github.com/evmts/skills) · [`tevm-examples`](https://github.com/evmts/tevm-examples) ([examples.tevm.sh](https://examples.tevm.sh))
- **Benchmarks & Methodology:** [`evm-client-benchmarks`](https://github.com/evmts/evm-client-benchmarks) · [`benchmark-methodology`](https://github.com/evmts/benchmark-methodology)
- **Apps:** [`tevm-games`](https://github.com/evmts/tevm-games) ([games.tevm.sh](https://games.tevm.sh))

## Agent Skills & MCP Servers

Install a skill with the [`skills`](https://github.com/vercel-labs/skills) CLI. Each skill below is on the default branch of its repository and was listed under this name by `npx skills add <repository> --list` on 2026-12-07.

| Skill | Install | MCP server |
|---|---|---|
| [`voltaire`](https://github.com/evmts/skills/blob/main/voltaire/SKILL.md) | `npx skills add evmts/skills --skill voltaire` | Hosted docs search, command below |
| [`tevm`](https://github.com/evmts/tevm/blob/main/skills/tevm/SKILL.md) | `npx skills add evmts/tevm --skill tevm` | None published |
| [`tevm-effect`](https://github.com/evmts/tevm-effect/blob/main/skills/tevm-effect/SKILL.md) | `npx skills add evmts/tevm-effect` | None |
| [`tevm-compiler`](https://github.com/evmts/compiler/blob/main/skills/tevm-compiler/SKILL.md) | `npx skills add evmts/compiler` | None |
| [`tevm-chains`](https://github.com/evmts/chains/blob/main/skills/tevm-chains/SKILL.md) | `npx skills add evmts/chains` | None |
| [`zevm`](https://github.com/evmts/zevm/blob/main/skills/zevm/SKILL.md) | `npx skills add evmts/zevm --skill zevm` | `zevm mcp` over stdio, built from a checkout |
| [`ape-zevm`](https://github.com/evmts/ape-zevm/blob/main/skills/ape-zevm/SKILL.md) | `npx skills add evmts/ape-zevm` | None |
| [`guillotine-sdk-builder`](https://github.com/evmts/guillotine/blob/main/skills/guillotine-sdk-builder/SKILL.md) | `npx skills add evmts/guillotine --skill guillotine-sdk-builder` | None |
| [`chop`](https://github.com/evmts/chop/blob/main/SKILL.md) | `npx skills add evmts/chop` | `chop-mcp` over stdio, built from a checkout |
| [`stax`](https://github.com/evmts/stax/blob/main/skills/stax/SKILL.md) | `npx skills add evmts/stax` | `bun --cwd <checkout> packages/mcp/src/stdio.ts` |
| [`z-ens-normalize`](https://github.com/evmts/z-ens-normalize/blob/main/skills/z-ens-normalize/SKILL.md) | `npx skills add evmts/z-ens-normalize` | None |
| [`benchmark-methodology`](https://github.com/evmts/benchmark-methodology/blob/main/SKILL.md) | `npx skills add evmts/benchmark-methodology` | None |

The Voltaire docs server is the only hosted MCP server. The three stdio servers have no published package and run from a build of their repository.

```bash
claude mcp add --transport http voltaire https://voltaire.tevm.sh/mcp
```

The [`evmts/skills` index](https://github.com/evmts/skills#other-tevm-skills-and-mcp-servers) says what each skill is for and how the `voltaire` skill is checked against `@tevm/voltaire`.

## Quick Start (TypeScript)

```bash
npm install tevm
```

Visit **[tevm.sh](https://tevm.sh)** to get started in the browser, Node.js, Bun, or Deno.
