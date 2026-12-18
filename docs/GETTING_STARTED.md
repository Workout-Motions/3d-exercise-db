# Getting Started

This guide walks you through inspecting the Workout Motions public sample dataset, validating the schema locally, and running the static interactive collection showcase.

## Prerequisites

- **Node.js** (v18 or later recommended) for running the zero-dependency validation and statistics scripts.
- Any static HTTP server (such as `npx serve` or VS Code Live Server) if you want to preview the interactive showcase locally in a browser.

## Repository Layout

| Path | Purpose |
| --- | --- |
| `samples/dataset.json` | Approved public sample dataset in JSON format (6 verified records) |
| `samples/dataset.csv` | Matching tabular CSV sample dataset (6 verified records) |
| `schemas/exercise.schema.json` | Formal JSON Schema (Draft 2020-12) for the 25-field exercise record |
| `public/assets/` | Approved sample MP4 exercise animations grouped by collection folder |
| `public/thumbnails/` | Matching JPEG poster thumbnails extracted from the sample MP4 videos |
| `scripts/` | Read-only validation and statistics scripts |
| `preview/` | Static interactive collection showcase designed for GitHub Pages |
| `docs/` | Schema, taxonomy, collection, validation, and licensing documentation |

## 1. Validate the Sample Dataset

Run the full read-only validation suite from the `workout-motions-free-exercise-dataset` root directory:

```bash
node scripts/validate-dataset.js
```

You can also run individual checks:

```bash
node scripts/validate-json.js
node scripts/validate-csv.js
node scripts/generate-statistics.js
```

## 2. Inspect the Interactive Showcase Locally

Because `preview/` loads `../samples/dataset.json` via `fetch()`, serve the **repository root** over HTTP (not `file://`):

```bash
npx serve .
```

Then open `http://localhost:3000/preview/` in your browser.

> Note: Serving from the repository root mirrors how GitHub Pages serves `https://workoutmotionsofficial.github.io/workout-motions-free-exercise-dataset/preview/`.

## 3. Integrate Into Your Project

- Read [JSON Schema](./JSON_SCHEMA.md) and [CSV Schema](./CSV_SCHEMA.md) to map all 25 fields cleanly.
- Treat `videoFile` as the authoritative relative path to each MP4 file under your media root (`public/assets/` in this public sample).
- Read `collection` and `pillar` dynamically from the dataset rather than hardcoding static lists.

## Next Steps

- [Dataset Overview](./DATASET_OVERVIEW.md)
- [Collections](./COLLECTIONS.md)
- [Data Validation](./DATA_VALIDATION.md)
- [Licensing (Draft)](./LICENSING.md)
