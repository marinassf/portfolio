/* =========================================================
   NIVES STUDIO — status.js
   Status do estúdio no rodapé (home e páginas internas):
   hora no Brasil · clima · expediente (seg–sex, 9h–12h e 14h–20h).
   Textos de expediente em translations.js (UI).
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const root = document.documentElement;
  const L = () => (root.lang.startsWith("pt") ? "pt" : "en");
  const TZ = "America/Cuiaba";
  const clockEl = $("[data-clock]"), office = $("[data-office]");
  if (!clockEl) return;

  function tick() {
    const now = new Date(), pt = L() === "pt";
    clockEl.textContent = now.toLocaleTimeString(pt ? "pt-BR" : "en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", second: "2-digit" });
    clockEl.dateTime = now.toISOString();
    if (!office) return;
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
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${WEATHER.lat}&longitude=${WEATHER.lon}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(TZ)}`);
      const d = await r.json();
      weather = { temp: d.current.temperature_2m, code: d.current.weather_code };
      paintWeather();
    } catch (e) { /* sem clima: a linha continua escondida */ }
  }

  tick(); setInterval(tick, 1000);
  loadWeather(); setInterval(loadWeather, 15 * 60 * 1000);
  document.addEventListener("langchange", () => { tick(); paintWeather(); });
})();
