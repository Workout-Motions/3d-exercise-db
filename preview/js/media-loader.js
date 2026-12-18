import { getThumbnailUrl, getVideoUrl } from "./dataset-utils.js";

/**
 * Smart media loader:
 * - Loads visible thumbnails immediately with clean error fallbacks.
 * - Preloads the next 6 thumbnails in the background when idle.
 * - Lazily loads video only when selected and approaching the viewport.
 * - Prevents simultaneous playback of multiple videos.
 * - Pauses video when it scrolls out of view and releases media resources on teardown.
 */
export function createMediaLoader() {
  const preloadedUrls = new Set();
  let activeVideoElement = null;
  let videoObserver = null;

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
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = null;
    }
    if (activeVideoElement) {
      activeVideoElement.pause();
      activeVideoElement.removeAttribute("src");
      activeVideoElement.load();
      activeVideoElement = null;
    }
  }

  function pauseOtherVideos(currentVideo) {
    document.querySelectorAll("video").forEach((video) => {
      if (video !== currentVideo && !video.paused) {
        video.pause();
      }
    });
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
    video.preload = "metadata";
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
    activeVideoElement = video;

    if ("IntersectionObserver" in window) {
      videoObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            mountVideoSource();
          } else if (!video.paused) {
            video.pause();
          }
        },
        { rootMargin: "160px 0px", threshold: 0.1 }
      );
      videoObserver.observe(videoBox);
    } else {
      mountVideoSource();
    }
  }

  return {
    preloadNextThumbnails,
    createThumbnailMedia,
    attachDetailVideo,
    releaseActiveVideo,
  };
}
