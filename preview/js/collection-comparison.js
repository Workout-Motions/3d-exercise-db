import { computeCollectionSummaries, escapeHtml } from "./dataset-utils.js";

/**
 * Renders the six collection comparison cards (2 columns x 3 rows on desktop).
 * Intentionally keeps comparison cards free of media/thumbnails for clarity.
 */
export function renderCollectionComparison({ containerEl, exercises, onExploreCollection }) {
  const summaries = computeCollectionSummaries(exercises);
  containerEl.innerHTML = "";

  for (const item of summaries) {
    const card = document.createElement("article");
    card.className = "collection-card";
    card.setAttribute("role", "listitem");

    const countLabel = `${item.exerciseCount} ${item.exerciseCount === 1 ? "Exercise" : "Exercises"}`;

    card.innerHTML = `
      <div class="collection-card__top">
        <div>
          <p class="collection-card__type">${escapeHtml(item.collectionType)}</p>
          <h3 class="collection-card__title">${escapeHtml(item.collection)}</h3>
        </div>
        <span class="badge badge--slate">${escapeHtml(item.catalogLabel)}</span>
      </div>

      <p class="collection-card__desc">${escapeHtml(item.description)}</p>

      <dl class="collection-card__specs">
        <div class="spec-cell">
          <dt>Exercises</dt>
          <dd>${escapeHtml(countLabel)}</dd>
        </div>
        <div class="spec-cell">
          <dt>Video Format</dt>
          <dd>${escapeHtml(item.videoFormat)}</dd>
        </div>
        <div class="spec-cell">
          <dt>Dataset</dt>
          <dd>${escapeHtml(item.datasetFormats)}</dd>
        </div>
      </dl>

      <div class="collection-card__actions">
        <button type="button" class="btn btn--primary" data-collection="${escapeHtml(item.collection)}">
          Explore Collection
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        </button>
      </div>
    `;

    const button = card.querySelector("button[data-collection]");
    button.addEventListener("click", () => {
      onExploreCollection(item.collection, button);
    });

    containerEl.appendChild(card);
  }
}
