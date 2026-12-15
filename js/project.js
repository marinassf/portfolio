/* =========================================================
   NIVES STUDIO — project.js
   Página de projeto: project.html?p=slug  (o que é comum às páginas está em common.js)
   Diagramação (como a akicreate), com a língua do site; cada bloco ocupa uma tela:
     nome gigante → descrição + ficha + foto principal
     → capítulo · par de fotos · painel colorido · capítulo
     · carrossel · capítulo → anterior / próximo (só os nomes) → contato
   ========================================================= */

(() => {
  const { clamp, esc, reduceMotion } = NV;

  const slug = new URLSearchParams(location.search).get("p");
  const index = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
  const P = PROJECTS[index];
  const mount = document.querySelector("[data-project]");

  /* ---------- monta a página ---------- */
  const img = (src, alt, cls = "", w = 1600) =>
    `<img class="${cls}" src="${esc(photo(src, w))}" alt="${esc(alt || "")}" loading="lazy">`;

  function chapter(n) {
    const c = P.chapters && P.chapters[n - 1];
    const title = c ? pick(c.title) : t(`ch.${n}.title`);
    const body = c ? pick(c.body) : t(`ch.${n}.body`);
    return `
      <section class="p-chapter grid snap reveal">
        <h2 class="p-chapter__title">${esc(title)}</h2>
        <p class="text p-chapter__body">${esc(body)}</p>
      </section>`;
  }

  function render() {
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const g = P.gallery || [];
    const meta = [
      ["project.scope", pick(P.scope)],
      ["project.sector", pick(P.sector)],
      ["project.year", P.year]
    ].filter(([, v]) => v);

    document.title = `${P.name} | Nives Studio`;

    mount.innerHTML = `
      <section class="p-intro snap" data-fit-box>
        <h1 class="giant p-title" data-fit data-fit-max="24"><span>${esc(P.name)}</span></h1>

        <div class="p-head grid">
          <p class="text p-desc">${esc(pick(P.intro) || t("project.intro"))}</p>
          <dl class="p-meta">
            ${meta.map(([k, v]) => `<div><dt class="label">${esc(t(k))}</dt><dd class="text">${esc(v)}</dd></div>`).join("")}
          </dl>
          <figure class="p-hero">
            <img src="${esc(P.image)}" alt="${esc(pick(P.alt))}" data-fallback="${esc(P.fallback || "")}">
          </figure>
        </div>
      </section>

      ${chapter(1)}

      ${g.length >= 2 ? `<div class="p-pair snap reveal">${img(g[0], "", "", 1200)}${img(g[1], "", "", 1200)}</div>` : ""}

      ${g[2] ? `<div class="p-panel snap reveal" style="--panel:${esc(P.panel || "#cfd4d6")}">${img(g[2], "", "", 1400)}</div>` : ""}

      ${chapter(2)}

      ${g.length >= 6 ? `
      <div class="p-slider snap reveal">
        <div class="p-slider__track" data-track tabindex="0">
          ${g.slice(3, 6).map((s) => `<figure class="p-slide">${img(s, "", "", 1600)}</figure>`).join("")}
        </div>
        <div class="p-slider__nav text">
          <button class="roll" type="button" data-slide="-1" data-i18n-aria="slider.prev" aria-label="${esc(t("slider.prev"))}">←</button>
          <span data-slide-count>1 / 3</span>
          <button class="roll" type="button" data-slide="1" data-i18n-aria="slider.next" aria-label="${esc(t("slider.next"))}">→</button>
        </div>
      </div>` : ""}

      ${chapter(3)}

      <nav class="p-next snap" aria-label="${esc(t("project.all"))}">
        <a class="p-next__item" href="project.html?p=${esc(prev.slug)}">
          <span class="label">← ${esc(t("project.prev"))}</span>
          <span class="giant-s roll">${esc(prev.name)}</span>
        </a>
        <a class="label p-next__all roll" href="index.html#work">${esc(t("project.all"))}</a>
        <a class="p-next__item p-next__item--r" href="project.html?p=${esc(next.slug)}">
          <span class="label">${esc(t("project.next"))} →</span>
          <span class="giant-s roll">${esc(next.name)}</span>
        </a>
      </nav>`;

    // se o link da foto principal falhar, usa o arquivo local
    mount.querySelectorAll("img[data-fallback]").forEach((im) => im.addEventListener("error", () => {
      if (im.dataset.fallback && !im.src.endsWith(im.dataset.fallback)) im.src = im.dataset.fallback;
    }));

    setupSlider();
    setupReveal();
  }

  /* ---------- carrossel ---------- */
  function setupSlider() {
    const track = mount.querySelector("[data-track]");
    if (!track) return;
    const slides = [...track.children];
    const count = mount.querySelector("[data-slide-count]");
    const current = () => Math.round(track.scrollLeft / (slides[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0)));
    mount.querySelectorAll("[data-slide]").forEach((b) => b.addEventListener("click", () => {
      const i = clamp(current() + +b.dataset.slide, 0, slides.length - 1);
      slides[i].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "start" });
    }));
    track.addEventListener("scroll", () => { count.textContent = `${current() + 1} / ${slides.length}`; }, { passive: true });
  }

  /* ---------- blocos entram ao aparecer ---------- */
  function setupReveal() {
    const els = mount.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  NV.start({ render });
})();
