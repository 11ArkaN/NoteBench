# NoteBench

AI Model Benchmarking for Lecture Note Generation

## Project Structure

This is an **npm workspaces monorepo** containing:

- **`cli/`** - Command-line tool for running benchmarks
- **`web/`** - Next.js website for visualizing results

## Quick Start

### First Time Setup

```bash
# Install all dependencies for both projects
npm install
```

### Development

```bash
# Run web app only (default)
npm run dev

# Run CLI tool
npm run dev:cli

# Run both simultaneously
npm run dev:all
```

### Building

```bash
# Build both projects
npm run build

# Build CLI only
npm run build:cli

# Build web only
npm run build:web
```

## Working with Individual Projects

You can still work with each project individually:

```bash
# CLI commands
cd cli
npm run dev
npm run build

# Web commands
cd web
npm run dev
npm run build
```

## Benefits of Monorepo Structure

- ✅ Shared dependencies (smaller disk usage)
- ✅ Single `npm install` at root
- ✅ Coordinated versioning
- ✅ Easier to share types between CLI and web
