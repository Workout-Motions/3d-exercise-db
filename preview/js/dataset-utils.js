/**
 * Dataset and path utilities for the static Workout Motions showcase.
 * Handles GitHub Pages project subdirectory paths and local static servers cleanly.
 */

export const COLLECTION_DEFINITIONS = [
  {
    collection: "Dark Mode Gym",
    catalogLabel: "Dark Background",
    collectionType: "Gym & Strength · Dark Background",
    description:
      "Studio 3D strength and gym exercises rendered on a dark-charcoal background for dark-themed interfaces.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
  {
    collection: "Male Grey Gym",
    catalogLabel: "White Background",
    collectionType: "Gym & Strength · White Background",
    description:
      "Gym and strength animations featuring a neutral 3D character on a clean white background.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
  {
    collection: "Male Red Vertical Gym",
    catalogLabel: "Male Character",
    collectionType: "Gym & Strength · Male Character",
    description:
      "Gym and cable strength training exercises featuring a male 3D character in vertical framing.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
  {
    collection: "Home Female 400",
    catalogLabel: "Female Character",
    collectionType: "Home & Bodyweight · Female Character",
    description:
      "Home and bodyweight exercises featuring a female 3D character on a clean white background.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
  {
    collection: "Office Workouts",
    catalogLabel: "Office",
    collectionType: "Workplace Mobility · Office",
    description:
      "Seated desk mobility and posture-relief exercises designed for workplace wellness routines.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
  {
    collection: "Face Yoga",
    catalogLabel: "Face",
    collectionType: "Facial Fitness · Face",
    description:
      "Focused facial resistance and isometric face yoga exercises on a white background.",
    videoFormat: "MP4",
    datasetFormats: "JSON & CSV",
  },
];

export function resolveRepoBasePath(pathname = window.location.pathname) {
  const stripped = pathname.replace(/\/preview(?:\/index\.html)?\/?$/, "");
  return stripped === "/" ? "" : stripped;
}

export function getDatasetUrl() {
  return `${resolveRepoBasePath()}/samples/dataset.json`;
}

export function getDocsUrl() {
  return `${resolveRepoBasePath()}/docs/GETTING_STARTED.md`;
}

export function getVideoUrl(videoFile) {
  const cleanPath = String(videoFile || "").replace(/^\/+/, "");
  return `${resolveRepoBasePath()}/public/assets/${cleanPath}`;
}

export function getThumbnailUrl(videoFile) {
  const cleanPath = String(videoFile || "")
    .replace(/^\/+/, "")
    .replace(/\.mp4$/i, ".jpg");
  return `${resolveRepoBasePath()}/public/thumbnails/${cleanPath}`;
}

export async function loadDataset() {
  const url = getDatasetUrl();
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Failed to load dataset (${response.status} ${response.statusText}) from ${url}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid dataset format: expected a JSON array of exercises.");
  }
  return data;
}

export function getExercisesForCollection(exercises, collectionName) {
  return exercises.filter((exercise) => exercise.collection === collectionName);
}

export function getCollectionDefinition(collectionName) {
  return COLLECTION_DEFINITIONS.find((item) => item.collection === collectionName) || null;
}

export function computeCollectionSummaries(exercises) {
  return COLLECTION_DEFINITIONS.map((def) => {
    const matches = getExercisesForCollection(exercises, def.collection);
    return {
      ...def,
      exerciseCount: matches.length,
    };
  });
}

export function formatExerciseTitle(name) {
  return String(name || "").trim();
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
