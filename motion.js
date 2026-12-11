/* =========================================================
   STUDIO NIVES — motion.js
   Linguagem de movimento: editorial, tátil, cinematográfica.
   · cortina entre páginas (assinatura)
   · revelação de títulos por blocos e de imagens por máscara
   Durações e curvas ficam em style.css (:root, --t-* e --ease-*).
   Sem JS, ou com movimento reduzido, nada fica escondido.
   ========================================================= */
(() => {
  "use strict";
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.__motionReady = true;
  if (reduced) { root.classList.remove("motion", "curtain-in"); return; }
  root.classList.add("motion");
  const ms = v => parseFloat(getComputedStyle(root).getPropertyValue(v)) || 500;
  const curtain = document.querySelector(".curtain");

  /* ---------- revelações ao entrar na tela ---------- */
  /* imagens com máscara (clip-path) são observadas pelo elemento pai:
     um alvo totalmente recortado nunca "aparece" para o IntersectionObserver */
  const targets = new Map();
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    (targets.get(e.target) || []).forEach(el => el.classList.add("is-in"));
    targets.delete(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }) : null;

  function observe() {
    document.querySelectorAll("[data-reveal]:not(.is-in):not([data-observed])").forEach(el => {
      el.dataset.observed = "1";
      if (!io) return el.classList.add("is-in");
      const t = el.dataset.reveal === "media" ? el.parentElement : el;
      if (!targets.has(t)) { targets.set(t, []); io.observe(t); }
      targets.get(t).push(el);
    });
  }
  document.addEventListener("contentchange", observe);
  observe();

  /* ---------- cortina: entrada ---------- */
  function leave() {
    if (!root.classList.contains("curtain-in") || !curtain) return;
    try { sessionStorage.removeItem("nives-curtain"); } catch (e) {}
    requestAnimationFrame(() => {
      curtain.classList.add("is-leaving");
      setTimeout(() => { root.classList.remove("curtain-in"); curtain.classList.remove("is-leaving", "is-covering"); }, ms("--t-page") + 40);
    });
  }
  leave();
  /* voltar pelo navegador (página restaurada da memória): sem cortina presa */
  addEventListener("pageshow", e => {
    if (e.persisted && curtain) { curtain.classList.remove("is-covering", "is-leaving"); root.classList.remove("curtain-in"); }
  });

  /* ---------- cortina: saída (links internos para outra página) ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || !curtain || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download") || a.dataset.noTransition != null) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || /^(mailto:|tel:)/.test(href)) return;
    let url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;   // mesma página (âncora)
    e.preventDefault();
    try { sessionStorage.setItem("nives-curtain", "1"); } catch (_) {}
    curtain.classList.add("is-covering");
    setTimeout(() => { location.href = url.href; }, ms("--t-page"));
  });
})();
