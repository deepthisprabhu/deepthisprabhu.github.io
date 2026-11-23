// Shared behaviour for every page:
// 1. Any photo whose file is missing turns into a labelled placeholder that names the file to add.
// 2. The gallery (gallery.html) and the photo strip on the home page are built from assets/gallery.js.
// 3. Clicking a gallery photo opens it larger; arrow keys move between photos, Esc closes.
// 4. On the home page the menu sits over the photo until you scroll.
(function () {
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></svg>';

  function placeholder(img) {
    if (img.dataset.done) return;
    img.dataset.done = "1";
    const box = document.createElement("div");
    box.className = "empty";
    const ratio = img.dataset.ratio;
    if (ratio) box.style.aspectRatio = ratio;
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt || "Photo to be added");
    box.innerHTML = ICON + "<span>" + (img.dataset.label || "Add a photo") + "</span><code>" + img.getAttribute("src") + "</code>";
    img.replaceWith(box);
    const tile = box.closest(".tile");
    if (tile) tile.classList.add("is-empty");
  }

  function watch(img) {
    if (img.complete && img.naturalWidth === 0) placeholder(img);
    else img.addEventListener("error", () => placeholder(img), { once: true });
  }

  // ---------- gallery ----------
  const items = (window.GALLERY || []);
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ratioOf = (shape) => ({ tall: "3 / 4", wide: "4 / 3", square: "1 / 1", pano: "16 / 9" }[shape] || "4 / 3");

  const grid = document.getElementById("gallery");
  if (grid) {
    grid.innerHTML = items.map((it, i) =>
      `<figure class="tile" data-tag="${esc(it.tag)}"><button class="open" type="button" data-i="${i}" aria-label="Open photo: ${esc(it.caption)}">` +
      `<img src="${esc(it.src)}" alt="${esc(it.caption)}" loading="lazy" data-ratio="${ratioOf(it.shape)}"></button>` +
      `<figcaption>${esc(it.caption)}</figcaption></figure>`).join("");

    const bar = document.getElementById("filters");
    if (bar) {
      const tags = ["All", ...new Set(items.map((it) => it.tag).filter(Boolean))];
      bar.innerHTML = tags.map((t, i) => `<li><button class="btn" type="button" aria-pressed="${i === 0}" data-tag="${esc(t)}">${esc(t)}</button></li>`).join("");
      bar.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        grid.querySelectorAll(".tile").forEach((t) => { t.hidden = b.dataset.tag !== "All" && t.dataset.tag !== b.dataset.tag; });
      });
    }

    const box = document.getElementById("lightbox");
    if (box && box.showModal) {
      const bImg = box.querySelector("img"), bCap = box.querySelector("figcaption");
      let cur = 0;
      const visible = () => [...grid.querySelectorAll(".tile:not([hidden]):not(.is-empty) button.open")].map((b) => +b.dataset.i);
      const show = (i) => { cur = i; bImg.src = items[i].src; bImg.alt = items[i].caption || ""; bCap.textContent = items[i].caption || ""; };
      const step = (d) => { const v = visible(); if (!v.length) return; const k = v.indexOf(cur); show(v[(k + d + v.length) % v.length]); };
      grid.addEventListener("click", (e) => {
        const b = e.target.closest("button.open"); if (!b || b.closest(".is-empty")) return;
        show(+b.dataset.i); box.showModal();
      });
      box.querySelector("[data-prev]").addEventListener("click", () => step(-1));
      box.querySelector("[data-next]").addEventListener("click", () => step(1));
      box.querySelector("[data-close]").addEventListener("click", () => box.close());
      box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
      box.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
    }
  }

  const strip = document.getElementById("home-strip");
  if (strip) {
    const pick = items.filter((it) => it.home).slice(0, 4);
    strip.innerHTML = (pick.length ? pick : items.slice(0, 4)).map((it) =>
      `<figure class="photo"><a class="frame" href="gallery.html" style="display:block"><img src="${esc(it.src)}" alt="${esc(it.caption)}" loading="lazy"></a></figure>`).join("");
  }

  document.querySelectorAll(".photo img, .tile img, .portrait img").forEach(watch);

  // Home page: the menu is see-through over the photo and turns solid once you scroll past it.
  const bar = document.querySelector("body.home .topbar"), hero = document.querySelector(".hero");
  if (bar && hero) {
    const update = () => bar.classList.toggle("solid", window.scrollY > hero.offsetHeight - bar.offsetHeight);
    window.addEventListener("scroll", update, { passive: true }); update();
  }
})();
