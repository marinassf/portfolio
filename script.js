/* =========================================================
   NIVES STUDIO — script.js (home)
   idioma · nome que encolhe até o header · faixa horizontal
   de projetos guiada pela rolagem · folhas que deslizam por cima ·
   accordions · copiar e-mail · rodapé revelado
   Dados em data.js; português em translations.js.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const L = () => (root.lang.startsWith("pt") ? "pt" : "en");
  const tx = o => (o == null ? null : typeof o === "string" ? o : o[L()] || o.en);
  const pad = n => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* abrindo direto do disco (file://): pastas viram .../index.html */
  if (location.protocol === "file:") {
    $$("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (/^(https?:|mailto:|#)/.test(h)) return;
      const [path, rest = ""] = h.split(/(?=[?#])/);
      if (path.endsWith("/")) a.setAttribute("href", path + "index.html" + rest);
    });
  }

  /* =========================================================
     IDIOMA — inglês no HTML, português em translations.js
     ========================================================= */
  const EN = {};
  $$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
  const EN_ATTR = {};
  $$("[data-i18n-attr]").forEach(el => el.dataset.i18nAttr.split(";").forEach(p => {
    const [attr, key] = p.split(":"); EN_ATTR[key] = el.getAttribute(attr);
  }));
  const PT = typeof I18N_PT === "object" ? I18N_PT : {};
  function applyLang(lang) {
    const dict = lang === "pt" ? PT : EN;
    $$("[data-i18n]").forEach(el => {
      const v = dict[el.dataset.i18n] ?? EN[el.dataset.i18n];
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    $$("[data-i18n-attr]").forEach(el => el.dataset.i18nAttr.split(";").forEach(p => {
      const [attr, key] = p.split(":"); el.setAttribute(attr, (lang === "pt" ? PT[key] : EN_ATTR[key]) || EN_ATTR[key]);
    }));
    root.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    store.set("nives-lang", lang);
    renderWork(); renderDisciplines();
    layout();
  }
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  /* =========================================================
     PROJETOS — cópias na faixa (3 por projeto) e índice
     ========================================================= */
  const PJ = typeof PROJECTS === "object" ? PROJECTS : [];
  const track = $("[data-track]"), indexEl = $("[data-index]"), strip = $("[data-strip]");
  /* alturas e proporções variadas, alinhadas pela base, como cópias sobre a mesa */
  const SHAPE = [[50, "4 / 5"], [40, "3 / 4"], [56, "1 / 1"], [36, "5 / 6"], [46, "4 / 3"], [54, "4 / 5"],
                 [38, "3 / 4"], [50, "6 / 5"], [42, "4 / 5"], [55, "1 / 1"], [36, "3 / 4"], [48, "5 / 4"]];
  function plates() {
    const out = [];
    PJ.forEach(p => {
      const extra = (p.blocks || []).flatMap(b => (b.src ? [].concat(b.src) : [])).filter(Boolean);
      [p.thumb, p.cover, extra[1]].filter(Boolean).forEach(src => out.push({ p, src }));
    });
    return out;
  }
  const img = (src, fb, w, alt) =>
    `<img src="${imgSrc(src, w)}" alt="${alt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fb}'">`;

  function renderWork() {
    if (!track) return;
    const list = plates();
    track.innerHTML = list.map(({ p, src }, i) => {
      const [h, r] = SHAPE[i % SHAPE.length];
      const first = list.findIndex(x => x.p === p) === i;
      return `<a class="plate" href="project.html?p=${p.slug}" style="--ph:${h}vh;--r:${r}" ${first ? "" : 'tabindex="-1"'} aria-label="${p.name}">
        <span class="plate__cap m"><span class="muted">${pad(i + 1)}</span><span>${p.name}</span></span>
        <span class="plate__print">${i === 2 ? '<span class="plate__tape tape" aria-hidden="true"></span>' : ""}<span class="plate__pic">${img(src, p.fallback, 1200, first ? "" : "")}</span></span>
      </a>`;
    }).join("");
    const head = { en: ["Category", "Year"], pt: ["Categoria", "Ano"] }[L()];
    indexEl.innerHTML = PJ.map((p, i) => `
      <a class="ix" href="project.html?p=${p.slug}">
        <span class="m muted">${pad(i + 1)}</span>
        <span class="ix__name">${p.name}</span>
        <span class="m ix__cat"><span class="muted">${head[0]}</span> ${tx(p.discipline) || "—"}</span>
        <span class="m"><span class="muted">${head[1]}</span> ${p.year || "—"}</span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`).join("");
  }

  /* Grid / Index — lembrado entre visitas */
  let view = store.get("nives-view") === "index" ? "index" : "grid";
  function setView(v) {
    view = v;
    strip.hidden = v !== "grid";
    $(".work__progress").hidden = v !== "grid";
    indexEl.hidden = v !== "index";
    $$("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
    store.set("nives-view", v);
    layout();
  }
  $$("[data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));

  /* =========================================================
     DISCIPLINAS — accordions a partir de data.js
     ========================================================= */
  function renderDisciplines() {
    const box = $("[data-disciplines]");
    if (!box || typeof DISCIPLINES !== "object") return;
    const open = $$("details[open]", box).map(d => d.dataset.id);
    box.innerHTML = DISCIPLINES.map(d => `
      <details class="acc__item" data-id="${d.id}" ${open.includes(d.id) ? "open" : ""}>
        <summary class="acc__q"><span>${tx(d.name)}</span><span class="acc__sign" aria-hidden="true"></span></summary>
        <div class="acc__a"><ul>${d.items.filter(it => it[0] !== "other").map(it => `<li>${L() === "pt" ? it[2] : it[1]}</li>`).join("")}</ul></div>
      </details>`).join("");
    bindAccordions(box);
  }
  function bindAccordions(scope = document) {
    $$(".acc__item", scope).forEach(d => {
      if (d.dataset.bound) return;
      d.dataset.bound = "1";
      $("summary", d).addEventListener("click", e => {
        e.preventDefault();
        if (d.dataset.anim) return;
        const single = d.closest("[data-acc-single]");
        if (!d.open && single) $$(".acc__item[open]", single).forEach(o => o !== d && toggle(o, false));
        toggle(d, !d.open);
      });
    });
  }
  function toggle(el, open) {
    const b = $(".acc__a", el);
    if (reduced) { el.open = open; return layout(); }
    el.dataset.anim = "1";
    const start = open ? 0 : b.offsetHeight;
    if (open) el.open = true;
    const end = open ? b.scrollHeight : 0;
    const anim = b.animate([{ height: start + "px" }, { height: end + "px" }], { duration: 420, easing: "cubic-bezier(.22,.61,.36,1)" });
    anim.onfinish = () => { if (!open) el.open = false; delete el.dataset.anim; layout(); };
  }

  /* =========================================================
     ARQUIVO — pastas com abas (serviços e FAQ)
     ========================================================= */
  const fileEls = $$("[data-file]");
  let order = fileEls.map((_, i) => i).reverse();          // do fundo para a frente: a pasta 0 começa na frente
  const front = () => fileEls[order[order.length - 1]];
  function arrangeFiles() {
    order.forEach((idx, k) => {
      const el = fileEls[idx], depth = order.length - 1 - k, isFront = depth === 0;
      el.style.setProperty("--depth", depth);
      el.classList.toggle("is-front", isFront);
      $(".file__tab", el).setAttribute("aria-expanded", String(isFront));
      const body = $(".file__body", el);
      body.inert = !isFront;
      body.setAttribute("aria-hidden", String(!isFront));
    });
    measureFiles();
  }
  function measureFiles() {
    const box = $("[data-files]"), f = front();
    if (!box || !f) return;
    const body = $(".file__body", f), tab = $(".file__tab", f);
    const step = (parseFloat(getComputedStyle(box).getPropertyValue("--step")) || 0) * (fileEls.length - 1);   // a pasta da frente é a mais baixa
    box.style.setProperty("--body-h", body.offsetHeight + "px");
    box.style.setProperty("--box-h", step + tab.offsetHeight + body.offsetHeight + "px");
  }
  function chooseFile(i, focus) {
    const el = fileEls[i];
    if (!el || el === front()) return;
    order = order.filter(x => x !== i).concat(i);
    if (!reduced) { el.classList.remove("is-lifting"); void el.offsetWidth; el.classList.add("is-lifting"); setTimeout(() => el.classList.remove("is-lifting"), 600); }
    arrangeFiles();
    layout();
    if (focus) $(".file__tab", el).focus();
  }
  fileEls.forEach((el, i) => $(".file__tab", el).addEventListener("click", () => chooseFile(i)));
  /* a altura da pasta da frente muda quando uma pergunta abre: o arquivo acompanha */
  if ("ResizeObserver" in window) {
    let raf = 0;
    const ro = new ResizeObserver(() => { measureFiles(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => layout()); });
    fileEls.forEach(el => ro.observe($(".file__body", el)));
  }

  /* =========================================================
     COPIAR E-MAIL
     ========================================================= */
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const label = $("[data-copy-label]", btn), live = $("[data-copy-live]");
    let ok = false;
    try { await navigator.clipboard.writeText(btn.dataset.copy); ok = true; } catch (e) {}
    const msg = ok ? UI[L()].copied : UI[L()].copyFail;
    label.textContent = msg; if (live) live.textContent = msg;
    btn.classList.toggle("is-done", ok);
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { label.textContent = UI[L()].copy; btn.classList.remove("is-done"); }, 1800);
  }));

  /* =========================================================
     LAYOUT DA ROLAGEM
     ========================================================= */
  const header = $("[data-header]"), wm = $("[data-wordmark]"), slot = $("[data-mark-slot]");
  const work = $("[data-work]"), footer = $("[data-footer]");
  const wide = () => innerWidth > 760;
  let M = {};   // medidas guardadas

  function layout() {
    if (!work) return;
    /* nome do hero: vivo só com movimento */
    root.classList.toggle("wm-live", !reduced);
    /* faixa presa: só em telas largas, com movimento e na vista Grid */
    const pin = !reduced && wide() && view === "grid";
    root.classList.toggle("pin-live", pin);
    track.style.transform = "";
    if (pin) {
      const vh = innerHeight;
      const dist = Math.max(0, track.scrollWidth - innerWidth);
      M.dist = dist;
      work.style.setProperty("--work-h", (vh + dist + vh) + "px");   // + uma tela para a folha azul subir por cima
    } else work.style.removeProperty("--work-h");
    measureFiles();
    /* folhas: presas pelo pé, para a próxima deslizar por cima */
    $$("[data-sheet]").forEach(s => s.style.setProperty("--stick", Math.min(0, innerHeight - s.offsetHeight) + "px"));
    /* rodapé revelado por baixo */
    root.classList.remove("has-footer-reveal");
    const fh = footer.offsetHeight;
    root.style.setProperty("--footer-h", fh + "px");
    root.classList.toggle("has-footer-reveal", fh < innerHeight - 40 && wide());
    /* nome: posição inicial e alvo no header */
    wm.style.transform = "";
    const a = wm.getBoundingClientRect(), b = slot.getBoundingClientRect();
    M.wm = { x: b.left - a.left, y: b.top - a.top, s: b.width / a.width };
    onScroll();
  }

  const ease = t => 1 - Math.pow(1 - t, 3);
  function onScroll() {
    const y = scrollY;
    /* 1. o nome encolhe e sobe até o header */
    if (root.classList.contains("wm-live") && M.wm) {
      const p = ease(clamp(y / (innerHeight * .55), 0, 1));
      const s = 1 + (M.wm.s - 1) * p;
      wm.style.transform = `translate(${M.wm.x * p}px, ${M.wm.y * p}px) scale(${s})`;
      header.classList.toggle("is-solid", p > .98);
    } else header.classList.toggle("is-solid", y > 8);

    /* 2. a faixa corre para a esquerda enquanto a página desce */
    if (root.classList.contains("pin-live") && M.dist) {
      const top = work.offsetTop;
      const p = clamp((y - top) / M.dist, 0, 1);
      track.style.transform = `translate3d(${-p * M.dist}px,0,0)`;
      work.style.setProperty("--p", p);
      /* cada cópia num ritmo levemente diferente */
      const vw = innerWidth;
      $$(".plate", track).forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const c = (r.left + r.width / 2) / vw - .5;           // -0.5 (esquerda) … 0.5 (direita)
        const k = [10, -14, 18, -8, 14, -18, 8, -12, 16, -10, 12, -16][i % 12];
        el.style.transform = `translate3d(0, ${(c * k).toFixed(1)}px, 0)`;
      });
    }

    /* 3. menu: seção atual · o header sai de cena no rodapé */
    const atFooter = document.documentElement.scrollHeight - (y + innerHeight) < (footer.offsetHeight * .6);
    let id = null;
    $$("main [data-section]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .45) id = s.dataset.section; });
    if (atFooter) id = "contact";
    $$("[data-nav]").forEach(a => a.dataset.nav === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    const away = atFooter && root.classList.contains("has-footer-reveal");
    header.classList.toggle("is-away", away);
    root.classList.toggle("header-away", away);   // o nome sai junto com o header
  }

  /* links do menu: na faixa presa, "Work" leva ao começo dela */
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = $(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    if (a.getAttribute("href") === "#faq") chooseFile(2);
    const y = a.getAttribute("href") === "#contact" ? document.documentElement.scrollHeight : t.getBoundingClientRect().top + scrollY;
    scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }));

  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(layout, 120); });
  addEventListener("load", layout);

  function start() {
    arrangeFiles();
    if (location.hash === "#faq") chooseFile(2);
    applyLang(store.get("nives-lang") === "pt" ? "pt" : "en");
    bindAccordions();
    setView(view);
    requestAnimationFrame(() => root.classList.add("is-ready"));
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
