"use strict";

const fs = require("node:fs");
const path = require("node:path");

const REPO_ROOT = path.resolve(__dirname, "..");
const DEFAULT_JSON_PATH = path.join(REPO_ROOT, "samples", "dataset.json");
const DEFAULT_ASSETS_DIR = path.join(REPO_ROOT, "public", "assets");
const DEFAULT_THUMBS_DIR = path.join(REPO_ROOT, "public", "thumbnails");

const EXPECTED_FIELDS = [
  "exerciseId",
  "name",
  "originalFileName",
  "aliases",
  "pillar",
  "collection",
  "folderName",
  "videoFile",
  "background",
  "aspectRatio",
  "bodyPart",
  "primaryMuscles",
  "secondaryMuscles",
  "hasMuscleHighlight",
  "equipment",
  "difficulty",
  "category",
  "movementPattern",
  "forceType",
  "mechanics",
  "isUnilateral",
  "tags",
  "isActive",
  "description",
  "instructions",
];

const STRING_FIELDS = [
  "exerciseId",
  "name",
  "originalFileName",
  "pillar",
  "collection",
  "folderName",
  "videoFile",
  "bodyPart",
  "difficulty",
  "category",
  "movementPattern",
  "forceType",
  "mechanics",
];

const NULLABLE_STRING_FIELDS = ["background", "aspectRatio"];

const STRING_ARRAY_FIELDS = [
  "aliases",
  "primaryMuscles",
  "secondaryMuscles",
  "equipment",
  "tags",
  "description",
  "instructions",
];

const BOOLEAN_FIELDS = ["hasMuscleHighlight", "isUnilateral", "isActive"];

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateStringArray(record, field, errors, indexLabel, minItems = 0) {
  const val = record[field];
  if (!Array.isArray(val)) {
    errors.push(`${indexLabel}: "${field}" must be an array of strings.`);
    return;
  }
  if (val.length < minItems) {
    errors.push(`${indexLabel}: "${field}" must contain at least ${minItems} item(s).`);
  }
  for (let i = 0; i < val.length; i += 1) {
    if (!isNonEmptyString(val[i])) {
      errors.push(`${indexLabel}: "${field}[${i}]" must be a non-empty string.`);
    }
  }
}

function resolveSafePath(baseDir, relPath) {
  const normalized = String(relPath).replace(/\\/g, "/");
  const resolved = path.resolve(baseDir, normalized);
  const baseResolved = path.resolve(baseDir);
  if (!resolved.startsWith(baseResolved + path.sep) && resolved !== baseResolved) {
    return null;
  }
  return resolved;
}

function validateJsonDataset(options = {}) {
  const jsonPath = options.jsonPath || DEFAULT_JSON_PATH;
  const assetsDir = options.assetsDir || DEFAULT_ASSETS_DIR;
  const thumbsDir = options.thumbsDir || DEFAULT_THUMBS_DIR;

  const errors = [];
  const warnings = [];
  let records = [];

  // 1. Parse JSON syntax (read-only)
  let raw;
  try {
    raw = fs.readFileSync(jsonPath, "utf8");
  } catch (err) {
    errors.push(`Unable to read JSON file at ${jsonPath}: ${err.message}`);
    return { ok: false, records, errors, warnings, collectionCounts: {} };
  }

  try {
    records = JSON.parse(raw);
  } catch (err) {
    errors.push(`Invalid JSON syntax in ${path.relative(REPO_ROOT, jsonPath)}: ${err.message}`);
    return { ok: false, records: [], errors, warnings, collectionCounts: {} };
  }

  if (!Array.isArray(records) || records.length === 0) {
    errors.push("Dataset JSON root must be a non-empty array of exercise records.");
    return { ok: false, records: [], errors, warnings, collectionCounts: {} };
  }

  const seenIds = new Map();
  const seenNames = new Map();
  const collectionFolders = new Map();
  const collectionCounts = {};

  records.forEach((record, index) => {
    const label = `Record #${index + 1}${record && record.exerciseId ? ` (${record.exerciseId})` : ""}`;

    if (!record || typeof record !== "object" || Array.isArray(record)) {
      errors.push(`${label}: must be a JSON object.`);
      return;
    }

    const keys = Object.keys(record);
    const missingKeys = EXPECTED_FIELDS.filter((f) => !Object.prototype.hasOwnProperty.call(record, f));
    const extraKeys = keys.filter((k) => !EXPECTED_FIELDS.includes(k));
    if (missingKeys.length) {
      errors.push(`${label}: missing required field(s): ${missingKeys.join(", ")}`);
    }
    if (extraKeys.length) {
      errors.push(`${label}: unexpected extra field(s): ${extraKeys.join(", ")}`);
    }
    if (
      missingKeys.length === 0 &&
      extraKeys.length === 0 &&
      EXPECTED_FIELDS.some((f, i) => keys[i] !== f)
    ) {
      warnings.push(`${label}: field order differs from canonical 25-field schema order.`);
    }

    for (const field of STRING_FIELDS) {
      if (!isNonEmptyString(record[field])) {
        errors.push(`${label}: "${field}" must be a non-empty string.`);
      }
    }

    for (const field of NULLABLE_STRING_FIELDS) {
      const val = record[field];
      if (val !== null && !isNonEmptyString(val)) {
        errors.push(`${label}: "${field}" must be a non-empty string or null.`);
      }
    }

    if (typeof record.aspectRatio === "string" && !/^\d+:\d+$/.test(record.aspectRatio)) {
      errors.push(`${label}: "aspectRatio" ("${record.aspectRatio}") must match "<width>:<height>" (e.g. "1:1").`);
    }

    for (const field of STRING_ARRAY_FIELDS) {
      const minItems = field === "primaryMuscles" ? 1 : 0;
      validateStringArray(record, field, errors, label, minItems);
    }

    for (const field of BOOLEAN_FIELDS) {
      if (typeof record[field] !== "boolean") {
        errors.push(`${label}: "${field}" must be a boolean.`);
      }
    }

    // Duplicate ID check
    if (isNonEmptyString(record.exerciseId)) {
      if (seenIds.has(record.exerciseId)) {
        errors.push(`${label}: duplicate exerciseId "${record.exerciseId}" (first seen at record #${seenIds.get(record.exerciseId)}).`);
      } else {
        seenIds.set(record.exerciseId, index + 1);
      }
    }

    // Duplicate name check (case-insensitive)
    if (isNonEmptyString(record.name)) {
      const normName = record.name.trim().toLowerCase();
      if (seenNames.has(normName)) {
        errors.push(`${label}: duplicate exercise name "${record.name}" (first seen at record #${seenNames.get(normName)}).`);
      } else {
        seenNames.set(normName, index + 1);
      }
    }

    // Collection & folder consistency
    if (isNonEmptyString(record.collection)) {
      collectionCounts[record.collection] = (collectionCounts[record.collection] || 0) + 1;
      if (isNonEmptyString(record.folderName)) {
        const prevFolder = collectionFolders.get(record.collection);
        if (prevFolder && prevFolder !== record.folderName) {
          errors.push(`${label}: collection "${record.collection}" maps to conflicting folderName "${record.folderName}" (expected "${prevFolder}").`);
        } else {
          collectionFolders.set(record.collection, record.folderName);
        }
      }
    }

    // Video reference & asset existence
    if (isNonEmptyString(record.videoFile)) {
      if (isNonEmptyString(record.folderName) && !record.videoFile.startsWith(`${record.folderName}/`)) {
        errors.push(`${label}: videoFile "${record.videoFile}" does not start with folderName "${record.folderName}/".`);
      }
      if (!/\.mp4$/i.test(record.videoFile)) {
        errors.push(`${label}: videoFile "${record.videoFile}" must reference an .mp4 file.`);
      }

      const resolvedVideo = resolveSafePath(assetsDir, record.videoFile);
      if (!resolvedVideo) {
        errors.push(`${label}: invalid traversal in videoFile "${record.videoFile}".`);
      } else if (!fs.existsSync(resolvedVideo) || !fs.statSync(resolvedVideo).isFile()) {
        errors.push(`${label}: missing MP4 asset at ${path.relative(REPO_ROOT, resolvedVideo)}.`);
      }

      const thumbRel = record.videoFile.replace(/\.mp4$/i, ".jpg");
      const resolvedThumb = resolveSafePath(thumbsDir, thumbRel);
      if (!resolvedThumb) {
        errors.push(`${label}: invalid traversal in derived thumbnail path "${thumbRel}".`);
      } else if (!fs.existsSync(resolvedThumb) || !fs.statSync(resolvedThumb).isFile()) {
        errors.push(`${label}: missing thumbnail asset at ${path.relative(REPO_ROOT, resolvedThumb)}.`);
      }
    }
  });

  return {
    ok: errors.length === 0,
    records,
    errors,
    warnings,
    collectionCounts,
    collectionFolders: Object.fromEntries(collectionFolders),
  };
}

if (require.main === module) {
  const result = validateJsonDataset();
  console.log("=== Workout Motions JSON Validation ===");
  console.log(`File: samples/dataset.json`);
  console.log(`Records checked: ${result.records.length}`);
  console.log(`Collections: ${Object.keys(result.collectionCounts).length}`);
  for (const [col, count] of Object.entries(result.collectionCounts)) {
    console.log(`  - ${col}: ${count}`);
  }
  if (result.warnings.length) {
    console.log(`\nWarnings (${result.warnings.length}):`);
    result.warnings.forEach((w) => console.log(`  [WARN] ${w}`));
  }
  if (result.errors.length) {
    console.error(`\nErrors (${result.errors.length}):`);
    result.errors.forEach((e) => console.error(`  [ERR] ${e}`));
    process.exitCode = 1;
  } else {
    console.log("\nResult: PASS (0 errors)");
  }
}

module.exports = {
  EXPECTED_FIELDS,
  STRING_ARRAY_FIELDS,
  BOOLEAN_FIELDS,
  NULLABLE_STRING_FIELDS,
  validateJsonDataset,
};
