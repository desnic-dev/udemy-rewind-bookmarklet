/**
 * Udemy Rewind 5s Fix
 * --------------------
 * Temporary bookmarklet to rewind Udemy videos by 5 seconds.
 *
 * Usage:
 * - Ctrl + Left Click  → Rewinds active video by 5s
 * - Left Arrow key     → Rewinds active video by 5s
 *
 * Author: Desnic
 * License: MIT
 * Notes: This is a temporary workaround until Udemy resolves the bug.
 */

(function () {
  "use strict";

  if (window.__uvr_loaded) return;
  window.__uvr_loaded = true;

  /**
   * Finds the appropriate video element and rewinds it by 5 seconds.
   * @returns {boolean} - true if rewind succeeded, false otherwise
   */
  function rewind() {
    const videos = [].slice.call(document.querySelectorAll("video"));

    const activeVideo =
      videos.find(function (x) {
        return !x.paused && x.readyState > 0;
      }) ||
      videos.find(function (x) {
        return x.readyState > 0;
      }) ||
      videos[0];

    if (!activeVideo) return false;

    let currentTime = activeVideo.currentTime || 0;
    activeVideo.currentTime = Math.max(0, currentTime - 5);

    popup();

    return true;
  }

  /**
   * Creates and animates a small popup for visual feedback.
   */
  function popup() {
    const popupDiv = document.createElement("div");
    popupDiv.textContent = "⏮ -5s";

    Object.assign(popupDiv.style, {
      position: "fixed",
      bottom: "20%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0,0,0,0.7)",
      color: "#fff",
      padding: "8px 14px",
      borderRadius: "8px",
      fontSize: "18px",
      zIndex: 99999,
      transition: "opacity .5s",
      opacity: "1",
    });

    document.body.appendChild(popupDiv);

    setTimeout(function () {
      popupDiv.style.opacity = "0";
    }, 400);

    setTimeout(function () {
      popupDiv.remove();
    }, 900);
  }

  // ------------------------
  // Event Bindings
  // ------------------------

  // Shortcut: Ctrl + Left Click
  window.addEventListener(
    "click",
    function (e) {
      if (e.ctrlKey && e.button === 0) {
        e.preventDefault();
        rewind();
      }
    },
    false
  );

  // Shortcut: Left Arrow Key (except when typing)
  window.addEventListener(
    "keydown",
    function (e) {
      if (e.key !== "ArrowLeft" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

      const target = e.target;

      if (target && ((target.tagName && /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target.tagName)) || target.isContentEditable)) return;

      if (rewind()) e.preventDefault();
    },
    false
  );
})();
