import { escapeHtml } from "./dataset-utils.js";

function renderFieldItem(label, value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) {
    if (value.length === 0) return "";
    return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value.join(", "))}</dd></div>`;
  }
  const str = String(value).trim();
  if (!str) return "";
  return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(str)}</dd></div>`;
}

/**
 * Renders the synchronized exercise detail panel directly from a single JSON record.
 * Automatically hides optional fields when null or empty.
 */
export function renderExerciseDetail({
  emptyEl,
  contentEl,
  exercise,
  mediaLoader,
}) {
  if (!exercise) {
    mediaLoader.releaseActiveVideo();
    contentEl.hidden = true;
    contentEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  contentEl.hidden = false;
  contentEl.innerHTML = "";

  const header = document.createElement("header");
  header.className = "detail-header";
  header.innerHTML = `
    <p class="detail-id">${escapeHtml(exercise.collection)} · ${escapeHtml(exercise.exerciseId)}</p>
    <h3 id="detail-exercise-name" class="detail-title">${escapeHtml(exercise.name)}</h3>
    ${
      exercise.aliases?.length
        ? `<p class="detail-aliases">Also known as: ${escapeHtml(exercise.aliases.join(" · "))}</p>`
        : ""
    }
  `;
  contentEl.appendChild(header);

  // Lazy-mounted, single-playback video preview
  mediaLoader.attachDetailVideo({
    containerEl: contentEl,
    exercise,
  });

  if (exercise.description?.length) {
    const descSection = document.createElement("section");
    descSection.className = "detail-section";
    descSection.innerHTML = `
      <h4>Description</h4>
      <p>${escapeHtml(exercise.description.join(" "))}</p>
    `;
    contentEl.appendChild(descSection);
  }

  const metadataItems = [
    renderFieldItem("Exercise ID", exercise.exerciseId),
    renderFieldItem("Original Filename", exercise.originalFileName),
    renderFieldItem("Pillar", exercise.pillar),
    renderFieldItem("Collection", exercise.collection),
    renderFieldItem("Folder Name", exercise.folderName),
    renderFieldItem("Body Part", exercise.bodyPart),
    renderFieldItem("Primary Muscles", exercise.primaryMuscles),
    renderFieldItem("Secondary Muscles", exercise.secondaryMuscles),
    renderFieldItem("Equipment", exercise.equipment),
    renderFieldItem("Difficulty", exercise.difficulty),
    renderFieldItem("Category", exercise.category),
    renderFieldItem("Movement Pattern", exercise.movementPattern),
    renderFieldItem("Force Type", exercise.forceType),
    renderFieldItem("Mechanics", exercise.mechanics),
    renderFieldItem("Unilateral", exercise.isUnilateral ? "Yes" : "No"),
    renderFieldItem("Background", exercise.background),
    renderFieldItem("Aspect Ratio", exercise.aspectRatio),
    renderFieldItem(
      "Muscle Highlight",
      exercise.hasMuscleHighlight ? "Available" : "Not included"
    ),
  ]
    .filter(Boolean)
    .join("");

  const metaSection = document.createElement("section");
  metaSection.className = "detail-section";
  metaSection.innerHTML = `
    <h4>Exercise Metadata</h4>
    <dl class="detail-dl">${metadataItems}</dl>
  `;
  contentEl.appendChild(metaSection);

  if (exercise.instructions?.length) {
    const stepsHtml = exercise.instructions
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
    const instrSection = document.createElement("section");
    instrSection.className = "detail-section";
    instrSection.innerHTML = `
      <h4>Instructions</h4>
      <ol class="detail-instructions">${stepsHtml}</ol>
    `;
    contentEl.appendChild(instrSection);
  }
}
