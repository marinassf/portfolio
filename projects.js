/* =========================================================
   STUDIO NIVES — projects.js
   Dados e montagem das páginas de projeto (project.html?p=slug).

   COMO EDITAR
   - Textos: troque os "Placeholder" pelos textos reais (en = inglês, pt = português).
   - Imagens: hoje são fotos provisórias do Unsplash (carregadas da internet).
     Para usar as suas, salve em assets/work/ e troque cada item da lista
     "images" pelo caminho do arquivo, ex.: "assets/work/margem-01.jpg".
     Ordem das imagens: 0 capa · 1–2 primeiro par · 3 painel · 4–6 carrossel · 7–8 último par
   - panel / slider: cor de fundo dos blocos coloridos.
   ========================================================= */
const UNSPLASH = id => `https://images.unsplash.com/${id}?w=1800&q=80&auto=format&fit=crop`;

const PLACEHOLDER = {
  desc: { en: "Placeholder — one line on what this project is.", pt: "Placeholder — uma linha sobre o que é este projeto." },
  s1: { en: "Placeholder — two or three sentences on the client, the moment of the business and what they needed. Who the audience is and what the identity had to do.",
        pt: "Placeholder — duas ou três frases sobre o cliente, o momento do negócio e o que ele precisava. Quem é o público e o que a identidade precisava fazer." },
  s2: { en: "Placeholder — the idea behind the identity. Where it came from, what it means, and why it fits this brand and no other.",
        pt: "Placeholder — a ideia por trás da identidade. De onde ela veio, o que significa e por que serve para esta marca e não para outra." },
  s3: { en: "Placeholder — how the idea became a system: logo, typography, colour, graphic elements and the main applications.",
        pt: "Placeholder — como a ideia virou um sistema: logo, tipografia, cor, elementos gráficos e as principais aplicações." }
};
const TITLES = {
  en: ["The brief", "The idea", "The system"],
  pt: ["O briefing", "A ideia", "O sistema"]
};

const PROJECTS = [
  {
    slug: "margem", name: "Margem",
    type: { en: "Brand Identity", pt: "Identidade de Marca" }, role: { en: "Designer", pt: "Designer" }, year: "2026",
    panel: "#cfd4d6", slider: "#c3cad0",
    images: ["photo-1573848855919-9abecc93e456","photo-1519764340700-3db40311f21e","photo-1630734277837-ebe62757b6e0","photo-1532153975070-2e9ab71f1b14","photo-1623305465231-d884ce752d59","photo-1778567148288-233997494476","photo-1504198322253-cfa87a0ff25f","photo-1631270314738-e6f6827f8d9f","photo-1603189778854-74e82b487041"]
  },
  {
    slug: "stoop", name: "STOOP",
    type: { en: "Brand Identity", pt: "Identidade de Marca" }, role: { en: "Designer", pt: "Designer" }, year: "2026",
    panel: "#c9cfc6", slider: "#d3d6cf",
    images: ["photo-1686575131650-e02f84970212","photo-1574365569389-a10d488ca3fb","photo-1544816155-12df9643f363","photo-1794406345439-b7df3f5439af","photo-1630381260512-e3fe55c11973","photo-1663573690125-d326a87a2535","photo-1739949154765-f2a23bdfa3f4","photo-1592361557503-6bce04ec1375","photo-1735190093420-4ecee383badb"]
  },
  {
    slug: "ladeira", name: "Ladeira",
    type: { en: "Brand Identity", pt: "Identidade de Marca" }, role: { en: "Designer", pt: "Designer" }, year: "2026",
    panel: "#d3cfca", slider: "#c8cbd1",
    images: ["photo-1624567881801-a5a85867d990","photo-1628891439478-c613e85af7d6","photo-1718670013921-2f144aba173a","photo-1520587393050-c5298e1a8486","photo-1579724175242-0204ecac28cb","photo-1522743791393-522312deeebf","photo-1763451161341-e7df123c2d7f","photo-1565626424178-c699f6601afd","photo-1787228770216-669baf984e87"]
  },
  {
    slug: "media-tarde", name: "Media Tarde",
    type: { en: "Brand Identity", pt: "Identidade de Marca" }, role: { en: "Designer", pt: "Designer" }, year: "2026",
    panel: "#c6cdd8", slider: "#d6d2cb",
    images: ["photo-1595434091143-b375ced5fe5c","photo-1610458034932-dc165f29499e","photo-1686431984547-3f46779ba98e","photo-1603189778854-74e82b487041","photo-1669060699449-3d6ff88006a8","photo-1778567148288-233997494476","photo-1579724175242-0204ecac28cb","photo-1735190093420-4ecee383badb","photo-1763451161341-e7df123c2d7f"]
  }
];

(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const slug = new URLSearchParams(location.search).get("p") || PROJECTS[0].slug;
  const i = Math.max(0, PROJECTS.findIndex(p => p.slug === slug));
  const P = PROJECTS[i];
  const src = v => (v.startsWith("photo-") ? UNSPLASH(v) : v);
  const t = (o, lang) => (typeof o === "string" ? o : o[lang] || o.en);
  const LABELS = {
    en: { "l.type": "Project type", "l.role": "Role", "l.year": "Year", prev: "Previous", next: "Next", photos: "Provisional images — Unsplash" },
    pt: { "l.type": "Tipo de projeto", "l.role": "Função", "l.year": "Ano", prev: "Anterior", next: "Próximo", photos: "Imagens provisórias — Unsplash" }
  };

  const img = (n, cls = "") => `<img class="${cls}" src="${src(P.images[n])}" alt="${P.name}" loading="lazy" decoding="async">`;
  const text = (n, lang) => `
      <section class="pblock ptext">
        <h2 class="ptext__title">${TITLES[lang][n - 1]}</h2>
        <p class="ptext__body">${t(PLACEHOLDER["s" + n], lang)}</p>
        <span class="ptext__n">0${n}</span>
        ${n === 1 ? `<p class="ptext__credit">${LABELS[lang].photos}</p>` : ""}
      </section>`;
  const pair = (a, b) => `
      <div class="pblock ppair"><figure>${img(a)}</figure><figure>${img(b)}</figure></div>`;
  const panel = n => `
      <figure class="pblock ppanel" style="--bg:${P.panel}">${img(n)}</figure>`;
  const slider = (from, to, lang) => `
      <section class="pblock pslider" style="--bg:${P.slider}" data-slider>
        <div class="pslider__track">${[...Array(to - from + 1)].map((_, k) => `<figure class="pslider__slide">${img(from + k)}</figure>`).join("")}</div>
        <button type="button" class="pslider__btn pslider__btn--prev" aria-label="${LABELS[lang].prev}">←</button>
        <button type="button" class="pslider__btn pslider__btn--next" aria-label="${LABELS[lang].next}">→</button>
        <span class="pslider__count" data-count>1 / ${to - from + 1}</span>
      </section>`;

  function nextCards(lang) {
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    const card = (p, dir) => `
      <a class="pnext pnext--${dir}" href="project.html?p=${p.slug}">
        <span class="pnext__row"><span>${p.name}</span><span class="pnext__type">${t(p.type, lang)}</span></span>
        <img src="${src(p.images[0])}" alt="${p.name}" loading="lazy" decoding="async">
        <span class="pnext__arrow">${dir === "prev" ? "← " + LABELS[lang].prev : LABELS[lang].next + " →"}</span>
      </a>`;
    return card(prev, "prev") + card(next, "next");
  }

  let slide = 0;
  function render(lang) {
    document.title = `${P.name} — Studio Nives`;
    const map = { name: P.name, type: t(P.type, lang), role: t(P.role, lang), year: P.year, desc: t(PLACEHOLDER.desc, lang), ...LABELS[lang] };
    document.querySelectorAll("[data-p]").forEach(el => { el.textContent = map[el.dataset.p]; });
    const hero = $("[data-img='0']");
    if (hero && !hero.getAttribute("src")) { hero.src = src(P.images[0]); hero.alt = P.name; }

    $("[data-blocks]").innerHTML =
      text(1, lang) + pair(1, 2) + panel(3) + text(2, lang) + slider(4, 6, lang) + text(3, lang) + pair(7, 8);
    $("[data-next]").innerHTML = nextCards(lang);
    setupSlider();
  }

  function setupSlider() {
    const box = $("[data-slider]");
    if (!box) return;
    const track = $(".pslider__track", box), n = track.children.length, count = $("[data-count]", box);
    const go = k => {
      slide = (k + n) % n;
      track.style.transform = `translateX(${-slide * 100}%)`;
      count.textContent = `${slide + 1} / ${n}`;
    };
    $(".pslider__btn--prev", box).addEventListener("click", () => go(slide - 1));
    $(".pslider__btn--next", box).addEventListener("click", () => go(slide + 1));
    go(slide);
  }

  render(document.documentElement.lang.startsWith("pt") ? "pt" : "en");
  document.addEventListener("langchange", e => render(e.detail));
})();
