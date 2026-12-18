import {
  COLLECTION_DEFINITIONS,
  loadDataset,
} from "./dataset-utils.js";
import { renderCollectionComparison } from "./collection-comparison.js";
import { createCollectionNavigator } from "./collection-navigation.js";
import { createPaginationController, slicePage } from "./pagination.js";
import { createMediaLoader } from "./media-loader.js";
import {
  renderExerciseGallery,
  updateGallerySelectionHighlight,
} from "./exercise-gallery.js";
import { renderExerciseDetail } from "./exercise-detail.js";

async function init() {
  const summaryBar = document.getElementById("dataset-summary-bar");
  const errorBanner = document.getElementById("app-error");
  const brandHomeLink = document.getElementById("brand-home-link");

  const comparisonSection = document.getElementById("collection-comparison-view");
  const collectionGrid = document.getElementById("collection-grid");

  const detailSection = document.getElementById("collection-detail-view");
  const backBtn = document.getElementById("back-to-collections-btn");
  const activeTypeEl = document.getElementById("active-collection-type");
  const activeTitleEl = document.getElementById("active-collection-title");
  const activeCountEl = document.getElementById("active-collection-count");
  const activeDescEl = document.getElementById("active-collection-desc");

  const galleryGrid = document.getElementById("exercise-gallery-grid");
  const rangeEl = document.getElementById("gallery-range-label");
  const prevBtn = document.getElementById("prev-page-btn");
  const nextBtn = document.getElementById("next-page-btn");
  const pageIndicatorEl = document.getElementById("page-indicator");

  const detailEmptyEl = document.getElementById("detail-empty");
  const detailContentEl = document.getElementById("detail-content");

  const mediaLoader = createMediaLoader();

  let allExercises = [];
  let currentCollectionExercises = [];
  let currentPage = 1;
  let selectedExerciseId = null;

  const pagination = createPaginationController({
    prevBtn,
    nextBtn,
    indicatorEl: pageIndicatorEl,
    rangeEl,
    onPageChange: (nextPage, direction) => {
      renderCollectionPage(nextPage, direction);
    },
  });

  function selectExercise(exercise) {
    selectedExerciseId = exercise ? exercise.exerciseId : null;
    updateGallerySelectionHighlight(galleryGrid, selectedExerciseId);
    renderExerciseDetail({
      emptyEl: detailEmptyEl,
      contentEl: detailContentEl,
      exercise,
      mediaLoader,
    });
  }

  function renderCollectionPage(page, transitionDirection = null) {
    const slice = slicePage(currentCollectionExercises, page);
    currentPage = slice.page;

    const firstOnPage = slice.visibleItems[0] || null;
    selectedExerciseId = firstOnPage ? firstOnPage.exerciseId : null;

    pagination.update({
      page: slice.page,
      totalPages: slice.totalPages,
      startIndex: slice.startIndex,
      endIndex: slice.endIndex,
      total: currentCollectionExercises.length,
    });

    renderExerciseGallery({
      gridEl: galleryGrid,
      exercises: slice.visibleItems,
      selectedExerciseId,
      mediaLoader,
      transitionDirection,
      onSelectExercise: (exercise) => selectExercise(exercise),
    });

    renderExerciseDetail({
      emptyEl: detailEmptyEl,
      contentEl: detailContentEl,
      exercise: firstOnPage,
      mediaLoader,
    });

    mediaLoader.preloadNextThumbnails(slice.nextItems);
  }

  const navigator = createCollectionNavigator({
    comparisonSection,
    detailSection,
    backButton: backBtn,
    titleEl: activeTitleEl,
    typeEl: activeTypeEl,
    countEl: activeCountEl,
    descEl: activeDescEl,
    onEnterCollection: (_collectionName, collectionExercises) => {
      mediaLoader.pauseComparisonVideos();
      currentCollectionExercises = collectionExercises;
      currentPage = 1;
      selectedExerciseId = null;
      renderCollectionPage(1, null);
    },
    onLeaveCollection: () => {
      currentCollectionExercises = [];
      currentPage = 1;
      selectedExerciseId = null;
      galleryGrid.innerHTML = "";
      renderExerciseDetail({
        emptyEl: detailEmptyEl,
        contentEl: detailContentEl,
        exercise: null,
        mediaLoader,
      });
    },
  });

  brandHomeLink.addEventListener("click", (event) => {
    if (navigator.getActiveCollection()) {
      event.preventDefault();
      navigator.showComparison();
    }
  });

  // Keyboard support for Previous / Next pagination inside collection view
  detailSection.addEventListener("keydown", (event) => {
    const tag = event.target?.tagName?.toLowerCase();
    if (tag === "video" || tag === "input" || tag === "textarea") return;
    if (event.key === "ArrowLeft") {
      pagination.goPrevious();
    } else if (event.key === "ArrowRight") {
      pagination.goNext();
    }
  });

  window.addEventListener("hashchange", () => {
    const match = /^#collection=(.+)$/.exec(window.location.hash);
    if (!match) {
      if (navigator.getActiveCollection()) {
        navigator.showComparison({ updateHash: false });
      }
      return;
    }
    const targetName = decodeURIComponent(match[1]);
    if (targetName !== navigator.getActiveCollection()) {
      navigator.openCollection(allExercises, targetName, null, { updateHash: false });
    }
  });

  try {
    allExercises = await loadDataset();

    const activeCount = allExercises.filter((item) => item.isActive).length;
    summaryBar.innerHTML = `
      <span class="meta-pill">${COLLECTION_DEFINITIONS.length} Collections</span>
      <span class="meta-pill">${allExercises.length} Verified Sample Exercises</span>
      <span class="meta-pill">${activeCount} Active Records · JSON + CSV</span>
    `;

    renderCollectionComparison({
      containerEl: collectionGrid,
      exercises: allExercises,
      mediaLoader,
      onExploreCollection: (collectionName, triggerBtn) => {
        navigator.openCollection(allExercises, collectionName, triggerBtn);
      },
    });

    const initialHash = /^#collection=(.+)$/.exec(window.location.hash);
    if (initialHash) {
      const targetName = decodeURIComponent(initialHash[1]);
      navigator.openCollection(allExercises, targetName, null, { updateHash: false });
    }
  } catch (error) {
    summaryBar.innerHTML = `<span class="meta-pill">Dataset unavailable</span>`;
    errorBanner.textContent =
      error instanceof Error
        ? `Unable to load local exercise dataset: ${error.message}`
        : "Unable to load local exercise dataset.";
    errorBanner.hidden = false;
  }
}

init();
