"use strict";

const path = require("node:path");
const { EXPECTED_FIELDS, validateJsonDataset } = require("./validate-json");
const { validateCsvDataset } = require("./validate-csv");

function validateFullDataset(options = {}) {
  const jsonResult = validateJsonDataset(options);
  const csvResult = validateCsvDataset(options);
  const parityErrors = [];

  if (jsonResult.records.length !== csvResult.records.length) {
    parityErrors.push(
      `Record count mismatch: JSON has ${jsonResult.records.length} record(s), CSV has ${csvResult.records.length} record(s).`
    );
  }

  const csvById = new Map(csvResult.records.map((r) => [r.exerciseId, r]));
  const jsonById = new Map(jsonResult.records.map((r) => [r.exerciseId, r]));

  for (const jsonRecord of jsonResult.records) {
    const csvRecord = csvById.get(jsonRecord.exerciseId);
    if (!csvRecord) {
      parityErrors.push(`Exercise "${jsonRecord.exerciseId}" exists in JSON but is missing from CSV.`);
      continue;
    }
    for (const field of EXPECTED_FIELDS) {
      const a = JSON.stringify(jsonRecord[field]);
      const b = JSON.stringify(csvRecord[field]);
      if (a !== b) {
        parityErrors.push(
          `JSON/CSV mismatch for ${jsonRecord.exerciseId} field "${field}": JSON=${a} vs CSV=${b}`
        );
      }
    }
  }

  for (const csvRecord of csvResult.records) {
    if (!jsonById.has(csvRecord.exerciseId)) {
      parityErrors.push(`Exercise "${csvRecord.exerciseId}" exists in CSV but is missing from JSON.`);
    }
  }

  const allErrors = [
    ...jsonResult.errors.map((e) => `[JSON] ${e}`),
    ...csvResult.errors.map((e) => `[CSV] ${e}`),
    ...parityErrors.map((e) => `[PARITY] ${e}`),
  ];

  return {
    ok: allErrors.length === 0,
    jsonResult,
    csvResult,
    parityErrors,
    allErrors,
  };
}

if (require.main === module) {
  const report = validateFullDataset();
  console.log("====================================================");
  console.log("WORKOUT MOTIONS DATASET VALIDATION REPORT (READ-ONLY)");
  console.log("====================================================");
  console.log(`JSON file: ${path.normalize("samples/dataset.json")} (${report.jsonResult.records.length} records)`);
  console.log(`CSV file:  ${path.normalize("samples/dataset.csv")} (${report.csvResult.records.length} records)`);
  console.log(`Fields verified: ${EXPECTED_FIELDS.length}`);
  console.log("\nCollection Counts (computed dynamically from dataset):");
  for (const [collection, count] of Object.entries(report.jsonResult.collectionCounts)) {
    const folder = report.jsonResult.collectionFolders[collection];
    console.log(`  - ${collection} (${folder}): ${count}`);
  }

  if (report.jsonResult.warnings.length) {
    console.log(`\nWarnings (${report.jsonResult.warnings.length}):`);
    report.jsonResult.warnings.forEach((w) => console.log(`  [WARN] ${w}`));
  }

  if (report.allErrors.length) {
    console.error(`\nValidation FAILED with ${report.allErrors.length} error(s):`);
    report.allErrors.forEach((err) => console.error(`  ${err}`));
    process.exitCode = 1;
  } else {
    console.log("\nChecks Verified:");
    console.log("  [OK] JSON syntax & 25-field schema");
    console.log("  [OK] CSV syntax & 25-column header/type encoding");
    console.log("  [OK] Unique exerciseId & exercise name values");
    console.log("  [OK] MP4 asset references & JPEG thumbnail existence");
    console.log("  [OK] 100% JSON <-> CSV record & field parity");
    console.log("  [OK] Collection-to-folder membership consistency");
    console.log("\nOverall Status: PASS (0 errors)");
  }
}

module.exports = { validateFullDataset };
