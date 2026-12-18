import { escapeHtml } from "./dataset-utils.js";

/**
 * Renders up to six exercise cards per page with smooth sliding transitions
 * and synchronized selection highlighting.
 */
export function renderExerciseGallery({
  gridEl,
  exercises,
  selectedExerciseId,
  mediaLoader,
  transitionDirection = null,
  onSelectExercise,
}) {
  const applyRender = () => {
    gridEl.innerHTML = "";

    if (!exercises.length) {
      const empty = document.createElement("div");
      empty.className = "detail-empty";
      empty.textContent = "No exercises are available in this collection.";
      gridEl.appendChild(empty);
      return;
    }

    for (const exercise of exercises) {
      const isSelected = exercise.exerciseId === selectedExerciseId;
      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = `exercise-card${isSelected ? " is-selected" : ""}`;
      cardBtn.setAttribute("role", "listitem");
      cardBtn.setAttribute("aria-pressed", String(isSelected));
      cardBtn.dataset.exerciseId = exercise.exerciseId;

      const mediaEl = mediaLoader.createThumbnailMedia(exercise);
      if (isSelected) {
        const pill = document.createElement("span");
        pill.className = "exercise-card__selected-pill";
        pill.textContent = "Selected";
        mediaEl.appendChild(pill);
      }

      const bodyEl = document.createElement("div");
      bodyEl.className = "exercise-card__body";

      const primaryMuscle = exercise.primaryMuscles?.length
        ? exercise.primaryMuscles[0]
        : "Not specified";
      const equipmentText = exercise.equipment?.length
        ? exercise.equipment.join(", ")
        : "None listed";

      bodyEl.innerHTML = `
        <h4 class="exercise-card__title">${escapeHtml(exercise.name)}</h4>
        <dl class="exercise-card__meta">
          <div class="exercise-card__meta-row">
            <dt>Body part</dt>
            <dd>${escapeHtml(exercise.bodyPart)}</dd>
          </div>
          <div class="exercise-card__meta-row">
            <dt>Primary muscle</dt>
            <dd>${escapeHtml(primaryMuscle)}</dd>
          </div>
          <div class="exercise-card__meta-row">
            <dt>Equipment</dt>
            <dd>${escapeHtml(equipmentText)}</dd>
          </div>
          <div class="exercise-card__meta-row">
            <dt>Difficulty</dt>
            <dd>${escapeHtml(exercise.difficulty)}</dd>
          </div>
        </dl>
      `;

      cardBtn.append(mediaEl, bodyEl);
      cardBtn.addEventListener("click", () => onSelectExercise(exercise));
      gridEl.appendChild(cardBtn);
    }
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!transitionDirection || reduceMotion) {
    applyRender();
    return;
  }

  const transitionClass =
    transitionDirection === "prev" ? "is-transitioning-prev" : "is-transitioning-next";
  gridEl.classList.add(transitionClass);
  window.setTimeout(() => {
    applyRender();
    gridEl.classList.remove(transitionClass);
  }, 140);
}

export function updateGallerySelectionHighlight(gridEl, selectedExerciseId) {
  gridEl.querySelectorAll(".exercise-card").forEach((card) => {
    const isSelected = card.dataset.exerciseId === selectedExerciseId;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));

    const media = card.querySelector(".exercise-card__media");
    const existingPill = media?.querySelector(".exercise-card__selected-pill");
    if (isSelected && media && !existingPill) {
      const pill = document.createElement("span");
      pill.className = "exercise-card__selected-pill";
      pill.textContent = "Selected";
      media.appendChild(pill);
    } else if (!isSelected && existingPill) {
      existingPill.remove();
    }
  });
}
