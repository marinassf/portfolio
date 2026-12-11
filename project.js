/* =========================================================
   NIVES STUDIO — project.js
   Monta a página de projeto (project.html?p=slug) a partir de data.js.
   Tipos de bloco aceitos: text · image · pair · panel · slider · video · credits
   (veja o topo de data.js para o formato de cada um)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const slug = new URLSearchParams(location.search).get("p") || PROJECTS[0].slug;
  const idx = Math.max(0, PROJECTS.findIndex(p => p.slug === slug));
  const P = PROJECTS[idx];
  const pad = n => String(n).padStart(2, "0");
  const lang = () => (document.documentElement.lang.startsWith("pt") ? "pt" : "en");
  const t = o => (o == null ? "" : typeof o === "string" ? o : o[lang()] || o.en);
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const cap = c => (c ? `<figcaption class="cap">${esc(t(c))}</figcaption>` : "");
  const img = (src, w = 1800, alt = P.name) =>
    `<div class="media" data-reveal="media"><img src="${imgSrc(src, w)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
  const print = html => `<div class="print">${html}</div>`;   // imagem como cópia impressa, igual à home
  let textN = 0;

  const R = {
    text: b => `
      <section class="pb pb--text">
        <h2 class="pb__title" data-reveal="title"><span class="rv"><span class="rv__in">${esc(t(b.title))}</span></span></h2>
        <p class="pb__body">${esc(t(b.body))}</p>
        <span class="pb__n" aria-hidden="true">${pad(++textN)}</span>
        ${b.credit ? `<p class="pb__credit">${esc(t(b.credit))}</p>` : ""}
      </section>`,
    image: b => `<figure class="pb pb--image ${b.size === "full" ? "is-full" : ""}" ${b.ratio ? `style="--r:${b.ratio}"` : ""}>${print(img(b.src, 2400))}${cap(b.caption)}</figure>`,
    pair: b => `<figure class="pb pb--pair" ${b.ratio ? `style="--r:${b.ratio}"` : ""}>${print(img(b.src[0], 1200))}${print(img(b.src[1], 1200))}${b.caption ? `<figcaption class="cap" style="grid-column:1/-1">${esc(t(b.caption))}</figcaption>` : ""}</figure>`,
    panel: b => `<figure class="pb pb--panel" style="--bg:${b.bg || "var(--paper-2)"}">${print(img(b.src, 2000))}${cap(b.caption)}</figure>`,
    video: b => `<figure class="pb pb--video" ${b.ratio ? `style="--r:${b.ratio}"` : ""}><div class="media" data-reveal="media"><video src="${esc(b.src)}" ${b.poster ? `poster="${esc(imgSrc(b.poster))}"` : ""} muted loop playsinline autoplay preload="metadata"></video></div>${cap(b.caption)}</figure>`,
    credits: b => `<section class="pb pb--credits"><p class="label" data-i18n="p.credits">Credits</p><dl>${b.items.map(i => `<div><dt>${esc(t(i.label))}</dt><dd>${esc(i.value)}</dd></div>`).join("")}</dl></section>`,
    slider: b => `
      <section class="pb pb--slider" style="--bg:${b.bg || "var(--paper-2)"}" data-slider aria-roledescription="carousel">
        <div class="slider__track">${b.src.map((s, k) => `<figure class="slider__slide" aria-label="${k + 1} / ${b.src.length}">${img(s, 1800)}</figure>`).join("")}</div>
        <button type="button" class="slider__btn slider__btn--prev" data-dir="-1" aria-label="${UI[lang()].prev}">←</button>
        <button type="button" class="slider__btn slider__btn--next" data-dir="1" aria-label="${UI[lang()].next}">→</button>
        <span class="slider__count" data-count aria-live="polite">1 / ${b.src.length}</span>
      </section>`
  };

  function nextCards() {
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    const card = (p, dir) => `
      <a class="pnext pnext--${dir}" href="project.html?p=${p.slug}">
        <span class="pnext__row"><span>${esc(p.name)}</span><span>${esc(t(p.discipline) || "")}</span></span>
        <span class="print"><span class="media" data-reveal="media" style="display:block"><img src="${imgSrc(p.cover, 1400)}" alt="" loading="lazy" decoding="async"></span></span>
        <span class="pnext__arrow">${dir === "prev" ? `<span class="arrow" aria-hidden="true">←</span> ${UI[lang()].prev}` : `${UI[lang()].next} <span class="arrow" aria-hidden="true">→</span>`}</span>
      </a>`;
    return card(prev, "prev") + card(next, "next");
  }

  const slides = new WeakMap();
  function bindSliders() {
    document.querySelectorAll("[data-slider]").forEach(box => {
      const track = $(".slider__track", box), n = track.children.length, count = $("[data-count]", box);
      let i = 0;
      const go = k => { i = (k + n) % n; track.style.transform = `translateX(${-i * 100}%)`; count.textContent = `${i + 1} / ${n}`; };
      box.querySelectorAll(".slider__btn").forEach(btn => btn.addEventListener("click", () => go(i + +btn.dataset.dir)));
      box.tabIndex = 0;
      box.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); });
      let x0 = null;                                     // arrastar no touch
      box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    });
  }

  function render() {
    document.title = `${P.name} — Nives Studio`;
    const map = { name: P.name, discipline: t(P.discipline) || "—", role: t(P.role) || "—", year: P.year || "—",
                  desc: t(P.desc), count: `${pad(idx + 1)} / ${pad(PROJECTS.length)}` };
    document.querySelectorAll("[data-p]").forEach(el => { el.textContent = map[el.dataset.p]; });
    const cover = $("[data-p-cover]");
    if (!cover.getAttribute("src")) { cover.src = imgSrc(P.cover, 2400); cover.alt = P.name; }
    const first = !$("[data-blocks]").children.length;
    textN = 0;
    $("[data-blocks]").innerHTML = P.blocks.map(b => (R[b.type] ? R[b.type](b) : "")).join("");
    $("[data-next]").innerHTML = nextCards();
    bindSliders();
    if (!first) document.querySelectorAll("[data-blocks] [data-reveal], [data-next] [data-reveal]").forEach(e => e.classList.add("is-in"));
    document.dispatchEvent(new CustomEvent("contentchange"));
  }

  render();
  document.addEventListener("langchange", render);
})();
