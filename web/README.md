# NoteBench Web

This app renders public benchmark summaries from JSON files placed in `web/public/data/`.

## Local Development

```bash
npm run dev
```

## Data Handling

- Copy only sanitized summary exports from the CLI into `web/public/data/`.
- Do not commit raw benchmark outputs, prompts, or judge reasoning.
- The app shows an empty state when no summary JSON is present.
