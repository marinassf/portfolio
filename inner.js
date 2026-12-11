/* =========================================================
   STUDIO NIVES — script.js
   Comportamento comum a todas as páginas:
   idioma · header e seção ativa · menu do celular · projetos (grid/index) ·
   accordions · copiar e-mail · links que rolam · relógio · footer revelado
   Os dados vêm de data.js e translations.js.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;

  /* papel escaneado: se assets/paper.jpg existir, ele substitui o grão */
  (() => {
    const css = document.querySelector('link[href*="style.css"]');
    if (!css) return;
    const img = new Image();
    img.onload = () => document.documentElement.classList.add("has-paper");
    img.src = new URL("assets/paper.jpg", css.href).href;
  })();
  root.classList.add("js");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const L = () => (root.lang.startsWith("pt") ? "pt" : "en");
  const tx = o => (o == null ? null : typeof o === "string" ? o : o[L()] || o.en);
  window.NIVES = { $, $$, L, tx, store, reduced };

  /* ---------- Abrindo o site direto do disco (file://): pastas viram .../index.html ---------- */
  if (location.protocol === "file:") {
    $$("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (/^(https?:|mailto:|#)/.test(h)) return;
      const [path, rest = ""] = h.split(/(?=[?#])/);
      if (path.endsWith("/") || path === "..") a.setAttribute("href", (path === ".." ? "../" : path) + "index.html" + rest);
    });
  }

  /* =========================================================
     IDIOMA — o inglês está no HTML, o português em translations.js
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
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
    rollAll();
    fitWord();
  }
  function setLang(lang, animate) {
    if (!animate || reduced) return applyLang(lang);
    root.classList.add("is-switching");                  // feedback discreto: o texto apaga e volta
    setTimeout(() => { applyLang(lang); requestAnimationFrame(() => root.classList.remove("is-switching")); }, 160);
  }
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang, true)));

  /* =========================================================
     LINKS — letras que rolam no hover (só links de texto puro)
     ========================================================= */
  function rollify(a) {
    if (a.querySelector(".roll") || a.children.length) return;
    const text = a.textContent.replace(/\s+/g, " ").trim();
    if (!text) return;
    const esc = c => (c === " " ? "&nbsp;" : c.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m])));
    const letters = [...text].map((c, i) => `<span style="--d:${i}">${esc(c)}</span>`).join("");
    if (getComputedStyle(a).textDecorationLine.includes("underline")) a.classList.add("roll-u");
    a.setAttribute("aria-label", text);
    a.innerHTML = `<span class="roll" aria-hidden="true"><span class="roll__a">${letters}</span><span class="roll__b">${letters}</span></span>`;
  }
  function rollAll() { /* desativado: os links seguem o comportamento da home */ }

  /* =========================================================
     HEADER — fundo ao rolar · seção atual no menu
     ========================================================= */
  const header = $("[data-header]");
  const onScrollHeader = () => header && header.classList.toggle("is-scrolled", scrollY > 8);
  const navLinks = $$("[data-nav]");
  function activeNav() {
    if (!navLinks.length) return;
    let id = null;
    $$("main [data-section]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .45) id = s.dataset.section; });
    if (atFooter()) id = "contact";
    navLinks.forEach(a => a.dataset.nav === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }

  /* menu do celular */
  const menu = $("[data-menu]"), openBtn = $("[data-menu-open]");
  function openMenu() {
    if (!menu) return;
    menu.hidden = false; document.body.style.overflow = "hidden";
    openBtn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open")));
    $("[data-menu-close]", menu).focus();
  }
  function closeMenu(focusBack = true) {
    if (!menu || menu.hidden) return;
    menu.classList.remove("is-open"); document.body.style.overflow = "";
    openBtn.setAttribute("aria-expanded", "false");
    setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 300);
    if (focusBack) openBtn.focus();
  }
  openBtn && openBtn.addEventListener("click", openMenu);
  menu && $("[data-menu-close]", menu).addEventListener("click", () => closeMenu());
  menu && $$("[data-menu-link]", menu).forEach(a => a.addEventListener("click", () => closeMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  /* =========================================================
     PROJETOS — Grid e Index (a partir de PROJECTS em data.js)
     ========================================================= */
  const gridEl = $("[data-grid]"), indexEl = $("[data-index]");
  const PJ = typeof PROJECTS === "object" ? PROJECTS : [];
  const pad = n => String(n).padStart(2, "0");
  const metaLine = p => [tx(p.discipline), p.year].filter(Boolean).join(" · ");
  const imgTag = (p, w, cls = "", lazy = true) =>
    `<img class="${cls}" src="${imgSrc(p.thumb, w)}" alt="" ${lazy ? 'loading="lazy"' : ""} decoding="async" onerror="this.onerror=null;this.src='${p.fallback}'">`;

  function renderWork() {
    if (!gridEl) return;
    gridEl.innerHTML = PJ.map((p, i) => `
      <a class="wk" href="project.html?p=${p.slug}" aria-label="${pad(i + 1)} ${p.name}">
        <figure class="wk__img media" data-reveal="media">${imgTag(p, 1400)}</figure>
        <span class="wk__cap"><span class="wk__n">${pad(i + 1)}</span><span>${p.name}</span><span class="wk__meta">${metaLine(p)}</span><span class="arrow" aria-hidden="true">→</span></span>
      </a>`).join("");
    const head = { en: ["No.", "Project", "Category", "Year"], pt: ["Nº", "Projeto", "Categoria", "Ano"] }[L()];
    $("[data-index-list]").innerHTML =
      `<div class="ix-head" aria-hidden="true"><span>${head[0]}</span><span>${head[1]}</span><span class="ix__cat">${head[2]}</span><span>${head[3]}</span><span></span></div>` +
      PJ.map((p, i) => `
      <a class="ix" role="listitem" href="project.html?p=${p.slug}" data-i="${i}">
        <span class="ix__n">${pad(i + 1)}</span>${imgTag(p, 200, "ix__thumb")}
        <span class="ix__name">${p.name}</span>
        <span class="ix__cat">${tx(p.discipline) || "—"}</span>
        <span class="ix__year">${p.year || "—"}</span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`).join("");
    const prev = $("[data-preview]");
    if (!prev.children.length) prev.innerHTML = PJ.map((p, i) => imgTag(p, 1000, i === 0 ? "is-on" : "", false)).join("");
    const show = i => {
      $$("img", prev).forEach((im, k) => im.classList.toggle("is-on", k === i));
      $$(".ix", indexEl).forEach((r, k) => r.classList.toggle("is-active", k === i));
    };
    $$(".ix", indexEl).forEach(r => {
      const i = +r.dataset.i;
      if (canHover) r.addEventListener("mouseenter", () => show(i));
      r.addEventListener("focus", () => show(i));
    });
    show(0);
    if (gridEl.dataset.rendered) $$("[data-reveal]", gridEl).forEach(e => e.classList.add("is-in")); // troca de idioma: sem revelar de novo
    gridEl.dataset.rendered = "1";
    document.dispatchEvent(new CustomEvent("contentchange"));
  }

  /* alternância Grid / Index: animada, sem recarregar, lembrada entre visitas */
  function setView(view, animate) {
    if (!gridEl) return;
    const btn = $(`[data-view="${view}"]`);
    const before = btn.getBoundingClientRect().top;
    const apply = () => {
      gridEl.hidden = view !== "grid";
      indexEl.hidden = view !== "index";
      $$("[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
      const after = btn.getBoundingClientRect().top;       // mantém o botão no mesmo lugar da tela
      if (animate && Math.abs(after - before) > 1) scrollBy(0, after - before);
      store.set("nives-view", view);
      document.dispatchEvent(new CustomEvent("contentchange"));
    };
    const box = $("[data-views]");
    if (!animate || reduced) return apply();
    box.classList.add("is-swapping");
    setTimeout(() => { apply(); requestAnimationFrame(() => box.classList.remove("is-swapping")); }, 220);
  }
  $$("[data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view, true)));

  /* =========================================================
     DISCIPLINAS (accordions de Graphic Design, a partir de data.js)
     ========================================================= */
  function renderDisciplines() {
    const box = $("[data-disciplines]");
    if (!box || typeof DISCIPLINES !== "object") return;
    const openIds = $$("details[open]", box).map(d => d.dataset.id);
    box.innerHTML = DISCIPLINES.map((d, i) => `
      <details class="acc__item" data-id="${d.id}" ${openIds.includes(d.id) ? "open" : ""}>
        <summary class="acc__q"><span class="acc__n">${pad(i + 1)}</span><span>${tx(d.name)}</span><span class="acc__sign" aria-hidden="true"></span></summary>
        <div class="acc__a"><ul>${d.items.filter(it => it[0] !== "other").map(it => `<li>${L() === "pt" ? it[2] : it[1]}</li>`).join("")}</ul></div>
      </details>`).join("");
    bindAccordions(box);
  }

  /* =========================================================
     ACCORDION — altura animada, sem saltos
     ========================================================= */
  function bindAccordions(scope = document) {
    $$(".acc__item", scope).forEach(d => {
      if (d.dataset.bound) return;
      d.dataset.bound = "1";
      const sum = $("summary", d), body = $(".acc__a", d);
      sum.addEventListener("click", e => {
        e.preventDefault();
        if (d.dataset.anim) return;
        const single = d.closest("[data-acc-single]");
        if (!d.open && single) $$(".acc__item[open]", single).forEach(o => o !== d && toggle(o, false));
        toggle(d, !d.open);
      });
      function toggle(el, open) {
        const b = $(".acc__a", el);
        if (reduced) { el.open = open; return; }
        el.dataset.anim = "1";
        const start = open ? 0 : b.offsetHeight;
        if (open) el.open = true;
        const end = open ? b.scrollHeight : 0;
        const anim = b.animate([{ height: start + "px" }, { height: end + "px" }],
          { duration: parseFloat(getComputedStyle(root).getPropertyValue("--t-acc")) || 420, easing: "cubic-bezier(.22,.61,.36,1)" });
        anim.onfinish = () => { if (!open) el.open = false; delete el.dataset.anim; };
      }
      d._toggle = toggle;
      if (body) body.style.overflow = "hidden";
    });
  }

  /* índice dos serviços: marca o serviço que está na tela */
  const svcLinks = $$("[data-svc-link]");
  if (svcLinks.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) svcLinks.forEach(a => a.classList.toggle("is-active", a.dataset.svcLink === e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$("[data-svc]").forEach(s => io.observe(s));
  }

  /* =========================================================
     COPIAR E-MAIL
     ========================================================= */
  /* clicar no e-mail copia o endereço e mostra um balão (igual à home) */
  $$("[data-copy]").forEach(el => el.addEventListener("click", async e => {
    e.preventDefault();
    let ok = false;
    try { await navigator.clipboard.writeText(el.dataset.copy); ok = true; }
    catch (err) {
      const t = document.createElement("textarea"); t.value = el.dataset.copy; document.body.append(t); t.select();
      try { ok = document.execCommand("copy"); } catch (_) {} t.remove();
    }
    const msg = ok ? UI[L()].copied : UI[L()].copyFail;
    let b = el.querySelector(".bubble");
    if (!b) { b = document.createElement("span"); b.className = "bubble"; b.setAttribute("aria-hidden", "true"); el.append(b); }
    b.textContent = msg;
    requestAnimationFrame(() => b.classList.add("is-on"));
    const live = $("[data-copy-live]"); if (live) live.textContent = msg;
    clearTimeout(el._t);
    el._t = setTimeout(() => b.classList.remove("is-on"), 1600);
  }));

  /* =========================================================
     RELÓGIO + STATUS DO ESTÚDIO (GMT−4 · seg–sex, 9h–12h e 14h–20h)
     ========================================================= */
  const TZ = "America/Cuiaba";
  function clock() {
    const pill = $("[data-pill]");
    if (!pill) return;
    const pt = L() === "pt", now = new Date();
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", hourCycle: "h23" })
      .formatToParts(now).map(p => [p.type, p.value]));
    const day = parts.weekday, h = +parts.hour;
    const weekend = day === "Sat" || day === "Sun";
    const key = weekend || h < 9 || h >= 20 ? "closed" : h >= 12 && h < 14 ? "lunch" : "open";
    pill.classList.toggle("is-open", key === "open");
    $("[data-clock-short]", pill).textContent = now.toLocaleTimeString(pt ? "pt-BR" : "en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
    $("[data-pill-state]", pill).textContent = UI[pt ? "pt" : "en"][key];
  }
  clock(); setInterval(clock, 15000);

  /* =========================================================
     FOOTER — revelado por baixo do conteúdo (quando cabe na tela)
     ========================================================= */
  const footer = $("[data-footer]");
  function layoutFooter() {
    if (!footer) return;
    root.classList.remove("has-footer-reveal");
    const h = footer.offsetHeight;
    const fits = h < innerHeight - 40 && innerWidth > 640;
    root.style.setProperty("--footer-h", h + "px");
    root.classList.toggle("has-footer-reveal", fits);
  }
  function atFooter() {
    const f = $(".footer");
    if (!f) return false;
    if (root.classList.contains("has-footer-reveal"))
      return document.documentElement.scrollHeight - (scrollY + innerHeight) < f.offsetHeight * .6;
    return f.getBoundingClientRect().top < innerHeight * .6;
  }
  function pillVisibility() {
    const pill = $("[data-pill]");
    if (pill) pill.classList.toggle("is-shown", !atFooter());
  }

  /* assinatura do footer na largura exata da página */
  function fitWord() {
    const w = $("[data-fit-word]");
    if (!w) return;
    w.style.fontSize = "100px";
    const box = w.parentElement, cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    w.style.display = "inline-block";
    const nat = w.getBoundingClientRect().width;
    w.style.display = "block";
    w.style.fontSize = Math.floor(100 * avail / nat * 0.995) + "px";
  }

  /* =========================================================
     INÍCIO
     ========================================================= */
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollHeader(); pillVisibility(); activeNav(); ticking = false; });
  }, { passive: true });
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { fitWord(); layoutFooter(); pillVisibility(); }, 120); });

  document.addEventListener("langchange", () => { renderWork(); renderDisciplines(); clock(); layoutFooter(); });

  function start() {
    renderWork();
    renderDisciplines();
    bindAccordions();
    setView(store.get("nives-view") === "index" ? "index" : "grid", false);
    const saved = store.get("nives-lang");
    applyLang(saved === "pt" ? "pt" : "en");
    fitWord(); layoutFooter(); onScrollHeader(); pillVisibility(); activeNav();
    root.classList.add("is-ready");
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
