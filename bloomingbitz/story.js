"use strict";

(function () {
  const comic = document.getElementById("comic");
  const panels = comic ? comic.querySelectorAll(":scope > li") : [];
  const nav = document.getElementById("comic-nav");
  const prev = document.getElementById("comic-prev");
  const next = document.getElementById("comic-next");
  const progress = document.getElementById("comic-progress");
  const dialog = document.getElementById("panel-dialog");
  const dialogImg = document.getElementById("panel-dialog-img");
  const closeBtns = dialog ? dialog.querySelectorAll("[data-dialog-close]") : [];
  const openFull = document.querySelector(".story-view");
  const storyDialog = document.getElementById("story-lightbox");
  const storyViewer = document.getElementById("story-viewer");
  const storyCloseBtns = storyDialog ? storyDialog.querySelectorAll("[data-story-close]") : [];
  const storyCloseBtn = storyDialog ? storyDialog.querySelector(".story-lb-close") : null;
  let index = 0;
  let lastFocus = null;
  let scrollY = 0;

  function isCarousel() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function syncNav() {
    if (nav) nav.hidden = !isCarousel();
  }

  function setProgress() {
    if (progress) progress.textContent = index + 1 + " / 8";
  }

  function goTo(nextIndex) {
    if (!panels.length) return;
    index = (nextIndex + panels.length) % panels.length;
    panels[index].scrollIntoView({ inline: "start", block: "nearest", behavior: "smooth" });
    setProgress();
  }

  if (comic && prev && next) {
    prev.addEventListener("click", function () { goTo(index - 1); });
    next.addEventListener("click", function () { goTo(index + 1); });
    comic.addEventListener("scroll", function () {
      if (!isCarousel()) return;
      const left = comic.scrollLeft;
      const width = comic.clientWidth || 1;
      index = Math.min(panels.length - 1, Math.max(0, Math.round(left / width)));
      setProgress();
    }, { passive: true });
  }

  function lockPage() {
    scrollY = window.scrollY;
    document.body.classList.add("dialog-open");
    document.body.style.top = "-" + scrollY + "px";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  }

  function unlockPage() {
    document.body.classList.remove("dialog-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);
  }

  function anyDialogOpen() {
    return (dialog && !dialog.hidden) || (storyDialog && !storyDialog.hidden);
  }

  function openPanel(button) {
    const img = button.querySelector("img");
    if (!img || !dialog || !dialogImg) return;
    lastFocus = button;
    dialogImg.src = img.currentSrc || img.src;
    dialogImg.alt = button.getAttribute("aria-label") || img.alt || "";
    lockPage();
    dialog.hidden = false;
    dialog.classList.add("is-open");
    const closeBtn = dialog.querySelector(".panel-dialog-close");
    if (closeBtn) closeBtn.focus();
  }

  function closePanel() {
    if (!dialog || dialog.hidden) return;
    dialog.hidden = true;
    dialog.classList.remove("is-open");
    unlockPage();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function flattenClone(source) {
    const clone = source.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("button.panel").forEach(function (button) {
      const img = button.querySelector("img");
      if (!img) return;
      img.alt = (button.getAttribute("aria-label") || img.alt || "").replace(/^Enlarge story panel \d+:\s*/, "");
      button.replaceWith(img);
    });
    return clone;
  }

  function openFullStory() {
    if (!openFull || !comic || !storyDialog || !storyViewer) return;
    lastFocus = openFull;
    storyViewer.innerHTML = "";
    storyViewer.appendChild(flattenClone(comic));
    lockPage();
    storyDialog.hidden = false;
    storyDialog.classList.add("is-open");
    storyViewer.scrollTop = 0;
    if (storyCloseBtn) storyCloseBtn.focus();
  }

  function closeFullStory() {
    if (!storyDialog || storyDialog.hidden) return;
    storyDialog.hidden = true;
    storyDialog.classList.remove("is-open");
    storyViewer.innerHTML = "";
    unlockPage();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll("button.panel").forEach(function (button) {
    button.addEventListener("click", function () { openPanel(button); });
  });
  closeBtns.forEach(function (el) {
    el.addEventListener("click", closePanel);
  });
  if (openFull) openFull.addEventListener("click", openFullStory);
  storyCloseBtns.forEach(function (el) {
    el.addEventListener("click", closeFullStory);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (dialog && !dialog.hidden) {
        event.preventDefault();
        closePanel();
        return;
      }
      if (storyDialog && !storyDialog.hidden) {
        event.preventDefault();
        closeFullStory();
        return;
      }
    }
    if (storyDialog && !storyDialog.hidden && event.key === "Tab" && storyCloseBtn) {
      const list = [storyCloseBtn, storyViewer];
      const first = list[0];
      const last = list[1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (!isCarousel() || anyDialogOpen()) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  });

  const watch = document.getElementById("watch-invite");
  const video = document.querySelector("#experience video");
  if (watch && video) {
    watch.addEventListener("click", function () {
      video.scrollIntoView({ block: "nearest", behavior: "smooth" });
      video.focus();
      const play = video.play();
      if (play && typeof play.catch === "function") play.catch(function () {});
    });
  }

  syncNav();
  setProgress();
  window.addEventListener("resize", syncNav);
})();
