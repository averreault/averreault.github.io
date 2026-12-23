// Swipeable slide viewers.
// Markup: <div class="deck" data-dir="slides/sci" data-count="18"
//              data-title="..." data-pdf="files/x.pdf"></div>
// Slides are pre-rendered images (see scripts/build-slides.sh).
// Swipe on touch screens, drag the scroll area, use the arrow buttons, or
// focus the viewer and press the left/right arrow keys.

document.querySelectorAll(".deck").forEach(deck => {
  const dir   = deck.dataset.dir;
  const count = Number(deck.dataset.count);
  const title = deck.dataset.title || "Slide";

  deck.innerHTML = `
    <div class="deck-stage">
      <div class="deck-track" tabindex="0" role="region" aria-label="${title} slides, use arrow keys to navigate"></div>
      <button class="deck-btn prev" aria-label="Previous slide">&#8249;</button>
      <button class="deck-btn next" aria-label="Next slide">&#8250;</button>
    </div>
    <div class="deck-bar">
      <span class="deck-count" aria-live="polite">1 / ${count}</span>
      <span class="deck-actions">
        <button class="deck-fs" type="button">Full screen</button>
        ${deck.dataset.pdf ? `<a href="${deck.dataset.pdf}" target="_blank" rel="noopener">PDF</a>` : ""}
      </span>
    </div>`;

  const track   = deck.querySelector(".deck-track");
  const counter = deck.querySelector(".deck-count");
  const prev    = deck.querySelector(".prev");
  const next    = deck.querySelector(".next");

  for (let i = 1; i <= count; i++) {
    const img = document.createElement("img");
    img.src = `${dir}/${i}.jpg`;
    img.alt = `${title}, slide ${i} of ${count}`;
    img.loading = i <= 2 ? "eager" : "lazy";
    img.draggable = false;
    track.appendChild(img);
  }

  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const goTo = i => {
    i = Math.max(0, Math.min(count - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  };
  const update = () => {
    const i = current();
    counter.textContent = `${i + 1} / ${count}`;
    prev.disabled = i === 0;
    next.disabled = i === count - 1;
  };

  prev.addEventListener("click", () => goTo(current() - 1));
  next.addEventListener("click", () => goTo(current() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(current() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
  });

  // Keep the same slide in view when the viewer is resized or goes full screen
  let last = 0;
  track.addEventListener("scrollend", () => { last = current(); });
  new ResizeObserver(() => { track.scrollLeft = last * track.clientWidth; update(); }).observe(track);

  // Mouse drag to swipe on desktop
  let dragX = null, startLeft = 0;
  track.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    dragX = e.clientX; startLeft = track.scrollLeft;
    track.classList.add("dragging");
  });
  window.addEventListener("pointermove", e => {
    if (dragX !== null) track.scrollLeft = startLeft - (e.clientX - dragX);
  });
  window.addEventListener("pointerup", e => {
    if (dragX === null) return;
    const moved = e.clientX - dragX;
    const from = Math.round(startLeft / track.clientWidth);
    dragX = null;
    track.classList.remove("dragging");
    goTo(Math.abs(moved) > 50 ? from + (moved < 0 ? 1 : -1) : from);
  });

  const fs = deck.querySelector(".deck-fs");
  if (deck.requestFullscreen) {
    fs.addEventListener("click", () => {
      last = current();
      document.fullscreenElement ? document.exitFullscreen() : deck.requestFullscreen();
    });
    document.addEventListener("fullscreenchange", () => {
      fs.textContent = document.fullscreenElement === deck ? "Exit full screen" : "Full screen";
    });
  } else {
    fs.remove();   // e.g. iPhone Safari, which has no element full screen
  }

  update();
});
