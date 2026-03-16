# NoteBench

NoteBench is a monorepo for benchmarking long-form AI note generation and publishing summary results on the web.

## Workspaces

- `cli/` runs local benchmarks and judge workflows.
- `web/` renders a public-facing summary site from sanitized JSON exports.
- `viewer/` is a local full-results viewer for private inspection.

## Setup

```bash
npm install
```

For CLI judging, create a local prompt file before running judges:

```bash
cd cli
copy prompt-config.example.json prompt-config.local.json
```

`prompt-config.local.json` is ignored by git. Keep proprietary prompts and benchmark artifacts local.

## Development

```bash
npm run dev
npm run dev:cli
npm run dev:all
```

## Build

```bash
npm run build
npm run build:cli
npm run build:web
```

## Release Hygiene

- Generated benchmark data in `cli/benchmarks/` is ignored and should not be committed.
- Public web data under `web/public/data/` and local viewer data under `viewer/public/data/` are ignored by default.
- The CLI's website export is summary-only and strips prompt text, raw model outputs, and judge reasoning.
