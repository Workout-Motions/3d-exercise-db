/**
 * Pagination controller enforcing six-exercise page slices with
 * Previous/Next controls, disabled states, and keyboard navigation.
 */

export const PAGE_SIZE = 6;

export function slicePage(items, page, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, items.length);
  return {
    page: safePage,
    totalPages,
    startIndex,
    endIndex,
    visibleItems: items.slice(startIndex, endIndex),
    nextItems: items.slice(endIndex, endIndex + pageSize),
  };
}

export function createPaginationController({
  prevBtn,
  nextBtn,
  indicatorEl,
  rangeEl,
  onPageChange,
}) {
  let currentPage = 1;
  let totalItems = 0;

  function update({ page, totalPages, startIndex, endIndex, total }) {
    currentPage = page;
    totalItems = total;

    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= totalPages;
    indicatorEl.textContent = `Page ${page} of ${totalPages}`;

    if (total === 0) {
      rangeEl.textContent = "0 exercises";
    } else {
      rangeEl.textContent = `Showing ${startIndex + 1}–${endIndex} of ${total} ${total === 1 ? "exercise" : "exercises"}`;
    }
  }

  function goPrevious() {
    if (currentPage > 1) {
      onPageChange(currentPage - 1, "prev");
    }
  }

  function goNext() {
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1, "next");
    }
  }

  prevBtn.addEventListener("click", goPrevious);
  nextBtn.addEventListener("click", goNext);

  return {
    update,
    goPrevious,
    goNext,
  };
}
