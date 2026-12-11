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
    if (clockEl) { tick(); paintWeather(); }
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
    $("[data-workfoot]").hidden = v !== "grid";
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
     COPIAR E-MAIL — clicar no endereço copia e mostra um balão
     ========================================================= */
  $$("[data-copy]").forEach(el => el.addEventListener("click", async e => {
    e.preventDefault();
    let ok = false;
    try { await navigator.clipboard.writeText(el.dataset.copy); ok = true; }
    catch (err) {
      const t = document.createElement("textarea"); t.value = el.dataset.copy; document.body.append(t); t.select();
      try { ok = document.execCommand("copy"); } catch (_) {} t.remove();
    }
    const msg = ok ? UI[L()].copied : UI[L()].copyFail;
    let b = $(".bubble", el);
    if (!b) { b = document.createElement("span"); b.className = "bubble"; b.setAttribute("aria-hidden", "true"); el.append(b); }
    b.textContent = msg;
    requestAnimationFrame(() => b.classList.add("is-on"));
    const live = $("[data-copy-live]"); if (live) live.textContent = msg;
    clearTimeout(el._t);
    el._t = setTimeout(() => b.classList.remove("is-on"), 1600);
  }));

  /* =========================================================
     STATUS DO ESTÚDIO — hora no Brasil, clima e expediente
     ========================================================= */
  const TZ = "America/Cuiaba";
  const clockEl = $("[data-clock]"), office = $("[data-office]");
  function tick() {
    if (!clockEl) return;
    const now = new Date(), pt = L() === "pt";
    clockEl.textContent = now.toLocaleTimeString(pt ? "pt-BR" : "en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", second: "2-digit" });
    clockEl.dateTime = now.toISOString();
    /* expediente: seg–sex, 9h–12h e 14h–20h */
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", hourCycle: "h23" })
      .formatToParts(now).map(x => [x.type, x.value]));
    const h = +parts.hour, weekend = parts.weekday === "Sat" || parts.weekday === "Sun";
    const key = weekend || h < 9 || h >= 20 ? "closed" : h >= 12 && h < 14 ? "lunch" : "open";
    office.classList.toggle("is-open", key === "open");
    $("[data-office-text]", office).textContent = UI[pt ? "pt" : "en"][key];
  }
  /* clima pelo Open-Meteo (sem chave). Coordenadas aproximadas da região, sem cidade no site. */
  const WEATHER = { lat: -15.6, lon: -56.1 };
  const W = {
    clear:  { en: "Clear", pt: "Céu limpo", icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>' },
    cloudy: { en: "Cloudy", pt: "Nublado", icon: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.2 4.2 0 0 0 7 18z"/></svg>' },
    fog:    { en: "Fog", pt: "Neblina", icon: '<svg viewBox="0 0 24 24"><path d="M4 9h16M3 13h18M5 17h14"/></svg>' },
    rain:   { en: "Rain", pt: "Chuva", icon: '<svg viewBox="0 0 24 24"><path d="M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 6.6 4.2 4.2 0 0 0 7 15z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/></svg>' },
    storm:  { en: "Storm", pt: "Tempestade", icon: '<svg viewBox="0 0 24 24"><path d="M7 14h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 5.6 4.2 4.2 0 0 0 7 14z"/><path d="M12.5 15.5l-2 3.5h3l-2 3.5"/></svg>' }
  };
  const kind = c => (c === 0 || c === 1 ? "clear" : c <= 3 ? "cloudy" : c <= 48 ? "fog" : c >= 95 ? "storm" : "rain");
  let weather = null;
  function paintWeather() {
    const box = $("[data-weather]");
    if (!box || !weather) return;
    const k = W[kind(weather.code)];
    $("[data-temp]", box).textContent = `${Math.round(weather.temp)}°C`;
    $("[data-wlabel]", box).textContent = k[L()];
    $("[data-wicon]", box).innerHTML = k.icon;
    box.hidden = false;
  }
  async function loadWeather() {
    if (!$("[data-weather]")) return;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${WEATHER.lat}&longitude=${WEATHER.lon}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(TZ)}`);
      const d = await r.json();
      weather = { temp: d.current.temperature_2m, code: d.current.weather_code };
      paintWeather();
    } catch (e) { /* sem clima: a linha continua escondida */ }
  }
  if (clockEl) { tick(); setInterval(tick, 1000); loadWeather(); setInterval(loadWeather, 15 * 60 * 1000); }

  /* =========================================================
     ROLAGEM — uma tela por vez
     ========================================================= */
  const header = $("[data-header]"), wm = $("[data-wordmark]"), slot = $("[data-mark-slot]");
  const work = $("[data-work]"), pinEl = $("[data-pin]");
  const screens = $$("[data-screen]");
  const wide = () => innerWidth > 760;
  let M = {};

  /* o que entra quando a tela chega (em sequência) */
  const RISE = ".screen__label, .svc__name, .svc__main > p, .svc__side > *, .faq__main > *, .acc--faq, .footer__sheet > *:not(.footer__fold)";
  screens.forEach(sc => $$(RISE, sc).forEach((el, i) => { el.classList.add("rise"); el.style.setProperty("--i", i); }));

  function layout() {
    if (!work) return;
    root.classList.toggle("wm-live", !reduced);
    root.classList.toggle("stack-live", !reduced);
    const pin = !reduced && wide() && view === "grid";
    root.classList.toggle("pin-live", pin);
    track.style.transform = "";
    const vh = innerHeight;
    if (pin) {
      M.dist = Math.max(0, track.scrollWidth - innerWidth);
      work.style.setProperty("--work-h", (vh + M.dist + vh) + "px");   // + uma tela para a próxima deslizar por cima
    } else { M.dist = 0; work.style.removeProperty("--work-h"); }
    /* posição de cada tela no fluxo, sem as telas presas */
    const st = root.classList.contains("stack-live");
    root.classList.remove("stack-live");
    M.pos = screens.map(sc => sc.getBoundingClientRect().top + scrollY);
    root.classList.toggle("stack-live", st);
    /* telas mais altas que a janela ficam presas pelo pé */
    screens.forEach(sc => sc.style.setProperty("--stick", Math.min(0, vh - sc.offsetHeight) + "px"));
    /* nome: posição inicial e alvo no header */
    wm.style.transform = "";
    const a = wm.getBoundingClientRect(), b = slot.getBoundingClientRect();
    M.wm = { x: b.left - a.left, y: b.top - a.top, s: b.width / a.width };
    onScroll();
  }

  const ease = t => 1 - Math.pow(1 - t, 3);
  /* quanto a tela i está coberta pela seguinte (0 a 1) */
  const coverOf = i => {
    const next = screens[i + 1];
    if (!next) return 0;
    return clamp(1 - next.getBoundingClientRect().top / innerHeight, 0, 1);
  };

  function onScroll() {
    const y = scrollY, vh = innerHeight, stack = root.classList.contains("stack-live");
    /* cada tela coberta afunda um pouco */
    screens.forEach((sc, i) => {
      const c = stack ? coverOf(i) : 0;
      const target = sc === work ? pinEl : sc;
      target.style.setProperty("--cover", c.toFixed(3));
      if (sc.getBoundingClientRect().top < vh * .55) sc.classList.add("is-here");
    });

    /* 1. o nome encolhe enquanto a faixa de projetos cobre o hero */
    const heroP = ease(clamp(y / (vh * .9), 0, 1));
    if (root.classList.contains("wm-live") && M.wm) {
      const s = 1 + (M.wm.s - 1) * heroP;
      wm.style.transform = `translate(${M.wm.x * heroP}px, ${M.wm.y * heroP}px) scale(${s})`;
    }
    header.classList.toggle("is-compact", heroP > .5);

    /* 2. a faixa corre para a esquerda enquanto a página desce */
    if (root.classList.contains("pin-live") && M.dist) {
      const p = clamp((y - work.offsetTop) / M.dist, 0, 1);
      track.style.transform = `translate3d(${-p * M.dist}px,0,0)`;
      work.style.setProperty("--p", p);
      const plates = $$(".plate", track), vw = innerWidth;
      let current = 0;
      plates.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const c = (r.left + r.width / 2) / vw - .5;
        if (r.left < vw * .5) current = i;
        const k = [10, -14, 18, -8, 14, -18, 8, -12, 16, -10, 12, -16][i % 12];
        el.style.transform = `translate3d(0, ${(c * k).toFixed(1)}px, 0)`;
      });
      const cnt = $("[data-count]");
      if (cnt) cnt.textContent = `${pad(current + 1)} / ${pad(plates.length)}`;
    }

    /* 3. menu: tela atual · no contato o header sai de cena */
    let cur = screens[0];
    screens.forEach(sc => { if (sc.getBoundingClientRect().top <= vh * .5) cur = sc; });
    const id = cur.dataset.section || null;
    $$("[data-nav]").forEach(a => a.dataset.nav === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    const away = id === "contact" && screens[screens.length - 1].getBoundingClientRect().top < vh * .2;
    header.classList.toggle("is-away", away);
    root.classList.toggle("header-away", away);
  }

  /* ímã: ao parar de rolar entre duas telas, termina a passagem */
  let idle, snapping = false;
  function snap() {
    if (snapping || reduced || !root.classList.contains("stack-live")) return;
    const vh = innerHeight;
    for (let i = 0; i < screens.length - 1; i++) {
      const c = coverOf(i);
      if (c > .08 && c < .92) {
        const top = screens[i + 1].getBoundingClientRect().top;
        const to = c >= .5 ? scrollY + top : scrollY + top - vh;
        snapping = true;
        scrollTo({ top: Math.round(to), behavior: "smooth" });
        setTimeout(() => { snapping = false; }, 700);
        return;
      }
    }
  }

  /* links do menu: na faixa presa, "Work" leva ao começo dela */
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = $(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    const k = screens.indexOf(t.closest("[data-screen]"));
    const y = k >= 0 && M.pos ? M.pos[k] : t.getBoundingClientRect().top + scrollY;   // posição no fluxo (as telas presas não dizem onde estão)
    scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }));

  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
    clearTimeout(idle); idle = setTimeout(snap, 160);
  }, { passive: true });
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(layout, 120); });
  addEventListener("load", layout);

  function start() {
    applyLang(store.get("nives-lang") === "pt" ? "pt" : "en");
    bindAccordions();
    setView(view);
    requestAnimationFrame(() => root.classList.add("is-ready"));
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
