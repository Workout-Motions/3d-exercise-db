import { getThumbnailUrl, getVideoUrl } from "./dataset-utils.js";

/**
 * Smart media loader:
 * - Comparison cards use poster JPEG thumbnails + preload="none", attaching video src
 *   only when approaching the viewport, playing only while visible, and pausing on exit.
 * - Gallery loads visible thumbnails immediately and preloads the next 6 in the background.
 * - Detail panel lazily loads video on selection/visibility and prevents simultaneous playback.
 */
export function createMediaLoader() {
  const preloadedUrls = new Set();
  const comparisonObservers = [];
  const comparisonVideos = new Set();
  let activeDetailVideo = null;
  let detailVideoObserver = null;

  function pauseOtherVideos(currentVideo) {
    document.querySelectorAll("video").forEach((video) => {
      if (video !== currentVideo && !video.paused) {
        video.pause();
      }
    });
  }

  function isSectionVisible(el) {
    return Boolean(el && el.isConnected && !el.closest("[hidden]"));
  }

  function createComparisonVideoMedia(exercise, label) {
    const wrapper = document.createElement("div");
    wrapper.className = "collection-card__media";

    if (!exercise || !exercise.videoFile) {
      const fallback = document.createElement("div");
      fallback.className = "media-fallback";
      fallback.textContent = "Video preview unavailable";
      wrapper.appendChild(fallback);
      return wrapper;
    }

    const posterUrl = getThumbnailUrl(exercise.videoFile);
    const videoSrc = getVideoUrl(exercise.videoFile);

    const video = document.createElement("video");
    video.className = "collection-card__video";
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = "none";
    video.poster = posterUrl;
    video.setAttribute("aria-label", `${label || exercise.collection} (${exercise.name}) video preview`);

    const statusBadge = document.createElement("div");
    statusBadge.className = "comparison-video-status";
    statusBadge.hidden = true;

    let hasAttachedSource = false;
    let hasErrored = false;
    let isCardVisible = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const attachSource = () => {
      if (hasAttachedSource || hasErrored) return;
      hasAttachedSource = true;
      video.src = videoSrc;
    };

    const tryAutoplayIfVisible = () => {
      if (!isCardVisible || reduceMotion || hasErrored || !isSectionVisible(wrapper)) return;
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener("loadstart", () => {
      if (!hasAttachedSource || hasErrored) return;
      statusBadge.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Loading video…</span>`;
      statusBadge.hidden = false;
    });

    video.addEventListener("loadeddata", () => {
      statusBadge.hidden = true;
    });

    video.addEventListener("canplay", () => {
      statusBadge.hidden = true;
      tryAutoplayIfVisible();
    });

    video.addEventListener("playing", () => {
      statusBadge.hidden = true;
    });

    video.addEventListener("play", () => {
      pauseOtherVideos(video);
    });

    video.addEventListener("error", () => {
      hasErrored = true;
      statusBadge.classList.add("is-error");
      statusBadge.innerHTML = `<span>Video preview unavailable</span>`;
      statusBadge.hidden = false;
    });

    wrapper.append(video, statusBadge);
    comparisonVideos.add(video);

    if ("IntersectionObserver" in window) {
      const approachObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && isSectionVisible(wrapper)) {
            attachSource();
            approachObserver.disconnect();
          }
        },
        { rootMargin: "80px 0px", threshold: 0 }
      );
      approachObserver.observe(wrapper);
      comparisonObservers.push(approachObserver);

      const visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          if (!isSectionVisible(wrapper)) {
            isCardVisible = false;
            if (!video.paused) video.pause();
            return;
          }
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            isCardVisible = true;
            attachSource();
            tryAutoplayIfVisible();
          } else {
            isCardVisible = false;
            if (!video.paused) video.pause();
          }
        },
        { threshold: [0, 0.35] }
      );
      visibilityObserver.observe(wrapper);
      comparisonObservers.push(visibilityObserver);
    }

    return wrapper;
  }

  function pauseComparisonVideos() {
    comparisonVideos.forEach((video) => {
      if (!video.paused) video.pause();
    });
  }

  function releaseComparisonMedia() {
    while (comparisonObservers.length) {
      comparisonObservers.pop().disconnect();
    }
    comparisonVideos.forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    comparisonVideos.clear();
  }

  function preloadNextThumbnails(exercises) {
    if (!Array.isArray(exercises) || exercises.length === 0) return;

    const run = () => {
      for (const exercise of exercises.slice(0, 6)) {
        const thumbUrl = getThumbnailUrl(exercise.videoFile);
        if (preloadedUrls.has(thumbUrl)) continue;
        preloadedUrls.add(thumbUrl);
        const img = new Image();
        img.decoding = "async";
        img.src = thumbUrl;
      }
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      window.setTimeout(run, 180);
    }
  }

  function createThumbnailMedia(exercise) {
    const wrapper = document.createElement("div");
    wrapper.className = "exercise-card__media";

    const loader = document.createElement("div");
    loader.className = "media-loader-badge";
    loader.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Loading preview</span>`;

    const img = document.createElement("img");
    img.className = "exercise-card__img";
    img.alt = `${exercise.name} exercise thumbnail`;
    img.loading = "eager";
    img.decoding = "async";

    img.addEventListener("load", () => {
      img.classList.add("is-loaded");
      loader.remove();
    });

    img.addEventListener("error", () => {
      loader.remove();
      img.remove();
      const fallback = document.createElement("div");
      fallback.className = "media-fallback";
      fallback.setAttribute("role", "img");
      fallback.setAttribute("aria-label", `${exercise.name} preview unavailable`);
      fallback.innerHTML = `
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
          <polygon points="10 9 15 12 10 15 10 9"></polygon>
        </svg>
        <span>Preview unavailable</span>
      `;
      wrapper.appendChild(fallback);
    });

    img.src = getThumbnailUrl(exercise.videoFile);
    wrapper.append(loader, img);
    return wrapper;
  }

  function releaseActiveVideo() {
    if (detailVideoObserver) {
      detailVideoObserver.disconnect();
      detailVideoObserver = null;
    }
    if (activeDetailVideo) {
      activeDetailVideo.pause();
      activeDetailVideo.removeAttribute("src");
      activeDetailVideo.load();
      activeDetailVideo = null;
    }
  }

  function attachDetailVideo({ containerEl, exercise }) {
    releaseActiveVideo();

    const videoBox = document.createElement("div");
    videoBox.className = "detail-video-box";

    const video = document.createElement("video");
    video.className = "detail-video";
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    video.muted = true;
    video.preload = "none";
    video.poster = getThumbnailUrl(exercise.videoFile);
    video.setAttribute("aria-label", `${exercise.name} 3D exercise video preview`);
    if (exercise.aspectRatio) {
      video.style.aspectRatio = exercise.aspectRatio.replace(":", " / ");
    }

    const statusEl = document.createElement("div");
    statusEl.className = "detail-video-status";
    statusEl.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Preparing video preview…</span>`;

    let hasAttachedSource = false;
    const videoSrc = getVideoUrl(exercise.videoFile);

    const mountVideoSource = () => {
      if (hasAttachedSource) return;
      hasAttachedSource = true;
      video.src = videoSrc;
      video.load();
    };

    video.addEventListener("loadeddata", () => {
      statusEl.hidden = true;
    });

    video.addEventListener("canplay", () => {
      statusEl.hidden = true;
    });

    video.addEventListener("waiting", () => {
      if (hasAttachedSource) {
        statusEl.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>Buffering video…</span>`;
        statusEl.hidden = false;
      }
    });

    video.addEventListener("play", () => {
      pauseOtherVideos(video);
    });

    video.addEventListener("error", () => {
      statusEl.innerHTML = `<span>Video preview unavailable for this asset. All dataset metadata remains accessible below.</span>`;
      statusEl.hidden = false;
    });

    videoBox.append(video, statusEl);
    containerEl.appendChild(videoBox);
    activeDetailVideo = video;

    if ("IntersectionObserver" in window) {
      detailVideoObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            mountVideoSource();
          } else if (!video.paused) {
            video.pause();
          }
        },
        { rootMargin: "120px 0px", threshold: 0.1 }
      );
      detailVideoObserver.observe(videoBox);
    } else {
      mountVideoSource();
    }
  }

  return {
    createComparisonVideoMedia,
    pauseComparisonVideos,
    releaseComparisonMedia,
    preloadNextThumbnails,
    createThumbnailMedia,
    attachDetailVideo,
    releaseActiveVideo,
  };
}
