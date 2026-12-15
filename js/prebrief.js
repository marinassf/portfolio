/* =========================================================
   NIVES STUDIO — prebrief.js
   Pré-briefing: prebrief.html?s=identity  (Identidade Visual)
                 prebrief.html?s=design    (Design Gráfico)

   · Uma etapa por tela, poucas perguntas, só o que é útil para
     montar a proposta. O questionário completo vem depois, quando
     o projeto fechar.
   · Envia para o seu e-mail pelo Web3Forms.

   >>> COLE AQUI A SUA ACCESS KEY DO WEB3FORMS <<<
   ========================================================= */

const WEB3FORMS_KEY = "473c75d4-8eaf-4759-a453-7a72938c9586";

/* Faixas de investimento — AJUSTE para os seus valores.
   Quem está com o site em inglês vê em dólar; em português, em real. */
const BUDGETS = {
  identity: {
    en: ["Under $2,000", "$2,000 – $4,000", "$4,000 – $7,000", "$7,000+", "Not sure yet"],
    pt: ["Até R$ 5.000", "R$ 5.000 – R$ 10.000", "R$ 10.000 – R$ 20.000", "Acima de R$ 20.000", "Ainda não sei"]
  },
  design: {
    en: ["Under $500", "$500 – $1,500", "$1,500 – $3,000", "$3,000+", "Not sure yet"],
    pt: ["Até R$ 1.500", "R$ 1.500 – R$ 4.000", "R$ 4.000 – R$ 8.000", "Acima de R$ 8.000", "Ainda não sei"]
  }
};

/* ---------- textos e perguntas, em EN e PT ----------
   Tipos: text · email · textarea · radio · checks · date
   req: true → obrigatório */
const L = (en, pt) => ({ en, pt });

const COMMON = {
  you: {
    title: L("Contact", "Contato"),
    note: L("the easy part", "a parte fácil"),
    fields: [
      { name: "name", type: "text", req: true, label: L("Your name", "Seu nome"), auto: "name" },
      { name: "email", type: "email", req: true, label: L("Email", "E-mail"), auto: "email" },
      { name: "business", type: "text", req: true, label: L("Business or project name", "Nome do negócio ou projeto"), auto: "organization" },
      { name: "links", type: "text", label: L("Website or Instagram (if any)", "Site ou Instagram (se tiver)"), hint: L("optional", "opcional") },
      { name: "location", type: "text", label: L("Where are you based?", "Onde você está?"), hint: L("city, country", "cidade, país") }
    ]
  },
  practical: (service) => ({
    title: L("The practical bits", "A parte prática"),
    note: L("almost there", "quase lá"),
    fields: [
      { name: "budget", type: "radio", req: true, label: L("Investment range", "Faixa de investimento"), options: BUDGETS[service] },
      { name: "start", type: "radio", req: true, label: L("When would you like to start?", "Quando você quer começar?"),
        options: { en: ["As soon as possible", "In 1–2 months", "In 3+ months", "Just exploring"], pt: ["O quanto antes", "Em 1–2 meses", "Daqui a 3 meses ou mais", "Só pesquisando"] } },
      { name: "deadline", type: "text", label: L("Any fixed deadline?", "Tem algum prazo fixo?"), hint: L("e.g. opening in March — optional", "ex.: inauguração em março — opcional") },
      { name: "found", type: "radio", label: L("How did you find me?", "Como você me encontrou?"),
        options: { en: ["Instagram", "Behance", "Referral", "Search", "Other"], pt: ["Instagram", "Behance", "Indicação", "Busca", "Outro"] } }
    ]
  })
};

const FORMS = {
  identity: {
    service: L("Visual Identity", "Identidade Visual"),
    intro: L("A few questions about your brand, your goals and your timing. Around five minutes.",
             "Algumas perguntas sobre a sua marca, seus objetivos e seu prazo. Uns cinco minutos."),
    steps: [
      COMMON.you,
      {
        title: L("The brand", "A marca"),
        note: L("in your own words", "do seu jeito"),
        fields: [
          { name: "about", type: "textarea", req: true, label: L("What do you do, and for whom?", "O que você faz, e para quem?"), hint: L("two or three sentences", "duas ou três frases") },
          { name: "stage", type: "radio", req: true, label: L("Where is the brand right now?", "Em que ponto a marca está?"),
            options: { en: ["Brand new — nothing yet", "It exists, but needs a refresh", "It exists — time to start over"],
                       pt: ["Nova — ainda não existe nada", "Já existe, mas precisa de um ajuste", "Já existe — hora de recomeçar"] } }
        ]
      },
      {
        title: L("The project", "O projeto"),
        note: L("the why matters", "o porquê importa"),
        fields: [
          { name: "why", type: "textarea", req: true, label: L("Why now? What isn't working, or what's about to change?", "Por que agora? O que não está funcionando, ou o que vai mudar?") },
          { name: "extras", type: "checks", label: L("Beyond the identity, what will you need designed first?", "Além da identidade, o que você vai precisar logo de cara?"),
            hint: L("tick all that apply", "marque o que fizer sentido"),
            options: { en: ["Stationery", "Packaging & labels", "Signage", "Menus", "Social media", "Presentations", "Not sure yet"],
                       pt: ["Papelaria", "Embalagens & rótulos", "Sinalização", "Cardápios", "Redes sociais", "Apresentações", "Ainda não sei"] } }
        ]
      },
      {
        title: L("The feel", "O clima"),
        note: L("no wrong answers", "não tem resposta errada"),
        fields: [
          { name: "words", type: "text", req: true, label: L("Three words you'd like people to use about the brand", "Três palavras que você gostaria que usassem para falar da marca") },
          { name: "admire", type: "textarea", label: L("Brands you admire — any industry. Links welcome.", "Marcas que você admira — de qualquer área. Pode mandar links."), hint: L("optional", "opcional") },
          { name: "avoid", type: "text", label: L("Anything you definitely don't want?", "Algo que você definitivamente não quer?"), hint: L("optional", "opcional") }
        ]
      },
      COMMON.practical("identity")
    ]
  },

  design: {
    service: L("Graphic Design", "Design Gráfico"),
    intro: L("A few questions about what needs designing, where it will live and when. Around five minutes.",
             "Algumas perguntas sobre o que precisa ser criado, onde vai ser usado e para quando. Uns cinco minutos."),
    steps: [
      COMMON.you,
      {
        title: L("The piece", "A peça"),
        note: L("one or many", "uma ou várias"),
        fields: [
          { name: "pieces", type: "checks", req: true, label: L("What needs designing?", "O que precisa ser desenhado?"), hint: L("tick all that apply", "marque o que fizer sentido"),
            options: { en: ["Editorial & publications", "Packaging & labels", "Stationery", "Catalogues & brochures", "Posters & menus", "Social media", "Campaign assets", "Presentations", "Digital publications", "Newsletter", "Something else"],
                       pt: ["Editorial & publicações", "Embalagens & rótulos", "Papelaria", "Catálogos & folders", "Cartazes & cardápios", "Redes sociais", "Peças de campanha", "Apresentações", "Publicações digitais", "Newsletter", "Outra coisa"] } },
          { name: "details", type: "textarea", req: true, label: L("Tell me about it: what it is, how many, what sizes or formats", "Me conta: o que é, quantas peças, quais tamanhos ou formatos") }
        ]
      },
      {
        title: L("The brand", "A marca"),
        note: L("what we're working with", "com o que a gente trabalha"),
        fields: [
          { name: "identity", type: "radio", req: true, label: L("Do you already have a visual identity?", "Você já tem uma identidade visual?"),
            options: { en: ["Yes, with brand guidelines", "Just a logo", "Not yet"], pt: ["Sim, com manual de marca", "Só um logo", "Ainda não"] } },
          { name: "use", type: "textarea", label: L("Where will it live? Print run, shop shelf, Instagram…", "Onde vai ser usado? Gráfica, prateleira, Instagram…"), hint: L("optional", "opcional") }
        ]
      },
      COMMON.practical("design")
    ]
  }
};

const UI = {
  next: L("Next →", "Próximo →"),
  back: L("← Back", "← Voltar"),
  send: L("Send pre-brief ↗", "Enviar pré-briefing ↗"),
  sending: L("Sending…", "Enviando…"),
  start: L("Start →", "Começar →"),
  required: L("required", "obrigatório"),
  doneTitle: L("Got it.", "Recebido."),
  doneText: L("Thank you. Your answers are with the studio — you'll hear back by email with a proposal or a few follow-up questions.", "Obrigada. Suas respostas chegaram ao estúdio — você recebe por e-mail uma proposta ou algumas perguntas para seguir."),
  doneBack: L("Back to the site", "Voltar ao site"),
  error: L("Something went wrong. Try again, or write to me directly:", "Algo deu errado. Tente de novo ou me escreva direto:"),
  notReady: L("The form isn't connected yet. Write to me directly:", "O formulário ainda não está conectado. Me escreva direto:"),
  other: L("Prefer email?", "Prefere e-mail?")
};

/* =========================================================
   montagem e envio
   ========================================================= */
(() => {
  const { esc } = NV;
  const key = new URLSearchParams(location.search).get("s") === "design" ? "design" : "identity";
  const F = FORMS[key];
  const mount = document.querySelector("[data-prebrief]");
  let step = 0;          // 0 = abertura; 1..n = etapas; n+1 = enviado
  const values = {};     // guarda as respostas ao trocar de idioma ou de etapa

  const tr = (x) => (x == null ? "" : pick(x));
  const opts = (f) => (f.options ? (f.options[currentLang] || f.options.en) : []);

  function field(f) {
    const id = `f-${f.name}`;
    const req = f.req ? " required" : "";
    const hint = f.hint ? `<span class="pb-hint">${esc(tr(f.hint))}</span>` : (f.req ? "" : "");
    const label = `<span class="pb-label">${esc(tr(f.label))}${f.req ? ' <em aria-hidden="true">*</em>' : ""}</span>${hint}`;
    const v = values[f.name];

    if (f.type === "textarea") {
      return `<label class="pb-field" for="${id}">${label}<textarea id="${id}" name="${f.name}" rows="3"${req}>${esc(v || "")}</textarea></label>`;
    }
    if (f.type === "radio" || f.type === "checks") {
      const kind = f.type === "radio" ? "radio" : "checkbox";
      const picked = Array.isArray(v) ? v : v != null && v !== "" ? [v] : [];
      return `<fieldset class="pb-field pb-choices" data-name="${f.name}" data-req="${f.req ? 1 : 0}" data-kind="${kind}">
        <legend>${label}</legend>
        <div class="pb-options">
          ${opts(f).map((o, i) => `
            <label class="pb-option">
              <input type="${kind}" name="${f.name}" value="${i}"${picked.includes(i) ? " checked" : ""}>
              <span>${esc(o)}<svg class="mark" aria-hidden="true"><use href="#scribble"/></svg></span>
            </label>`).join("")}
        </div>
      </fieldset>`;
    }
    return `<label class="pb-field" for="${id}">${label}<input id="${id}" name="${f.name}" type="${f.type === "email" ? "email" : "text"}" value="${esc(v || "")}"${f.auto ? ` autocomplete="${f.auto}"` : ""}${req}></label>`;
  }

  function render() {
    const n = F.steps.length;
    document.title = `${tr(F.service)} — ${currentLang === "pt" ? "Pré-briefing" : "Pre-brief"} — Nives Studio`;

    if (step === 0) {
      mount.innerHTML = `
        <section class="pb-screen pb-cover">
          <p class="label pb-service">${esc(tr(F.service))}</p>
          <h1 class="giant pb-title" data-fit data-fit-max="34"><span>${currentLang === "pt" ? "Pré-briefing" : "Pre-brief"}</span></h1>
          <div class="pb-cover__row">
            <p class="text-l pb-intro">${esc(tr(F.intro))}</p>
            <div class="pb-cover__actions">
              <button class="text-l pb-btn pb-btn--go" type="button" data-next><span class="roll">${esc(tr(UI.start))}</span><svg class="mark" aria-hidden="true"><use href="#scribble"/></svg></button>
              <a class="text pb-alt roll" href="mailto:hello@nives.studio">${esc(tr(UI.other))} hello@nives.studio</a>
            </div>
          </div>
        </section>`;
    } else if (step <= n) {
      const S = F.steps[step - 1];
      mount.innerHTML = `
        <form class="pb-screen pb-step grid" novalidate data-form>
          <div class="pb-side">
            <p class="label pb-count">${step} / ${n}</p>
            <h1 class="headline pb-step__title">${esc(tr(S.title))}</h1>
            <p class="hand pb-note" aria-hidden="true">${esc(tr(S.note))}</p>
          </div>
          <div class="pb-main">
            ${S.fields.map(field).join("")}
            <p class="pb-msg text" data-msg role="alert" hidden></p>
            <div class="pb-nav">
              <button class="text pb-btn" type="button" data-back><span class="roll">${esc(tr(UI.back))}</span></button>
              <button class="text-l pb-btn pb-btn--go" type="submit"><span class="roll">${esc(tr(step === n ? UI.send : UI.next))}</span><svg class="mark" aria-hidden="true"><use href="#scribble"/></svg></button>
            </div>
          </div>
        </form>`;
      bindStep();
    } else {
      mount.innerHTML = `
        <section class="pb-screen pb-cover pb-done">
          <p class="label pb-service">${esc(tr(F.service))}</p>
          <h1 class="giant pb-title" data-fit data-fit-max="34"><span class="crayon">${esc(tr(UI.doneTitle))}</span></h1>
          <div class="pb-cover__row">
            <p class="text-l pb-intro">${esc(tr(UI.doneText))}</p>
            <a class="text-l pb-btn" href="index.html"><span class="roll">${esc(tr(UI.doneBack))}</span></a>
          </div>
        </section>`;
    }
    mount.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", () => go(1)));
    mount.querySelectorAll(".roll").forEach(NV.rollify);
    NV.fitAll();
  }

  /* guarda o que foi digitado na etapa atual */
  function save(form) {
    F.steps[step - 1].fields.forEach((f) => {
      if (f.type === "checks") values[f.name] = [...form.querySelectorAll(`[name="${f.name}"]:checked`)].map((i) => +i.value);
      else if (f.type === "radio") { const c = form.querySelector(`[name="${f.name}"]:checked`); values[f.name] = c ? +c.value : ""; }
      else values[f.name] = (form.elements[f.name] && form.elements[f.name].value.trim()) || "";
    });
  }

  function valid(form) {
    const msg = form.querySelector("[data-msg]");
    for (const f of F.steps[step - 1].fields) {
      if (!f.req) continue;
      const v = values[f.name];
      const empty = Array.isArray(v) ? !v.length : v === "" || v == null;
      const bad = empty || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      if (bad) {
        msg.hidden = false;
        msg.textContent = `${tr(f.label)} — ${tr(UI.required)}`;
        const el = form.querySelector(`[name="${f.name}"]`);
        el && el.focus();
        return false;
      }
    }
    msg.hidden = true;
    return true;
  }

  function bindStep() {
    const form = mount.querySelector("[data-form]");
    form.querySelector("[data-back]").addEventListener("click", () => { save(form); go(-1); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      save(form);
      if (!valid(form)) return;
      if (step === F.steps.length) send(form); else go(1);
    });
    const first = form.querySelector("input, textarea");
    first && first.focus({ preventScroll: true });
  }

  function go(d) {
    step = Math.max(0, Math.min(F.steps.length + 1, step + d));
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* envio para o Web3Forms */
  async function send(form) {
    const msg = form.querySelector("[data-msg]");
    const btn = form.querySelector('[type="submit"]');
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith("COLE_")) {
      msg.hidden = false;
      msg.innerHTML = `${esc(tr(UI.notReady))} <a href="mailto:hello@nives.studio">hello@nives.studio</a>`;
      return;
    }
    // monta o e-mail com as perguntas na ordem, já legíveis
    const data = {
      access_key: WEB3FORMS_KEY,
      subject: `Pre-brief · ${F.service.en} · ${values.business || values.name}`,
      from_name: "Nives Studio — site",
      replyto: values.email,
      service: F.service.en,
      language: currentLang.toUpperCase()
    };
    F.steps.forEach((S) => S.fields.forEach((f) => {
      let v = values[f.name];
      if (f.options) v = (Array.isArray(v) ? v : v === "" || v == null ? [] : [v]).map((i) => opts(f)[i]).join(", ");
      data[f.label.en] = v || "—";
    }));
    data.email = values.email;
    data.name = values.name;

    btn.disabled = true;
    btn.querySelector(".roll").textContent = tr(UI.sending);
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const json = await r.json().catch(() => ({}));
      if (r.status === 200 && json.success !== false) { go(1); return; }
      throw new Error(json.message || r.status);
    } catch (err) {
      btn.disabled = false;
      btn.querySelector(".roll").textContent = tr(UI.send);
      NV.rollify(btn.querySelector(".roll"));
      msg.hidden = false;
      msg.innerHTML = `${esc(tr(UI.error))} <a href="mailto:hello@nives.studio">hello@nives.studio</a>`;
    }
  }

  // ao trocar de idioma, guarda o que já foi digitado antes de remontar
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    const form = mount.querySelector("[data-form]");
    if (form) save(form);
  }, true));

  NV.start({ render });
})();
