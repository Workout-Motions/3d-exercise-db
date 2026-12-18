import {
  computeCollectionSummaries,
  escapeHtml,
  getExercisesForCollection,
} from "./dataset-utils.js";

/**
 * Renders the six collection comparison cards (2 columns x 3 rows on desktop)
 * with lazy-loaded representative exercise video previews driven by dataset records.
 */
export function renderCollectionComparison({
  containerEl,
  exercises,
  mediaLoader,
  onExploreCollection,
}) {
  mediaLoader.releaseComparisonMedia();
  const summaries = computeCollectionSummaries(exercises);
  containerEl.innerHTML = "";

  for (const item of summaries) {
    const card = document.createElement("article");
    card.className = "collection-card";
    card.setAttribute("role", "listitem");
    card.dataset.collection = item.collection;

    const representative = getExercisesForCollection(exercises, item.collection)[0] || null;
    const countLabel = `${item.exerciseCount} ${item.exerciseCount === 1 ? "Exercise" : "Exercises"}`;

    const headerEl = document.createElement("div");
    headerEl.className = "collection-card__top";
    headerEl.innerHTML = `
      <div>
        <p class="collection-card__type">${escapeHtml(item.collectionType)}</p>
        <h3 class="collection-card__title">${escapeHtml(item.catalogLabel)}</h3>
        <p class="collection-card__dataset-name">${escapeHtml(item.collection)}</p>
      </div>
      <span class="badge badge--slate">${escapeHtml(countLabel)}</span>
    `;

    const descEl = document.createElement("p");
    descEl.className = "collection-card__desc";
    descEl.textContent = item.description;

    const mediaEl = mediaLoader.createComparisonVideoMedia(
      representative,
      item.catalogLabel
    );

    const specsEl = document.createElement("dl");
    specsEl.className = "collection-card__specs";
    specsEl.innerHTML = `
      <div class="spec-cell">
        <dt>Sample Exercise</dt>
        <dd title="${escapeHtml(representative ? representative.name : "N/A")}">${escapeHtml(representative ? representative.name : "N/A")}</dd>
      </div>
      <div class="spec-cell">
        <dt>Video Format</dt>
        <dd>${escapeHtml(item.videoFormat)}</dd>
      </div>
      <div class="spec-cell">
        <dt>Dataset</dt>
        <dd>${escapeHtml(item.datasetFormats)}</dd>
      </div>
    `;

    const actionsEl = document.createElement("div");
    actionsEl.className = "collection-card__actions";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--primary";
    button.dataset.collection = item.collection;
    button.innerHTML = `
      Explore Collection
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6"></path>
      </svg>
    `;
    button.addEventListener("click", () => {
      onExploreCollection(item.collection, button);
    });
    actionsEl.appendChild(button);

    card.append(headerEl, descEl, mediaEl, specsEl, actionsEl);
    containerEl.appendChild(card);
  }
}
