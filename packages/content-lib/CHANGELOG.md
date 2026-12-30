# @acdh-oeaw/content-lib

## 0.2.1

### Patch Changes

- [#53](https://github.com/acdh-oeaw/content-lib/pull/53)
  [`24892c5`](https://github.com/acdh-oeaw/content-lib/commit/24892c5fdcf19d6a626cffef2d7b8260e72d239a)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - include readme in published package

## 0.2.0

### Minor Changes

- [#44](https://github.com/acdh-oeaw/content-lib/pull/44)
  [`4f0f9eb`](https://github.com/acdh-oeaw/content-lib/commit/4f0f9ebba7b7397b13555eecbf201ce74660add1)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - regenerate incrementally and publish
  generated output atomically

  - only re-read and re-transform items whose source file changed, instead of the whole corpus. a
    transform which reads other items through `context.collections` or `context.collection.data` is
    detected, and its collection keeps being transformed in full
  - never delete the generated output root, and skip writing files whose content did not change, so
    unchanged modules keep their modification time and do not invalidate bundler caches
  - write content-hashed modules before the collection index which references them, and remove
    obsolete modules only once the new index no longer points at them
  - publish newly created items, which could previously be dropped: creating a file emits both a
    "create" and an "update" event, and only the "update" event survived debouncing
  - apply filesystem events to the collection they came from, instead of to whichever collection
    happened to schedule the debounce timer
  - serialize regenerations. a superseded regeneration could discard queued work belonging to the
    one replacing it, leaving the watcher permanently unable to publish
  - keep watching when a `read()` or `transform()` throws, and when applying a filesystem event
    throws, instead of failing with an unhandled rejection. a `stat()` failure other than "not
    found", such as `EACCES` or `ELOOP` on a watched path, previously terminated the process
  - add `idle()`, which resolves once no regeneration is pending, and `close()`, which stops
    watching and waits for an in-flight regeneration, so shutting down cannot leave a partially
    written output tree behind

### Patch Changes

- [#47](https://github.com/acdh-oeaw/content-lib/pull/47)
  [`ee34581`](https://github.com/acdh-oeaw/content-lib/commit/ee34581a432004fcf97f6687635e4e45cdc64f65)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - Upgrade to TypeScript 7 and tsdown
  0.23.7 for type checking and library builds. Replace Prettier and ESLint with Oxfmt and Oxlint,
  and replace simple-git-hooks and lint-staged with Lefthook.

  Update Turbo to 2.11.13, Playwright to 1.65.1, npm-run-all2 to 9.1.0, and the Changesets CLI to
  3.0.3.

  Update p-limit to 7.3.3 and Vitest to 5.1.1, and use Node.js 26 type definitions.

  Declare pnpm 12.21.0 in `devEngines.packageManager` with automatic download across the workspace.

- [#46](https://github.com/acdh-oeaw/content-lib/pull/46)
  [`1718cc7`](https://github.com/acdh-oeaw/content-lib/commit/1718cc7c551ea2aba351f8f59886c51067fbad4d)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - allow node 26 in `engines` field

## 0.1.4

### Patch Changes

- [#41](https://github.com/acdh-oeaw/content-lib/pull/41)
  [`c87c80f`](https://github.com/acdh-oeaw/content-lib/commit/c87c80f2aab08a2a667f0cb34790552397be8021)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - pass current collection to transform
  context

## 0.1.3

### Patch Changes

- [#38](https://github.com/acdh-oeaw/content-lib/pull/38)
  [`bb0e824`](https://github.com/acdh-oeaw/content-lib/commit/bb0e8241189d93af0c1c87bfe571ad0943670cc9)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - distribute union type in transform
  function return type

## 0.1.2

### Patch Changes

- [#32](https://github.com/acdh-oeaw/content-lib/pull/32)
  [`f7ced24`](https://github.com/acdh-oeaw/content-lib/commit/f7ced2401e37ff296806f4e345f56dc4a5fb95f6)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - always save js module as .jsx file

## 0.1.1

### Patch Changes

- [#29](https://github.com/acdh-oeaw/content-lib/pull/29)
  [`fa2cb60`](https://github.com/acdh-oeaw/content-lib/commit/fa2cb60256e481f2643234d5dc86a6034a7f616f)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - ensure generated type names are
  pascalcase

## 0.1.0

### Minor Changes

- [#21](https://github.com/acdh-oeaw/content-lib/pull/21)
  [`cedbb63`](https://github.com/acdh-oeaw/content-lib/commit/cedbb63b926e00c5d8bc5acec97f1da2a293927c)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - provide collections to transform
  context

- [#27](https://github.com/acdh-oeaw/content-lib/pull/27)
  [`12e7246`](https://github.com/acdh-oeaw/content-lib/commit/12e7246fbb070f784a67bf4329c63b0aeb2ac0ef)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - read config from config file

- [#20](https://github.com/acdh-oeaw/content-lib/pull/20)
  [`7246360`](https://github.com/acdh-oeaw/content-lib/commit/7246360c43cef65977d99422ec4b69ef1dcfd0a1)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - only clear output folder before writing
  new output

- [#27](https://github.com/acdh-oeaw/content-lib/pull/27)
  [`12e7246`](https://github.com/acdh-oeaw/content-lib/commit/12e7246fbb070f784a67bf4329c63b0aeb2ac0ef)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - generate .d.ts files per collection and
  replace module import types

### Patch Changes

- [#23](https://github.com/acdh-oeaw/content-lib/pull/23)
  [`2cd95cd`](https://github.com/acdh-oeaw/content-lib/commit/2cd95cd3abba1cd9adc04fbe2e04dce6617bda23)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - ensure directory exists for file
  watcher

## 0.0.2

### Patch Changes

- [#11](https://github.com/acdh-oeaw/content-lib/pull/11)
  [`9c702d6`](https://github.com/acdh-oeaw/content-lib/commit/9c702d671cb8de356e91a6c9951d0dcacb6c0315)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - avoid typechecking generated javascript
  modules by adding `@ts-nocheck` directive

- [#15](https://github.com/acdh-oeaw/content-lib/pull/15)
  [`c4cb4f1`](https://github.com/acdh-oeaw/content-lib/commit/c4cb4f1ceebe5b435039d18951ee3992298dffd2)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - add concurrency to read, transform, and
  write documents

- [#13](https://github.com/acdh-oeaw/content-lib/pull/13)
  [`0663c4c`](https://github.com/acdh-oeaw/content-lib/commit/0663c4c78002dc005b813dd5b4a8aa875d47bd0c)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - sanitize output directory name

- [#10](https://github.com/acdh-oeaw/content-lib/pull/10)
  [`7bc8a5c`](https://github.com/acdh-oeaw/content-lib/commit/7bc8a5c6ff88d07db6ce87aa4d9449f2d2b5b5c3)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - ci: run tests in ci

## 0.0.1

### Patch Changes

- [`1965686`](https://github.com/acdh-oeaw/content-lib/commit/19656868e6d951d288eb883e4fd0294ce3aafbfb)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - publish package
