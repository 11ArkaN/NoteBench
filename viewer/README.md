# NoteBench Viewer

This app is for local inspection of benchmark runs, including per-run outputs and judge details.

## Local Development

```bash
npm run dev
```

## Data Handling

- Keep viewer data local under `viewer/public/data/`.
- Do not commit prompt text, raw outputs, or judge reasoning.
- The app no longer exposes the generation prompt in the UI.
