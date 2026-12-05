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

## Quick Start (TypeScript)

```bash
npm install tevm
```

Visit **[tevm.sh](https://tevm.sh)** to get started in the browser, Node.js, Bun, or Deno.
