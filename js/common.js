/* =========================================================
   NIVES STUDIO — common.js
   O que é igual em todas as páginas:
   · letras rolando no hover (.roll)
   · palavras gigantes de margem a margem (data-fit)
   · menu: a elipse vermelha marca a seção em que você está (data-spy)
   · folha de contato: hora, expediente, clima e o risco no "Tell me…"
   · e-mails com assunto já preenchido (data-subject)
   · botões de idioma, "voltar ao topo", links das redes e ano
   Cada página chama NV.start({ render, scroll }).
   ========================================================= */

const NV = (() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const EMAIL = "hello@nives.studio";

  /* ---------- letras rolando ---------- */
  function rollify(el) {
    if (el.querySelector(".rc")) return;
    const text = el.textContent;
    el.setAttribute("aria-label", text.trim());
    el.textContent = "";
    [...text].forEach((ch, i) => {
      const wrap = document.createElement("span");
      wrap.className = "rc";
      wrap.setAttribute("aria-hidden", "true");
      wrap.style.setProperty("--i", i);
      const c = esc(ch === " " ? " " : ch);
      wrap.innerHTML = `<span>${c}</span><span>${c}</span>`;
      el.appendChild(wrap);
    });
  }
  const rollifyAll = () => document.querySelectorAll(".roll").forEach(rollify);

  /* ---------- gigantes de margem a margem ---------- */
  function fit(el) {
    if (!el) return;
    const base = 20;
    el.style.fontSize = base + "vw";
    const box = el.closest("[data-fit-box]") || el.parentElement;
    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const used = el.scrollWidth || el.getBoundingClientRect().width;
    if (!used) return;
    const vw = (base * avail * 0.99 / used).toFixed(3) + "vw";
    // data-fit-max="22" → nunca passa de 22% da altura da tela (nomes curtos não estouram a tela)
    el.style.fontSize = el.dataset.fitMax ? `min(${vw}, ${el.dataset.fitMax}vh)` : vw;
  }
  const fitAll = () => document.querySelectorAll("[data-fit]").forEach(fit);

  /* ---------- e-mails com assunto ---------- */
  function mailLinks() {
    document.querySelectorAll("[data-subject]").forEach((a) => {
      a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t(a.dataset.subject))}`;
    });
  }

  /* ---------- status: hora, expediente, clima ---------- */
  const TZ = "America/Cuiaba";
  let weather = null;
  function renderStatus() {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false });
    const parts = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
    const hh = +parts.hour % 24, mm = +parts.minute, mins = hh * 60 + mm;
    document.querySelectorAll("[data-clock]").forEach((el) => (el.textContent = `${pad(hh)}:${pad(mm)}`));
    let state = "closed";
    if (!["Sat", "Sun"].includes(parts.weekday) && mins >= 540 && mins < 1200) state = mins >= 720 && mins < 840 ? "lunch" : "open";
    document.querySelectorAll("[data-open]").forEach((el) => (el.textContent = t(`status.${state}`)));
    if (weather) document.querySelectorAll("[data-weather]").forEach((el) => {
      const c = weather.code;
      const key = c <= 1 ? "clear" : c <= 3 ? "cloudy" : (c === 45 || c === 48) ? "fog" : c >= 95 ? "storm" : "rain";
      el.textContent = `, ${Math.round(weather.temp)}°C, ${t("weather." + key)}`;
      el.hidden = false;
    });
  }
  function loadWeather() {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=-14.62&longitude=-57.49&current=temperature_2m,weather_code&timezone=auto")
      .then((r) => r.json())
      .then((d) => { weather = { temp: d.current.temperature_2m, code: d.current.weather_code }; renderStatus(); })
      .catch(() => {});
  }

  /* ---------- menu: elipse na seção atual ---------- */
  function spy() {
    const vh = window.innerHeight;
    const links = [...document.querySelectorAll("[data-spy]")];
    let current = null;
    links.forEach((a) => {
      const target = document.getElementById(a.dataset.spy);
      if (target && target.getBoundingClientRect().top < vh * 0.5) current = a;
    });
    if (!current) current = document.querySelector("[data-spy-default]");
    document.querySelectorAll(".nav__link").forEach((a) => a.classList.toggle("is-active", a === current));
    // riscos que se desenham quando aparecem (ex.: "Tell me about your project")
    document.querySelectorAll("[data-draw]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.8) el.classList.add("is-in");
    });
  }

  /* ---------- abrir a página no lugar certo ----------
     As páginas são montadas pelo JS logo depois de abrir. Com a rolagem que para
     em cada seção, o navegador "grudava" na última seção que existia naquele
     instante (o rodapé). Aqui a página abre sempre no topo — ou na seção do
     link (ex.: services.html#faq). Voltar/avançar do navegador continua igual. */
  function openAtStart() {
    const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (nav && nav.type === "back_forward") return;
    const go = () => {
      const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    };
    go();
    requestAnimationFrame(go);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(go));
  }

  /* ---------- início ---------- */
  function start({ render = () => {}, scroll = () => {} } = {}) {
    const onScroll = () => { scroll(); spy(); };
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", () => { fitAll(); onScroll(); });

    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.addEventListener("langchange", () => {
      render();
      rollifyAll();
      mailLinks();
      renderStatus();
      fitAll();
      onScroll();
    });

    document.querySelectorAll("[data-top]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }));
    if (typeof LINKS !== "undefined") {
      document.querySelectorAll("[data-link]").forEach((a) => { if (LINKS[a.dataset.link]) a.href = LINKS[a.dataset.link]; });
    }
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    applyI18n();               // dispara "langchange" → monta a página
    openAtStart();
    loadWeather();
    setInterval(renderStatus, 20000);
    const ready = () => { fitAll(); onScroll(); requestAnimationFrame(() => root.classList.remove("is-loading")); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(ready);
    setTimeout(ready, 1500);
  }

  return { start, clamp, pad, esc, reduceMotion, rollify, fitAll };
})();
