"use strict";

const fs = require("node:fs");
const path = require("node:path");

const REPO_ROOT = path.resolve(__dirname, "..");
const DEFAULT_JSON_PATH = path.join(REPO_ROOT, "samples", "dataset.json");
const DEFAULT_ASSETS_DIR = path.join(REPO_ROOT, "public", "assets");
const DEFAULT_THUMBS_DIR = path.join(REPO_ROOT, "public", "thumbnails");

function countBy(records, selector) {
  const counts = {};
  for (const record of records) {
    const values = selector(record);
    const list = Array.isArray(values) ? values : [values];
    for (const val of list) {
      const key = val === null ? "(null)" : String(val);
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  return counts;
}

function generateStatistics(options = {}) {
  const jsonPath = options.jsonPath || DEFAULT_JSON_PATH;
  const assetsDir = options.assetsDir || DEFAULT_ASSETS_DIR;
  const thumbsDir = options.thumbsDir || DEFAULT_THUMBS_DIR;

  const records = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  let totalVideoBytes = 0;
  let totalThumbBytes = 0;

  for (const record of records) {
    const videoPath = path.join(assetsDir, record.videoFile);
    const thumbPath = path.join(thumbsDir, record.videoFile.replace(/\.mp4$/i, ".jpg"));
    if (fs.existsSync(videoPath)) totalVideoBytes += fs.statSync(videoPath).size;
    if (fs.existsSync(thumbPath)) totalThumbBytes += fs.statSync(thumbPath).size;
  }

  return {
    totalRecords: records.length,
    activeRecords: records.filter((r) => r.isActive).length,
    unilateralRecords: records.filter((r) => r.isUnilateral).length,
    muscleHighlightRecords: records.filter((r) => r.hasMuscleHighlight).length,
    byCollection: countBy(records, (r) => r.collection),
    byPillar: countBy(records, (r) => r.pillar),
    byBodyPart: countBy(records, (r) => r.bodyPart),
    byCategory: countBy(records, (r) => r.category),
    byDifficulty: countBy(records, (r) => r.difficulty),
    byMovementPattern: countBy(records, (r) => r.movementPattern),
    byForceType: countBy(records, (r) => r.forceType),
    byMechanics: countBy(records, (r) => r.mechanics),
    byEquipment: countBy(records, (r) => r.equipment),
    byPrimaryMuscle: countBy(records, (r) => r.primaryMuscles),
    totalVideoBytes,
    totalThumbBytes,
  };
}

if (require.main === module) {
  const stats = generateStatistics();
  const formatCounts = (obj) =>
    Object.entries(obj)
      .map(([k, v]) => `  - ${k}: ${v}`)
      .join("\n");

  console.log("=== Workout Motions Dataset Statistics ===");
  console.log(`Total Records: ${stats.totalRecords}`);
  console.log(`Active Records: ${stats.activeRecords}`);
  console.log(`Unilateral Movements: ${stats.unilateralRecords}`);
  console.log(`Has Muscle Highlight: ${stats.muscleHighlightRecords}`);
  console.log(`Approved MP4 Assets Size: ${(stats.totalVideoBytes / 1024 / 1024).toFixed(2)} MiB`);
  console.log(`Approved Thumbnails Size: ${(stats.totalThumbBytes / 1024).toFixed(1)} KiB`);
  console.log("\nBy Collection:\n" + formatCounts(stats.byCollection));
  console.log("\nBy Pillar:\n" + formatCounts(stats.byPillar));
  console.log("\nBy Body Part:\n" + formatCounts(stats.byBodyPart));
  console.log("\nBy Category:\n" + formatCounts(stats.byCategory));
  console.log("\nBy Difficulty:\n" + formatCounts(stats.byDifficulty));
  console.log("\nBy Movement Pattern:\n" + formatCounts(stats.byMovementPattern));
  console.log("\nBy Equipment:\n" + formatCounts(stats.byEquipment));
  console.log("\nBy Primary Muscle:\n" + formatCounts(stats.byPrimaryMuscle));
}

module.exports = { generateStatistics };
