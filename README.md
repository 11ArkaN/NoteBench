# NoteBench

Benchmarking AI models on generating comprehensive lecture notes. Tests models for **output laziness** — the tendency to produce shorter outputs than explicitly requested — across multiple runs with independent AI judges.

**Live results:** [notebench.vercel.app](https://notebench.vercel.app)

## Architecture

```
cli/      — CLI tool for running benchmarks and AI judge evaluations
web/      — Public-facing results site (Next.js, deployed on Vercel)
viewer/   — Local-only full-results viewer for private inspection
```

## Setup

```bash
npm install
```

### CLI Configuration

```bash
cd cli
copy prompt-config.example.json prompt-config.local.json
```

Create a `.env` file in `cli/` using `.env.example` as a template and add your API keys.

`prompt-config.local.json` and `.env` are git-ignored — keep proprietary prompts and keys local.

## Usage

```bash
# Start the web UI
npm run dev

# Run the CLI benchmarking tool
npm run dev:cli

# Run both simultaneously
npm run dev:all
```

### CLI Workflow

1. **Create a benchmark** — name your evaluation session
2. **Add model outputs** — paste 5 runs per model (tokenized automatically)
3. **Run judges** — two independent AI judges score each output
4. **Export** — generate a sanitized JSON summary (no prompts, raw outputs, or judge reasoning)
5. **Copy export** to `web/public/data/` to update the public site

## Build

```bash
npm run build          # Build everything
npm run build:cli      # CLI only
npm run build:web      # Web only
```

## How Scoring Works

Each model output is scored on 5 criteria by two independent AI judges, averaged across 5 runs:

| Criterion | Description |
|-----------|-------------|
| **Length** | Token-based score: `(tokens / 25,000) × 100`, capped at 100 |
| **Quality** | Depth of explanation, understandable without prior knowledge |
| **Formatting** | Proper use of headers, structure, bold/italic |
| **LaTeX** | Correct mathematical formula syntax |
| **List Penalty** | Fewer unnecessary bullet lists = higher score |

Models are also compared **head-to-head** in pairwise matchups.

## License

[MIT](LICENSE)
