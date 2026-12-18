# Contributing to Workout Motions `workout-motions-free-exercise-dataset`

Thank you for helping improve the Workout Motions public dataset documentation, schema definitions, validation tooling, and static preview showcase.

## Contribution Principles

1. **Preserve the Verified Schema:** Do not alter field names, types, array structures, `exerciseId` values, or collection assignments in `samples/dataset.json` or `samples/dataset.csv` without verified upstream dataset updates.
2. **Read-Only Validation:** Validation scripts in `scripts/` must remain strictly read-only. Never write scripts that silently mutate or auto-rewrite source dataset files.
3. **No Private Assets or Credentials:** Never commit full commercial video collections, private customer ZIP packages, R2 URLs, API keys, or environment files.
4. **No Unrequested Scope Expansion:** Keep `preview/` 100% static (local JSON + approved local assets, no backend, no database, no API endpoints, and no search bar/filter directory).

## Local Setup & Validation

Run all validation checks with Node.js (v18+ recommended, zero external dependencies required):

```bash
node scripts/validate-json.js
node scripts/validate-csv.js
node scripts/validate-dataset.js
node scripts/generate-statistics.js
```

## Pull Request Checklist

- Confirm `node scripts/validate-dataset.js` exits with code `0`.
- Verify any changes in `docs/` match the actual fields in `schemas/exercise.schema.json` and `samples/dataset.json`.
- Test `preview/` over a local static HTTP server using relative paths compatible with GitHub Pages subdirectory hosting.
- Use `.github/PULL_REQUEST_TEMPLATE.md` when submitting your PR.

## Contact

Questions or dataset feedback? Reach us at [support@workoutmotions.com](mailto:support@workoutmotions.com).
