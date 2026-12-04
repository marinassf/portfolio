/* =========================================================
   STUDIO NIVES — script.js
   Etapa 1: idioma (EN/PT) + ajuste da assinatura do hero
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  document.documentElement.classList.add("js");

  /* ---------- Textos em português (o inglês está no HTML) ---------- */
  const PT = {
    "h.commissions": "Projetos &amp; correspondência",
    "h.about": "Um estúdio independente de identidade de marca e design gráfico, no impresso e no digital.",
    "nav.work": "Projetos",
    "nav.services": "Serviços",
    "nav.contact": "Contato",
    "hero.kicker": "Studio",
    "hero.t1": "Identidade de marca",
    "hero.t2": "Design gráfico",
    "hero.t3": "Editorial",
    "hero.t4": "Embalagem",
    "hero.t5": "Impresso",
    "hero.t6": "Digital",
    "hero.t7": "Mundo",
    "hero.status": "Agenda aberta a partir de fevereiro de 2027",
    "hero.scroll": "Projetos ↓",
    "work.title": "Projetos selecionados",
    "work.note": "Imagens provisórias",
    "work.all": "Ver todos os projetos",
    "f.studio": "Studio Nives © 2026",
    "f.indep": "Design gráfico independente.",
    "f.where": "Brasil — Mundo.",
    "f.top": "Topo ↑",
    "f.country": "Brasil",
    "ct.title": "No que você está trabalhando?",
    "ct.intro": "Me conte um pouco sobre o seu projeto.",
    "ct.status": "Agenda aberta a partir de fevereiro de 2027.",
    "ct.send": "Enviar uma mensagem ↗",
    "sv.title": "O que eu faço",
    "sv.label": "Serviços",
    "sv1.name": "Identidade de Marca",
    "sv1.pkg": "O Pacote Signature",
    "sv1.lead": "Uma identidade visual construída do zero, reunindo pesquisa, direção criativa e um sistema gráfico coeso.",
    "sv1.time": "Prazo — 3 a 5 semanas.",
    "sv1.note": "Outros serviços de design gráfico podem ser incluídos no pacote.",
    "sv1.inc": "Inclui",
    "sv1.i1": "Imersão &amp; pesquisa de marca",
    "sv1.i2": "Direção criativa &amp; moodboard",
    "sv1.i3": "Sistema de logo",
    "sv1.i4": "Paleta de cores",
    "sv1.i5": "Sistema tipográfico",
    "sv1.i6": "Elementos gráficos &amp; padronagens",
    "sv1.i7": "Direção de fotografia",
    "sv1.i8": "Apresentação &amp; mockups da marca",
    "sv1.i9": "Manual da marca",
    "sv1.i10": "Arquivos finais da marca",
    "sv2.name": "Design Gráfico",
    "sv2.lead": "Design para impresso e digital, de peças avulsas a coleções completas de materiais da marca.",
    "sv2.note": "Disponível separadamente ou como adicional ao Pacote Signature.",
    "sv2.inc": "Disciplinas",
    "sv2.i1": "Papelaria &amp; materiais da marca",
    "sv2.i2": "Design editorial",
    "sv2.i3": "Design para impressos",
    "sv2.i4": "Design de embalagem",
    "sv2.i5": "Design digital",
    "faq.title": "Antes de começar.",
    "c.package": "Pacote",
    "c.overview": "Visão geral",
    "c.format": "Formato",
    "c.about": "Sobre",
    "c.questions": "Perguntas",
    "faq.intro": "Processo, prazos, arquivos e pagamento.",
    "q1": "Como funciona o processo criativo?",
    "a1": "Tudo começa com uma conversa e um questionário curto. Depois vêm pesquisa e direção criativa, conceitos, ajustes e, por fim, manual e arquivos. Você acompanha o raciocínio em cada etapa, não só o resultado.",
    "q2": "Quanto tempo leva um projeto de identidade de marca?",
    "a2": "Em geral, de 3 a 5 semanas, dependendo do escopo e do tempo de retorno nas aprovações. O cronograma completo vem junto com a proposta.",
    "q3": "Posso personalizar o Pacote Signature?",
    "a3": "Sim. O pacote é um ponto de partida: itens podem entrar ou sair, e peças de design gráfico podem fazer parte do mesmo projeto.",
    "q4": "Posso contratar apenas um serviço de design gráfico?",
    "a4": "Claro. Qualquer serviço de design gráfico pode ser contratado sozinho, a partir da identidade que você já tem.",
    "q5": "Quantas rodadas de ajustes estão incluídas?",
    "a5": "Duas rodadas em cada etapa. Se precisar de mais, elas são orçadas antes de qualquer trabalho extra.",
    "q6": "Quais arquivos vou receber no final?",
    "a6": "Arquivos finais para impresso e digital (AI, PDF, SVG e PNG), organizados por uso, e o manual da marca. Os direitos de uso são transferidos após o pagamento final.",
    "q7": "Como funciona o pagamento?",
    "a7": "50% para começar e o restante antes da entrega dos arquivos finais. Projetos internacionais são cobrados em dólar; projetos no Brasil, em reais.",
    "q8": "Você atende clientes internacionais?",
    "a8": "Sim. A maior parte do trabalho acontece de forma remota, em português ou inglês, em qualquer fuso horário.",
    "q9": "Como iniciar um projeto?",
    "a9": "Mande uma mensagem por e-mail. Respondo em até dois dias úteis com algumas perguntas e os próximos passos."
  };
  const EN = new Map($$("[data-i18n]").map(el => [el, el.innerHTML]));

  function setLang(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach(el => {
      el.innerHTML = lang === "pt" && PT[el.dataset.i18n] ? PT[el.dataset.i18n] : EN.get(el);
    });
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("nives-lang", lang); } catch (e) {}
    fitName();
    if (typeof clock === "function") clock();
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
    rollAll();
  }
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- Assinatura com a largura exata da grade ----------
     Mantém o tamanho da letra e ajusta só o espaçamento entre letras,
     para "S /NIVES" começar e terminar alinhado com a grade de baixo. */
  function fitName() {
    const name = $("[data-fit-name]"), grid = $("[data-fit-grid]");
    if (!name || !grid) return;
    name.style.letterSpacing = "0px";
    name.style.marginRight = "0px";
    const target = grid.getBoundingClientRect().width;
    const chars = name.textContent.length;
    const natural = name.getBoundingClientRect().width;
    // espaço extra dividido entre os intervalos (a última letra não leva espaço)
    const ls = Math.max(0, (target - natural) / (chars - 1));
    name.style.letterSpacing = ls + "px";
    name.style.marginRight = -ls + "px";
  }

  /* ---------- Faixa de projetos: movimento contínuo ----------
     Repete os projetos até cobrir duas larguras de tela e anima
     exatamente uma "volta", para o loop não ter emenda. */
  function buildStrip() {
    const track = $("[data-strip-track]");
    if (!track) return;
    const originals = $$(".tile", track).filter(t => !t.dataset.clone);
    $$("[data-clone]", track).forEach(t => t.remove());
    const setW = originals.reduce((w, t) => w + t.getBoundingClientRect().width, 0);
    if (!setW) return;
    const reps = Math.ceil((innerWidth * 2) / setW);
    for (let i = 1; i < reps * 2; i++) {
      originals.forEach(t => {
        const c = t.cloneNode(true);
        c.dataset.clone = "1";
        c.setAttribute("aria-hidden", "true");
        c.querySelectorAll("a").forEach(a => a.tabIndex = -1);
        track.appendChild(c);
      });
    }
    const loop = setW * reps;                       // largura de uma volta
    track.style.setProperty("--shift", loop + "px");
    track.style.setProperty("--dur", (loop / 40) + "s"); // ~40px por segundo
  }

  /* ---------- Assinatura do rodapé na largura toda ---------- */
  function fitWord() {
    const w = $("[data-fit-word]");
    if (!w) return;
    w.style.fontSize = "100px";
    const box = w.parentElement, cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    w.style.display = "inline-block";
    const nat = w.getBoundingClientRect().width;
    w.style.display = "block";
    w.style.fontSize = (100 * avail / nat) + "px";
  }

  /* ---------- FAQ: uma pergunta aberta por vez ---------- */
  $$(".faq__item").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) $$(".faq__item").forEach(o => { if (o !== d) o.open = false; });
  }));

  /* ---------- Pílula de status: visível o tempo todo, some quando o footer aparece ---------- */
  function tick() {
    const pill = $("[data-pill]"), footer = $(".footer");
    if (!pill || !footer) return;
    pill.classList.toggle("is-shown", footer.getBoundingClientRect().top > innerHeight - 40);
  }
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { tick(); ticking = false; });
  }, { passive: true });

  /* ---------- Relógio + status do estúdio ----------
     Fuso do estúdio: GMT−4. Expediente: seg–sex, 9h–12h e 14h–20h. */
  const TZ = "America/Cuiaba";
  const STATUS = {
    en: { open: "Studio open — working now", lunch: "Lunch break — back at 2 pm",
          early: "Studio closed — opens at 9 am", tomorrow: "Studio closed — back tomorrow, 9 am",
          monday: "Studio closed — back on Monday, 9 am" },
    pt: { open: "Estúdio aberto — trabalhando agora", lunch: "Pausa para o almoço — volto às 14h",
          early: "Estúdio fechado — abre às 9h", tomorrow: "Estúdio fechado — volto amanhã às 9h",
          monday: "Estúdio fechado — volto segunda às 9h" }
  };
  const SHORT = {
    en: { open: "Studio open", lunch: "Lunch break", early: "Closed", tomorrow: "Closed", monday: "Closed" },
    pt: { open: "Estúdio aberto", lunch: "Almoço", early: "Fechado", tomorrow: "Fechado", monday: "Fechado" }
  };
  function clock() {
    const t = $("[data-clock]"), st = $("[data-status]");
    const pt = document.documentElement.lang.startsWith("pt");
    const now = new Date();
    if (t) t.textContent = now.toLocaleTimeString(pt ? "pt-BR" : "en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", second: "2-digit" });
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", hourCycle: "h23" })
      .formatToParts(now).map(p => [p.type, p.value]));
    const day = parts.weekday, h = +parts.hour;
    const weekend = day === "Sat" || day === "Sun";
    let key;
    if (weekend) key = "monday";
    else if (h < 9) key = "early";
    else if (h < 12 || (h >= 14 && h < 20)) key = "open";
    else if (h < 14) key = "lunch";
    else key = day === "Fri" ? "monday" : "tomorrow";
    if (st) {
      st.classList.toggle("is-open", key === "open");
      $("[data-status-text]", st).textContent = STATUS[pt ? "pt" : "en"][key];
    }
    const pill = $("[data-pill]");
    if (pill) {
      pill.classList.toggle("is-open", key === "open");
      $("[data-clock-short]", pill).textContent = now.toLocaleTimeString(pt ? "pt-BR" : "en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
      $("[data-pill-state]", pill).textContent = SHORT[pt ? "pt" : "en"][key];
    }
  }
  clock(); setInterval(clock, 1000);

  /* ---------- Links: letras que rolam no hover ----------
     Cada letra sobe e uma cópia entra por baixo, com um pequeno atraso entre elas.
     Só em links de texto (links com imagem ficam como estão). */
  function rollify(a) {
    if (a.querySelector(".roll") || a.querySelector("img, figure, svg")) return;
    const text = a.textContent.replace(/\s+/g, " ").trim();
    if (!text) return;
    const esc = c => c === " " ? "&nbsp;" : c.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
    const letters = [...text].map((c, i) => `<span style="--d:${i}">${esc(c)}</span>`).join("");
    if (getComputedStyle(a).textDecorationLine.includes("underline")) a.classList.add("roll-u");
    a.setAttribute("aria-label", text);
    a.innerHTML = `<span class="roll" aria-hidden="true"><span class="roll__a">${letters}</span><span class="roll__b">${letters}</span></span>`;
  }
  function rollAll() { $$("a").forEach(rollify); }
  document.addEventListener("langchange", () => requestAnimationFrame(rollAll));

  let saved = "en";
  try { saved = localStorage.getItem("nives-lang") || "en"; } catch (e) {}

  const start = () => {
    setLang(saved === "pt" ? "pt" : "en");
    buildStrip(); fitWord(); tick();
    requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  let rz;
  addEventListener("resize", () => {
    fitName(); fitWord(); tick();
    clearTimeout(rz); rz = setTimeout(buildStrip, 200);
  });
})();
