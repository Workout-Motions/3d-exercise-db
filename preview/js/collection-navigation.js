import { getCollectionDefinition, getExercisesForCollection } from "./dataset-utils.js";

/**
 * Manages navigation between the six-card Collection Comparison view
 * and a selected Collection's Exercise Gallery + Detail view.
 */
export function createCollectionNavigator({
  comparisonSection,
  detailSection,
  backButton,
  titleEl,
  typeEl,
  countEl,
  descEl,
  onEnterCollection,
  onLeaveCollection,
}) {
  let activeCollection = null;
  let lastTriggerButton = null;

  function showComparison({ updateHash = true } = {}) {
    activeCollection = null;
    detailSection.hidden = true;
    comparisonSection.hidden = false;
    onLeaveCollection();

    if (updateHash && window.location.hash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    if (lastTriggerButton && document.contains(lastTriggerButton)) {
      lastTriggerButton.focus();
    }
  }

  function openCollection(exercises, collectionName, triggerButton = null, { updateHash = true } = {}) {
    const def = getCollectionDefinition(collectionName);
    if (!def) return false;

    const collectionExercises = getExercisesForCollection(exercises, collectionName);
    activeCollection = collectionName;
    if (triggerButton) lastTriggerButton = triggerButton;

    typeEl.textContent = def.collectionType;
    titleEl.textContent = def.collection;
    const countWord = collectionExercises.length === 1 ? "exercise" : "exercises";
    countEl.textContent = `${collectionExercises.length} ${countWord}`;
    descEl.textContent = def.description;

    comparisonSection.hidden = true;
    detailSection.hidden = false;

    if (updateHash) {
      const encoded = encodeURIComponent(collectionName);
      window.location.hash = `collection=${encoded}`;
    }

    onEnterCollection(collectionName, collectionExercises);
    backButton.focus();
    return true;
  }

  backButton.addEventListener("click", () => showComparison());

  return {
    getActiveCollection: () => activeCollection,
    openCollection,
    showComparison,
  };
}
