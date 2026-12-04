<p>
  <img src="https://ai.github.io/nanoid/logo.svg" alt="Nano ID" width="180" />
</p>

# nanoid-nano

[![nanolized by nanolize](https://img.shields.io/badge/nanolized_by-nanolize-76B900?style=flat&labelColor=050607)](https://nvlabs.github.io/nanolize/)
[![Upstream](https://img.shields.io/badge/upstream-ai%2Fnanoid%40ad8bc48d-050607?style=flat&labelColor=16181B)](https://github.com/ai/nanoid/tree/ad8bc48da1da1e07398c8ad830c9020f6a8d10d2)
[![Source Tokens](https://img.shields.io/badge/source_tokens-%E2%88%9262.4%25-76B900?style=flat&labelColor=050607)](#2-size--scope-breakdown)
[![Behavior Checks](https://img.shields.io/badge/behavior_checks-6%2F6_pass-76B900?style=flat&labelColor=050607)](#3-verification--benchmarks)
[![License](https://img.shields.io/badge/license-MIT-4C7614?style=flat&labelColor=050607)](LICENSE)
[![Verification Demo](https://img.shields.io/badge/demo-verification_report-76B900?style=flat&labelColor=050607)](https://nvlabs.github.io/nanolize/results/nanoid/)

A [*nanolize*](https://nvlabs.github.io/nanolize/) rewrite of [`ai/nanoid`](https://github.com/ai/nanoid/tree/ad8bc48da1da1e07398c8ad830c9020f6a8d10d2) at commit `ad8bc48d` — **62.4% fewer source tokens** (`4,678 → 1,760`), keeping the **4 / 8 core capabilities** (`scope=core`) and passing all **6 / 6 frozen behavior checks** and **3 / 3 installation checks**.

> The original upstream README is preserved in [`README.md`](README.md). To inspect the exact rewrite diff against the upstream snapshot, run `git diff 1a1529f0 478892a8` (the upstream snapshot and the rewrite, the first two commits of this repository).

---

## 1. Nanolization Summary

| Field | Value |
|---|---|
| **Upstream Repository** | [`ai/nanoid`](https://github.com/ai/nanoid) |
| **Base Commit** | [`ad8bc48da1da1e07398c8ad830c9020f6a8d10d2`](https://github.com/ai/nanoid/tree/ad8bc48da1da1e07398c8ad830c9020f6a8d10d2) (`ad8bc48d`) |
| **License** | MIT License ([`LICENSE`](LICENSE)) |
| **Domain / Language** | Cryptographic unique string ID generator · JavaScript (with TypeScript `.d.ts`) |
| **Scope** | `Selected` (`scope=core`) — **4 / 8** capabilities retained & verified (`4` dropped: `cdn-bundle`, `cli`, `dev-config`, `non-secure`) |
| **Source-Only Size** | `4,678 → 1,760` tokens (**−62.4%**, 37.62% retained) · `547 → 213` lines (**−61.1%**) · `11 → 4` source files |
| **In-Scope Size (source & config)** | `6,906 → 1,769` tokens (**−74.4%**, 25.62% retained; note original includes `img/logo.svg`, `2,304` tokens) |
| **Kept Verbatim** | `0` source files (`0` tokens carried) |
| **Behavior Checks** | **6 / 6 passed** (`64` test cases; verified against upstream's own test & coverage checks) |
| **Installation Checks** | **3 / 3 passed** (Node import, browser export, size-limit) |
| **Performance Criteria** | Not measured (`performance=off`) |
| **Run Status** | `succeeded` (no gaps; see [Section 4](#4-verification-scope--known-gaps)) |
| **Run Cost & Wall Time** | `$41.12` · `1h 9min` |
| **Harness & Agent** | *nanolize* (`main@e79de5dd`, v0.8.0) · Claude Fable 5.2 (`effort=high`, `scope=core`, `unattended=on`, `pair=on`, `parallel=on`, `untested=rewrite`) · `2026-12-02` |
| **Interactive Demo** | [nvlabs.github.io/nanolize/results/nanoid/](https://nvlabs.github.io/nanolize/results/nanoid/) |

---

## 2. Size & Scope Breakdown

Measured across source and configuration files (excluding tests; tiktoken `cl100k_base`):

| Category | Files (Orig → Nano) | Lines (Orig → Nano) | Tokens (Orig → Nano) | Token Change |
|---|---:|---:|---:|---:|
| **Source code only** | 11 → 4 | 547 → 213 | 4,678 → 1,760 | **−62.4%** |
| **In-scope source & config** (excl. 7 dropped-only files) | — | — | 6,906 → 1,769 | **−74.4%** |
| **Job-reported** (incl. 7 dropped-only files `1,380` tokens) | — | — | 8,286 → 1,769 | **−78.7%** |
| **Kept verbatim** | 0 → 0 | 0 → 0 | 0 → 0 | 0.0% |

- Note on non-code asset in original baseline: `img/logo.svg` (`2,304` tokens, 27.8% of the job-reported baseline) was counted on the original side and omitted in delivery; source-only reduction (`4,678 → 1,760`, **−62.4%**) excludes it.
- All four core source files were rewritten (`index.js`, `index.browser.js`, `index.d.ts`, `url-alphabet/index.js`) with 100% line, branch, and function coverage on the three runtime files.

---

## 3. Verification & Benchmarks

### 3.1 Run Verification Summary

| Verification Track | Result | Notes |
|---|---|---|
| **Frozen behavior checks** | **6 / 6 pass** | `64` test cases including Node, browser, coverage (100%), and `size-limit` checks |
| **Installation checks** | **3 / 3 pass** | Package exports resolve and import cleanly in Node & browser conditions |
| **Performance criteria** | Not measured | `performance=off` for the 2026-12-02 benchmark batch |
| **Run cost & wall time** | `$41.12` · `1h 9min` | End-to-end *nanolize* rewrite run |

### 3.2 Project-Page Demo Reference

- The interactive project-page demo at [nvlabs.github.io/nanolize/results/nanoid/](https://nvlabs.github.io/nanolize/results/nanoid/) evaluates equivalence (**6 / 6 byte-identical** outputs) and Node speed (`0.95×`–`1.03×`) on the code of this repository, the `2026-12-02` `scope=core` run (`6 / 6` checks, `−62.4%` source tokens; `non-secure/` is omitted), against base commit `ad8bc48d`.

---

## 4. Verification Scope & Known Gaps

*nanolize* reports verification outcomes and boundaries explicitly rather than claiming complete equivalence:

- **Run status**: `succeeded` (`0` recorded gaps; all `4 / 4` selected core capabilities verified).
- **Scope (`core`)**: Four non-core capabilities were excluded: `cdn-bundle` (`nanoid.js`), `cli` (`bin/nanoid.js`), `dev-config` (`oxlint`/`oxfmt`/`prettier` configs), and `non-secure` (`non-secure/`). Tests targeting those dropped capabilities (`7` checks) are outside the scope of this edition.
- **No performance checks**: Run executed with `performance=off`.
- **Advisory size target**: Met (`37.62%` source-only retained; `25.62%` in-scope retained vs 50% target).

---

## 5. Quick Start

### Installation

Requires Node.js and `pnpm`.

```bash
git clone https://github.com/nanolize/nanoid-nano.git
cd nanoid-nano

pnpm install
```

### Basic Usage

```js
import { nanoid, customAlphabet, customRandom, urlAlphabet } from './index.js'

console.log(nanoid())        // 21-char URL-safe cryptographic ID
console.log(nanoid(10))      // 10-char ID
const hex = customAlphabet('0123456789abcdef', 12)
console.log(hex())
```

### Running Tests

```bash
# Run unit & coverage checks
pnpm run test:coverage

# Check bundle size limit
pnpm run test:size
```

---

## 6. Repository Layout & Differences from Upstream

### Layout

- `index.js` — Rewritten Node.js cryptographic generator (`nanoid`, `customAlphabet`, `customRandom`, `random`, `urlAlphabet`)
- `index.browser.js` — Rewritten browser entry point (`crypto.getRandomValues`)
- `index.d.ts` — TypeScript definitions
- `url-alphabet/` — URL-safe alphabet module (`index.js`, `index.cjs`)
- `test/` — Upstream unit tests and demo/check scripts
- `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` — Package configuration

### Key Differences from Upstream (`ad8bc48d`)

- **Core-only edition**: Dropped `bin/nanoid.js` (CLI), `nanoid.js` (checked-in minified CDN bundle), `non-secure/` (Math.random generator), and linter/formatter configs (`oxlint.config.ts`, `oxfmt.config.ts`, `.prettierrc.js`).
- **Non-functional repo files trimmed**: `.github/`, `.devcontainer.json`, `CHANGELOG.md`, `SECURITY.md`, translated READMEs, and `img/` were removed during nanolization.
- **Preserved documentation**: Upstream [`README.md`](README.md) is kept at the repository root with a top notice linking here (and links to translated READMEs and `img/distribution.png` redirected to commit `ad8bc48d`), and [`LICENSE`](LICENSE) is preserved verbatim.
- **Inspecting exact changes**: Commit 1 (`1a1529f0`) is the unmodified upstream snapshot at `ad8bc48d`; Commit 2 (`478892a8`) applies the nanolized rewrite and documentation. Later commits change this document only.

---

## 7. About *nanolize*, License & Citation

[*nanolize*](https://nvlabs.github.io/nanolize/) rewrites a repository from scratch into a nano one — cutting code tokens while preserving selected behaviors under frozen verification.

- **Project Page**: [nvlabs.github.io/nanolize/](https://nvlabs.github.io/nanolize/)
- **Documentation**: [ggeeyyi.github.io/nanolize-docs/](https://ggeeyyi.github.io/nanolize-docs/)
- **Organization**: [github.com/nanolize](https://github.com/nanolize)

### License & Attribution

This repository is a derivative work of [Nano ID](https://github.com/ai/nanoid) and remains licensed under the **MIT License** (see [`LICENSE`](LICENSE)). All original copyrights belong to Andrey Sitnik.

### Citation

```bibtex
@misc{nanoid,
  title        = {Nano ID: A tiny, secure, URL-friendly, unique string ID generator for JavaScript},
  author       = {Andrey Sitnik},
  howpublished = {\url{https://github.com/ai/nanoid}},
  year         = {2017}
}

@techreport{nanolize2026,
  title  = {nanolize Code with Agents},
  author = {{nanolize Contributors}},
  year   = {2026}
}
```
