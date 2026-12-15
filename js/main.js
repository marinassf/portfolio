/* =========================================================
   NIVES STUDIO — main.js (home)
   Estrutura do Studio25, com o sistema do Nives:
   · nome gigante (NIVES sólido, STUDIO em giz de cera) que se espalha ao rolar
   · frase curta com a elipse vermelha
   · cada seção ocupa uma tela inteira e a rolagem para em cada uma
   · projetos: só a foto, clicável (uma inteira, duas lado a lado…)
   O que é comum às páginas está em common.js.
   ========================================================= */

(() => {
  const { clamp, esc, reduceMotion } = NV;
  const intro = document.querySelector(".intro");
  const tilesEl = document.querySelector("[data-tiles]");

  /* ---------- projetos: uma tela por vez ---------- */
  // ritmo das telas: 1 foto inteira · 2 lado a lado · 1 inteira · 2 lado a lado…
  function rows() {
    const out = [];
    let i = 0, full = true;
    while (i < PROJECTS.length) {
      const n = full ? 1 : Math.min(2, PROJECTS.length - i);
      out.push(PROJECTS.slice(i, i + n));
      i += n; full = !full;
    }
    return out;
  }

  function render() {
    tilesEl.innerHTML = rows().map((row) => `
      <section class="screen screen--${row.length === 1 ? "full" : "pair"}">
        ${row.map((p) => {
          const full = row.length === 1;
          const src = p.cover ? photo(p.cover, full ? 2400 : 1400, full ? 1500 : 1700) : p.image;
          return `
          <a class="tile" href="project.html?p=${encodeURIComponent(p.slug)}" aria-label="${esc(p.name)}">
            <img src="${esc(src)}" alt="${esc(pick(p.alt))}" loading="lazy"${p.fallback ? ` data-fallback="${esc(p.fallback)}"` : ""}>
          </a>`;
        }).join("")}
      </section>`).join("");
    tilesEl.querySelectorAll("img[data-fallback]").forEach((img) => img.addEventListener("error", () => {
      if (!img.src.endsWith(img.dataset.fallback)) img.src = img.dataset.fallback;
    }));
    reveal();
  }

  /* ---------- fotos sobem ao aparecer ---------- */
  function reveal() {
    const els = document.querySelectorAll(".tile");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- rolagem: o nome se espalha ---------- */
  function scroll() {
    if (reduceMotion) return;
    const p = clamp(window.scrollY / (window.innerHeight * 0.9));
    intro.style.setProperty("--p", (p * p).toFixed(4));
  }

  /* ---------- letras desenhadas (hover no NIVES STUDIO) ----------
     Sempre há um trecho de 2–3 letras "desenhado à mão" (fonte nv engrossada,
     com textura de pincel seco / giz de cera), trocando de traço ~7 vezes por
     segundo; a cada 3 s o trecho muda de lugar. No computador, a letra sob
     o mouse também se desenha e volta 2 s depois que o mouse sai.
     Os filtros são criados aqui, na escala do tamanho atual das letras. */
  function handLetters() {
    const word = document.querySelector(".intro__word");
    const letters = [...document.querySelectorAll(".intro__word .hw > span")];
    if (!word || !letters.length) return;
    letters.forEach((el) => { el.dataset.c = el.textContent.trim().toUpperCase(); });

    const NS = "http://www.w3.org/2000/svg";
    const defs = document.querySelector("svg.defs");
    const STYLES = [
      // [engrossar, frequência da textura (x y), contraste, limiar, tremor]
      [0.030, "0.035 0.6", 7, 3.6, 0.018],   // pincel seco
      [0.040, "0.02 0.3",  6, 3.2, 0.024],   // pincel carregado
      [0.024, "0.9",       6, 3.4, 0.012],   // giz de cera
      [0.034, "0.05 0.9",  7, 3.9, 0.020],   // carvão
    ];
    const SEEDS = [3, 11, 23];
    const ids = [];
    let builtFor = 0;

    function build() {
      const size = parseFloat(getComputedStyle(word).fontSize);
      if (Math.abs(size - builtFor) < 4) return;
      builtFor = size;
      defs.querySelectorAll("filter[id^=hd-]").forEach((f) => f.remove());
      ids.length = 0;
      const k = size / 320;  // parâmetros pensados para letras de ~320px
      const small = size < 200;           // celular: traço mais grosso e textura mais fechada
      const g = small ? 1.7 : 1, c = small ? .8 : 0;
      STYLES.forEach(([grow, freq, contrast, cut, wob], i) => SEEDS.forEach((seed, j) => {
        const id = `hd-${i}${j}`;
        const fq = freq.split(" ").map((v) => (v / Math.max(k, .5)).toFixed(4)).join(" ");
        const f = document.createElementNS(NS, "filter");
        f.setAttribute("id", id);
        f.setAttribute("x", "-20%"); f.setAttribute("y", "-20%");
        f.setAttribute("width", "140%"); f.setAttribute("height", "140%");
        f.setAttribute("color-interpolation-filters", "sRGB");
        f.innerHTML = `
          <feMorphology in="SourceGraphic" operator="dilate" radius="${(grow * g * size).toFixed(1)}" result="fat"/>
          <feTurbulence type="fractalNoise" baseFrequency="${(0.012 / k).toFixed(4)}" numOctaves="2" seed="${seed + 40}" result="w"/>
          <feDisplacementMap in="fat" in2="w" scale="${(wob * size).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="wob"/>
          <feTurbulence type="fractalNoise" baseFrequency="${fq}" numOctaves="3" seed="${seed}" result="tex"/>
          <feColorMatrix in="tex" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -${contrast} 0 0 0 ${cut + c}" result="mask"/>
          <feTurbulence type="fractalNoise" baseFrequency="${(0.7 / k).toFixed(4)}" numOctaves="1" seed="${seed + 7}" result="n"/>
          <feDisplacementMap in="wob" in2="n" scale="${(0.012 * size).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="edge"/>
          <feComposite in="edge" in2="mask" operator="in"/>`;
        defs.appendChild(f);
        ids.push(id);
      }));
    }

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = new Map();
    const rnd = (a, b) => a + Math.random() * (b - a);
    const frame = (el) => {
      el.style.filter = `url(#${ids[(Math.random() * ids.length) | 0]})`;
      el.style.setProperty("--hr", `${rnd(-5, 5).toFixed(1)}deg`);
      el.style.setProperty("--hx", `${rnd(-3, 3).toFixed(1)}%`);
      el.style.setProperty("--hs", rnd(.94, 1.05).toFixed(2));
    };
    const on = (el) => {
      clearTimeout(active.get(el));
      if (!el.classList.contains("is-hand")) { el.classList.add("is-hand"); frame(el); }
      active.set(el, null);
    };
    const off = (el, wait) => {
      clearTimeout(active.get(el));
      active.set(el, setTimeout(() => {
        el.classList.remove("is-hand");
        el.style.filter = "";
        active.delete(el);
      }, wait));
    };

    build();
    addEventListener("resize", () => { clearTimeout(build.t); build.t = setTimeout(build, 200); });
    if (!still) setInterval(() => active.forEach((_, el) => frame(el)), 140);

    // sempre há um trecho de 2–3 letras desenhado; a cada 3 s ele muda de lugar
    let last = -1;
    const auto = () => {
      if (window.scrollY > innerHeight * .6) return;
      let start;
      do { start = (Math.random() * (letters.length - 2)) | 0; } while (Math.abs(start - last) < 2);
      last = start;
      letters.slice(start, start + 2 + (Math.random() * 2 | 0)).forEach((el) => { on(el); off(el, 2900); });
    };
    setTimeout(auto, 900);
    setInterval(auto, 3000);

    // e, no computador, a letra sob o mouse também se desenha
    if (matchMedia("(hover: hover)").matches) {
      letters.forEach((el) => {
        el.addEventListener("pointerenter", () => on(el));
        el.addEventListener("pointerleave", () => off(el, 2000));
      });
    }
  }

  NV.start({ render, scroll });
  handLetters();
})();
