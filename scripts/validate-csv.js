"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {
  EXPECTED_FIELDS,
  STRING_ARRAY_FIELDS,
  BOOLEAN_FIELDS,
  NULLABLE_STRING_FIELDS,
} = require("./validate-json");

const REPO_ROOT = path.resolve(__dirname, "..");
const DEFAULT_CSV_PATH = path.join(REPO_ROOT, "samples", "dataset.csv");

function parseCsv(source) {
  const text = source.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell.length === 0) {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell);
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (quoted) {
    throw new Error("CSV contains an unterminated quoted field.");
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some((v) => v !== "")) rows.push(row);
  }
  return rows;
}

function parseCsvRowToRecord(header, row, rowNumber) {
  const record = {};
  const rowErrors = [];

  for (let i = 0; i < header.length; i += 1) {
    const field = header[i];
    const rawValue = row[i];

    if (STRING_ARRAY_FIELDS.includes(field)) {
      try {
        const parsed = JSON.parse(rawValue);
        if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== "string")) {
          rowErrors.push(`Row ${rowNumber}: "${field}" must parse to a JSON array of strings.`);
        }
        record[field] = parsed;
      } catch (err) {
        rowErrors.push(`Row ${rowNumber}: failed to parse JSON array in "${field}": ${err.message}`);
      }
    } else if (BOOLEAN_FIELDS.includes(field)) {
      const normalized = rawValue.trim().toLowerCase();
      if (normalized !== "true" && normalized !== "false") {
        rowErrors.push(`Row ${rowNumber}: invalid boolean "${rawValue}" in "${field}".`);
      }
      record[field] = normalized === "true";
    } else if (NULLABLE_STRING_FIELDS.includes(field)) {
      record[field] = rawValue === "" ? null : rawValue;
    } else {
      if (rawValue.trim().length === 0) {
        rowErrors.push(`Row ${rowNumber}: required field "${field}" is empty.`);
      }
      record[field] = rawValue;
    }
  }

  return { record, rowErrors };
}

function validateCsvDataset(options = {}) {
  const csvPath = options.csvPath || DEFAULT_CSV_PATH;
  const errors = [];
  const records = [];

  let raw;
  try {
    raw = fs.readFileSync(csvPath, "utf8");
  } catch (err) {
    errors.push(`Unable to read CSV file at ${csvPath}: ${err.message}`);
    return { ok: false, records, errors };
  }

  let rows;
  try {
    rows = parseCsv(raw);
  } catch (err) {
    errors.push(`Invalid CSV syntax in ${path.relative(REPO_ROOT, csvPath)}: ${err.message}`);
    return { ok: false, records, errors };
  }

  if (rows.length < 2) {
    errors.push("CSV must contain a header row and at least one data row.");
    return { ok: false, records, errors };
  }

  const header = rows[0];
  if (
    header.length !== EXPECTED_FIELDS.length ||
    EXPECTED_FIELDS.some((field, idx) => header[idx] !== field)
  ) {
    errors.push(
      `CSV header does not match the expected 25-column order (${EXPECTED_FIELDS.join(",")}).`
    );
    return { ok: false, records, errors };
  }

  const seenIds = new Set();
  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    const rowNumber = r + 1;
    if (row.length !== EXPECTED_FIELDS.length) {
      errors.push(`Row ${rowNumber}: expected ${EXPECTED_FIELDS.length} columns, found ${row.length}.`);
      continue;
    }
    const { record, rowErrors } = parseCsvRowToRecord(header, row, rowNumber);
    errors.push(...rowErrors);
    if (record.exerciseId) {
      if (seenIds.has(record.exerciseId)) {
        errors.push(`Row ${rowNumber}: duplicate exerciseId "${record.exerciseId}".`);
      }
      seenIds.add(record.exerciseId);
    }
    records.push(record);
  }

  return { ok: errors.length === 0, records, errors };
}

if (require.main === module) {
  const result = validateCsvDataset();
  console.log("=== Workout Motions CSV Validation ===");
  console.log("File: samples/dataset.csv");
  console.log(`Rows checked: ${result.records.length}`);
  if (result.errors.length) {
    console.error(`\nErrors (${result.errors.length}):`);
    result.errors.forEach((e) => console.error(`  [ERR] ${e}`));
    process.exitCode = 1;
  } else {
    console.log("Result: PASS (0 errors)");
  }
}

module.exports = {
  parseCsv,
  parseCsvRowToRecord,
  validateCsvDataset,
};
