# Data Validation

This repository includes strictly **read-only** Node.js validation scripts in `scripts/` that audit dataset syntax, schema conformance, asset references, and JSON/CSV parity without ever mutating source files.

## Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `scripts/validate-json.js` | `node scripts/validate-json.js` | Validates JSON syntax, exact 25-field structure, field types, duplicate IDs/names, folder/path consistency, and missing media assets. |
| `scripts/validate-csv.js` | `node scripts/validate-csv.js` | Validates RFC 4180 CSV syntax, 25-column header order, row column counts, JSON-array cell parsing, booleans, and nullables. |
| `scripts/validate-dataset.js` | `node scripts/validate-dataset.js` | Runs JSON validation, CSV validation, cross-format JSON/CSV record equivalence, collection membership checks, and generates a consolidated report. |
| `scripts/generate-statistics.js` | `node scripts/generate-statistics.js` | Computes verified counts by collection, pillar, category, body part, difficulty, equipment, and movement pattern. |

## What Is Checked

1. **JSON Syntax & Schema Conformance**
   - Valid UTF-8 JSON array.
   - Exact 25 expected fields present on every record with no unexpected keys.
   - Strict type validation (`string`, `string | null`, `string[]`, `boolean`).
2. **Uniqueness & Integrity**
   - No duplicate `exerciseId` values.
   - No duplicate `name` values (case-insensitive check reported).
   - No empty required strings or empty `primaryMuscles` / `instructions` arrays.
3. **Asset & Reference Verification**
   - `videoFile` starts with `folderName + "/"` and ends with `.mp4`.
   - Corresponding MP4 file exists in `public/assets/<videoFile>`.
   - Corresponding JPEG thumbnail exists in `public/thumbnails/<videoFile:.mp4 -> .jpg>`.
4. **JSON ↔ CSV Parity**
   - Identical record count and ordering (or ID-matched records).
   - Exact field-by-field value match after parsing CSV array cells, Title-Case booleans, and empty-string nullables.
5. **Collection Consistency**
   - Consistent 1-to-1 mapping between `collection` and `folderName` within the verified dataset.
   - Accurate per-collection exercise counts.

## Read-Only Guarantee

All scripts open files in read-only mode (`fs.readFile` / `fs.stat`) and never write, reformat, or auto-repair `samples/dataset.json` or `samples/dataset.csv`. If any check fails, the script prints clear diagnostics and exits with a non-zero status code (`1`).
