/* =========================================================
   STUDIO NIVES — enquiry.js
   Pré-briefing em etapas. Lê perguntas, regras e textos de
   enquiry-data.js; desenha a etapa atual, valida, guarda as
   respostas na sessão e envia pelo Web3Forms.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const mount = $("[data-enquiry]");
  if (!mount) return;
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => (root.lang.startsWith("pt") ? "pt" : "en");
  const S = () => ENQ_TEXT[lang()];
  const tl = (o, l = lang()) => (o == null ? "" : typeof o === "string" ? o : o[l] ?? o.en);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const pad = n => String(n).padStart(2, "0");
  const val = x => (typeof x === "function" ? x(A) : x);

  /* ---------- estado (guardado na sessão: voltar ou trocar de idioma não apaga nada) ---------- */
  let A = {}, step = 0, maxStep = 0, errors = {}, sending = false, done = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(ENQ_CONFIG.storageKey) || "null");
    if (saved) { A = saved.A || {}; step = saved.step || 0; maxStep = saved.maxStep || 0; }
  } catch (e) {}
  const save = () => { try { sessionStorage.setItem(ENQ_CONFIG.storageKey, JSON.stringify({ A, step, maxStep })); } catch (e) {} };

  /* CTA dos serviços: ?service=identity | graphic | unsure */
  const qs = new URLSearchParams(location.search).get("service");
  if (qs && ENQ_SERVICES.some(s => s.id === qs) && A.service !== qs) {
    A.service = qs;
    if (step === 0) { maxStep = Math.max(maxStep, 1); }
  }

  /* ---------- visibilidade e obrigatoriedade ---------- */
  const modVisible = m => !m.when || !!m.when(A);
  const fieldVisible = (m, f) => modVisible(m) && (!f.when || !!f.when(A));
  const isRequired = f => !!val(f.required);
  const visibleFields = st => st.modules.flatMap(m => (modVisible(m) ? m.fields.filter(f => fieldVisible(m, f)).map(f => ({ m, f })) : []));

  /* ---------- formatação das faixas de investimento ---------- */
  function rangeLabels() {
    const svc = A.service || "unsure";
    const cur = A.budgetCurrency || ENQ_INVESTMENT.defaultCurrency[lang()];
    const fmt = n => new Intl.NumberFormat(lang() === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);
    return (ENQ_INVESTMENT.ranges[svc][cur] || []).map(([a, b], i) => ({
      id: "r" + i,
      label: a == null ? `${S().under} ${fmt(b)}` : b == null ? `${S().over} ${fmt(a)}` : `${fmt(a)} – ${fmt(b)}`
    }));
  }

  /* =========================================================
     DESENHO DOS CAMPOS
     ========================================================= */
  const errMsg = id => (errors[id] ? `<p class="fld__err" id="err-${id}">${esc(errors[id])}</p>` : "");
  const aria = id => (errors[id] ? `aria-invalid="true" aria-describedby="err-${id}"` : "");
  const reqMark = f => (isRequired(f) ? ` <span class="fld__req">${esc(S().required)}</span>` : "");

  function optionList(f, name, type, opts, current) {
    const max = f.max || 0, picked = Array.isArray(current) ? current : [];
    return opts.map(op => {
      const checked = type === "radio" ? current === op.id : picked.includes(op.id);
      const disabled = type === "checkbox" && max && picked.length >= max && !checked;
      return `<label class="opt ${f.style === "cards" ? "opt--card" : ""} ${checked ? "is-on" : ""} ${disabled ? "is-off" : ""}">
        <input type="${type}" name="${name}" value="${esc(op.id)}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""} data-field="${f.id}">
        <span class="opt__box" aria-hidden="true"></span>
        <span class="opt__text"><span class="opt__label">${esc(op[lang()] || op.en)}</span>${op.desc ? `<span class="opt__desc">${esc(tl(op.desc))}</span>` : ""}</span>
      </label>`;
    }).join("");
  }

  const R = {
    text: f => input(f, "text"), email: f => input(f, "email"), tel: f => input(f, "tel"),
    url: f => input(f, "url"), date: f => input(f, "date"), number: f => input(f, "number"),
    textarea: f => `<div class="fld"><label class="fld__label" for="f-${f.id}">${esc(tl(f.label))}${reqMark(f)}</label>
      <textarea id="f-${f.id}" rows="3" data-field="${f.id}" ${aria(f.id)}>${esc(A[f.id] || "")}</textarea>${errMsg(f.id)}</div>`,
    links: f => `<div class="fld"><label class="fld__label" for="f-${f.id}">${esc(tl(f.label))}</label>
      <textarea id="f-${f.id}" rows="2" data-field="${f.id}" placeholder="https://" ${aria(f.id)}>${esc(A[f.id] || "")}</textarea>
      <p class="fld__hint">${lang() === "pt" ? "Um link por linha — Google Drive, Dropbox, Pinterest, Behance…" : "One link per line — Google Drive, Dropbox, Pinterest, Behance…"}</p></div>`,
    note: f => `<p class="fld__note">${esc(tl(f.label))}</p>`,
    radio: f => choice(f, "radio", f.options),
    yesno: f => choice(f, "radio", YESNO),
    checks: f => choice(f, "checkbox", f.options),
    scope: scopeField,
    investment: investmentField,
    review: reviewField,
    consent: f => `<div class="fld fld--consent">
      <label class="opt ${A.consent ? "is-on" : ""}"><input type="checkbox" data-field="consent" value="yes" ${A.consent ? "checked" : ""} ${aria("consent")}>
        <span class="opt__box" aria-hidden="true"></span>
        <span class="opt__text"><span class="opt__label serif-label">${esc(S().consent)} <a href="${ENQ_CONFIG.privacyUrl}" target="_blank" rel="noopener">${esc(S().privacy)}</a>.</span></span></label>
      ${errMsg("consent")}
      <p class="fld__note">${esc(S().notContract)}</p></div>`
  };

  function input(f, type) {
    const auto = f.autocomplete ? `autocomplete="${f.autocomplete}"` : "";
    const extra = type === "number" ? 'inputmode="numeric" min="0"' : "";
    return `<div class="fld"><label class="fld__label" for="f-${f.id}">${esc(tl(f.label))}${reqMark(f)}</label>
      <input id="f-${f.id}" type="${type}" data-field="${f.id}" value="${esc(A[f.id] || "")}" ${auto} ${extra} ${isRequired(f) ? "required" : ""} ${aria(f.id)}>${errMsg(f.id)}</div>`;
  }

  function choice(f, type, opts) {
    const all = f.other ? [...opts, o("other", "Other", "Outro")] : opts;
    const cur = A[f.id];
    const showOther = f.other && (Array.isArray(cur) ? cur.includes("other") : cur === "other");
    return `<fieldset class="fld fld--choice ${f.style === "cards" ? "fld--cards" : ""}" ${aria(f.id)}>
      <legend class="fld__label">${esc(tl(f.label))}${reqMark(f)}${f.max ? ` <span class="fld__req">${esc(S().maxPick(f.max))}</span>` : ""}</legend>
      <div class="opts">${optionList(f, "f-" + f.id, type, all, cur)}</div>
      ${showOther ? `<div class="fld fld--other"><label class="sr-only" for="f-${f.id}Other">${esc(S().other)}</label><input id="f-${f.id}Other" type="text" data-field="${f.id}Other" placeholder="${esc(S().other)}" value="${esc(A[f.id + "Other"] || "")}"></div>` : ""}
      ${errMsg(f.id)}</fieldset>`;
  }

  function scopeField(f) {
    const sel = A.scope || [];
    const cats = DISCIPLINES.map((d, i) => {
      const n = sel.filter(s => s.startsWith(d.id + ":")).length;
      const items = d.items.map(([id, en, pt]) => {
        const key = `${d.id}:${id}`, on = sel.includes(key);
        return `<label class="opt opt--chip ${on ? "is-on" : ""}"><input type="checkbox" value="${key}" data-field="scope" ${on ? "checked" : ""}>
          <span class="opt__box" aria-hidden="true"></span><span class="opt__text"><span class="opt__label">${esc(lang() === "pt" ? pt : en)}</span></span></label>`;
      }).join("");
      const other = sel.includes(`${d.id}:other`) ? `<div class="fld fld--other"><input type="text" data-field="scopeOther_${d.id}" placeholder="${esc(S().other)}" value="${esc(A["scopeOther_" + d.id] || "")}" aria-label="${esc(S().other)}"></div>` : "";
      return `<details class="cat" data-cat="${d.id}" ${n || openCats.has(d.id) ? "open" : ""}>
        <summary class="cat__head"><span class="cat__n">${pad(i + 1)} /</span><span>${esc(tl(d.name))}</span><span class="cat__count">${n ? `(${pad(n)})` : ""}</span><span class="acc__sign" aria-hidden="true"></span></summary>
        <div class="cat__body"><div class="opts opts--chips">${items}</div>${other}</div></details>`;
    }).join("");
    const names = sel.map(k => { const [c, i] = k.split(":"); const d = DISCIPLINES.find(x => x.id === c); const it = d && d.items.find(x => x[0] === i); return it ? (lang() === "pt" ? it[2] : it[1]) : k; });
    const guid = A.scopeGuidance === "yes";
    return `<div class="fld fld--scope" ${aria("scope")}>
      <p class="fld__label">${esc(tl(val(f.label)))}${reqMark(f)}</p>
      <div class="cats">${cats}</div>
      <label class="opt opt--guide ${guid ? "is-on" : ""}"><input type="checkbox" data-field="scopeGuidance" value="yes" ${guid ? "checked" : ""}><span class="opt__box" aria-hidden="true"></span><span class="opt__text"><span class="opt__label">${esc(S().guidance)}</span></span></label>
      ${errMsg("scope")}
      <div class="scope-sum" aria-live="polite"><p class="label">${esc(S().selected)} <span class="muted">(${pad(sel.length)})</span></p>
        <p class="scope-sum__list">${names.length ? esc(names.join(" · ")) : `<span class="muted">${esc(S().nothingSelected)}</span>`}</p></div>
    </div>`;
  }

  function investmentField(f) {
    const cur = A.budgetCurrency || ENQ_INVESTMENT.defaultCurrency[lang()];
    const curOpts = ENQ_INVESTMENT.currencies.map(c => `<label class="seg ${c === cur ? "is-on" : ""}"><input type="radio" name="f-budgetCurrency" value="${c}" data-field="budgetCurrency" ${c === cur ? "checked" : ""}><span>${c}</span></label>`).join("");
    const opts = [...rangeLabels().map(r => o(r.id, r.label, r.label)), ...f.extra];
    return `<fieldset class="fld fld--choice" ${aria(f.id)}>
      <legend class="fld__label">${esc(tl(f.label))}${reqMark(f)}</legend>
      <div class="segs" role="group" aria-label="${esc(S().currency)}"><span class="muted">${esc(S().currency)}</span>${curOpts}</div>
      <div class="opts">${optionList(f, "f-budget", "radio", opts, A.budget)}</div>
      ${errMsg(f.id)}</fieldset>`;
  }

  /* ---------- revisão: respostas agrupadas por etapa, cada grupo editável ---------- */
  function answerText(f, l) {
    const v = A[f.id];
    if (f.type === "scope") {
      const items = (A.scope || []).map(k => {
        const [c, i] = k.split(":"); const d = DISCIPLINES.find(x => x.id === c); const it = d && d.items.find(x => x[0] === i);
        const name = it ? (l === "pt" ? it[2] : it[1]) : k;
        return i === "other" && A["scopeOther_" + c] ? `${tl(d.name, l)}: ${A["scopeOther_" + c]}` : d ? `${tl(d.name, l)}: ${name}` : name;
      });
      if (A.scopeGuidance === "yes") items.push(ENQ_TEXT[l].guidance);
      return items;
    }
    if (f.type === "investment") {
      if (!v) return null;
      const r = rangeLabels().find(x => x.id === v);
      const ex = f.extra.find(x => x.id === v);
      return r ? `${r.label} (${A.budgetCurrency || ENQ_INVESTMENT.defaultCurrency[lang()]})` : ex ? ex[l] : v;
    }
    if (v == null || v === "" || (Array.isArray(v) && !v.length)) return null;
    const opts = f.type === "yesno" ? YESNO : f.options;
    const lab = id => { if (id === "other") return A[f.id + "Other"] || (l === "pt" ? "Outro" : "Other"); const op = (opts || []).find(x => x.id === id); return op ? op[l] : id; };
    if (Array.isArray(v)) return v.map(lab).join(", ");
    if (opts) return lab(v);
    return String(v);
  }

  function collect(l) {
    /* só o que está visível no percurso atual é enviado */
    return ENQ_STEPS.slice(0, 4).concat([ENQ_STEPS[4]]).map((st, si) => ({
      n: si + 1, title: tl(st.title, l),
      groups: st.modules.filter(modVisible).map(m => ({
        title: m.title ? tl(m.title, l) : "",
        rows: m.fields.filter(f => fieldVisible(m, f) && !["note", "review", "consent"].includes(f.type))
          .map(f => ({ q: tl(val(f.label), l), a: answerText(f, l) })).filter(r => r.a && (!Array.isArray(r.a) || r.a.length))
      })).filter(g => g.rows.length)
    }));
  }

  function reviewField() {
    const data = collect(lang());
    return `<div class="review">${data.map((s, i) => `
      <section class="review__step">
        <header class="review__head"><span class="muted">${pad(s.n)}</span><h3>${esc(s.title)}</h3>
          ${i < 4 ? `<button type="button" class="review__edit" data-goto="${i}">${esc(S().edit)}</button>` : ""}</header>
        ${s.groups.length ? s.groups.map(g => `${g.title ? `<p class="review__group">${esc(g.title)}</p>` : ""}
          <dl>${g.rows.map(r => `<div><dt>${esc(r.q)}</dt><dd>${Array.isArray(r.a) ? r.a.map(esc).join("<br>") : esc(r.a)}</dd></div>`).join("")}</dl>`).join("")
        : `<p class="muted">${esc(S().none)}</p>`}
      </section>`).join("")}</div>`;
  }

  /* =========================================================
     PÁGINA
     ========================================================= */
  const openCats = new Set();

  function shell() {
    const st = ENQ_STEPS[step], s = S(), total = ENQ_STEPS.length;
    const doneCount = Math.min(maxStep, total);
    mount.innerHTML = `
      <section class="enq__intro grid">
        <p class="enq__label">${esc(s.pageLabel)}</p>
        <h1 class="enq__title" data-reveal="title"><span class="rv"><span class="rv__in">${esc(s.headline)}</span></span></h1>
        <p class="enq__lead">${esc(s.intro)}</p>
        <p class="enq__note muted">${esc(s.note)}</p>
      </section>
      <div class="enq__body grid">
        <aside class="enq__side" aria-label="${esc(s.step)}">
          <p class="enq__stepno"><span>${esc(s.step)} ${pad(step + 1)}</span> <span class="muted">/ ${pad(total)}</span></p>
          <h2 class="enq__steptitle" tabindex="-1" data-step-title>${esc(tl(st.title))}</h2>
          <p class="enq__stepdesc">${esc(tl(st.desc))}</p>
          <div class="enq__bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${doneCount}" aria-valuetext="${esc(s.progress(doneCount, total))}"><span style="--p:${(step + 1) / total}"></span></div>
          <ol class="enq__index">${ENQ_STEPS.map((x, i) => `
            <li class="${i === step ? "is-current" : i < maxStep || i < step ? "is-done" : ""}">
              <button type="button" data-goto="${i}" ${i > maxStep ? "disabled" : ""} ${i === step ? 'aria-current="step"' : ""}>
                <span class="enq__n">${pad(i + 1)}</span><span>${esc(tl(x.title))}</span><span class="enq__tick" aria-hidden="true">${i < step || (i < maxStep && i !== step) ? "✓" : ""}</span></button></li>`).join("")}
          </ol>
        </aside>
        <form class="enq__form" novalidate data-form>
          <p class="enq__alert" role="alert" data-alert>${Object.keys(errors).length ? esc(s.errStep) : ""}</p>
          <div class="enq__step" data-step>${renderStep(st)}</div>
          <div class="enq__hp" aria-hidden="true"><label>Leave empty <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" data-honeypot></label></div>
          <div class="enq__status" data-status aria-live="polite"></div>
          <nav class="enq__nav">
            ${step > 0 ? `<button type="button" class="enq__back" data-back><span class="arrow" aria-hidden="true">←</span> ${esc(s.back)}</button>` : "<span></span>"}
            <button type="submit" class="btn-start enq__next" data-next>${esc(step === total - 1 ? s.submit : step === total - 2 ? s.review : s.next)} <span class="arrow" aria-hidden="true">→</span></button>
          </nav>
        </form>
      </div>`;
    bind();
    document.dispatchEvent(new CustomEvent("contentchange"));
  }

  function renderStep(st) {
    let k = 0;
    return st.modules.filter(modVisible).map(m => {
      const fields = m.fields.filter(f => fieldVisible(m, f));
      if (!fields.length) return "";
      k++;
      return `<section class="mod">
        ${m.title ? `<h3 class="mod__title"><span class="muted">${pad(step + 1)}.${k}</span> ${esc(tl(m.title))}</h3>` : ""}
        ${fields.map(f => (R[f.type] ? R[f.type](f) : "")).join("")}
      </section>`;
    }).join("");
  }

  /* ---------- eventos ---------- */
  function bind() {
    const form = $("[data-form]");
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange);
    form.addEventListener("submit", e => { e.preventDefault(); next(); });
    const back = $("[data-back]"); back && back.addEventListener("click", () => go(step - 1));
  }
  /* delegados: continuam valendo quando a etapa é redesenhada */
  mount.addEventListener("click", e => { const b = e.target.closest("[data-goto]"); if (b && !b.disabled) go(+b.dataset.goto); });
  mount.addEventListener("toggle", e => {
    const d = e.target;
    if (d.matches && d.matches("details.cat")) d.open ? openCats.add(d.dataset.cat) : openCats.delete(d.dataset.cat);
  }, true);

  function onInput(e) {
    const el = e.target, id = el.dataset.field;
    if (!id || el.type === "checkbox" || el.type === "radio") return;
    A[id] = el.value;
    if (errors[id] && el.value.trim()) { delete errors[id]; el.removeAttribute("aria-invalid"); const m = $("#err-" + id); m && m.remove(); }
    save();
  }

  function onChange(e) {
    const el = e.target, id = el.dataset.field;
    if (!id || (el.type !== "checkbox" && el.type !== "radio")) return;
    if (el.type === "radio") A[id] = el.value;
    else if (id === "consent" || id === "scopeGuidance") A[id] = el.checked ? "yes" : "";
    else {
      const arr = new Set(A[id] || []);
      el.checked ? arr.add(el.value) : arr.delete(el.value);
      A[id] = [...arr];
    }
    delete errors[id];
    if (id === "scopeGuidance") delete errors.scope;
    save();
    /* as respostas mudam o percurso: redesenha a etapa mantendo o foco e a posição */
    const focusKey = `${id}|${el.value}`, y = scrollY;
    $("[data-step]").innerHTML = renderStep(ENQ_STEPS[step]);
    scrollTo(0, y);
    const again = $$(`[data-field="${id}"]`).find(x => `${id}|${x.value}` === focusKey);
    again && again.focus({ preventScroll: true });
    if (!Object.keys(errors).length) $("[data-alert]").textContent = "";
    document.dispatchEvent(new CustomEvent("contentchange"));
  }

  /* ---------- validação ---------- */
  function validate(st) {
    errors = {};
    const s = S();
    visibleFields(st).forEach(({ f }) => {
      const v = A[f.id];
      if (f.type === "scope") {
        if (isRequired(f) && !(A.scope || []).length && A.scopeGuidance !== "yes") errors.scope = s.errScope;
        return;
      }
      if (f.type === "consent") { if (A.consent !== "yes") errors.consent = s.errRequired; return; }
      if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) { errors[f.id] = s.errEmail; return; }
      if (!isRequired(f)) return;
      const empty = v == null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length);
      if (empty) errors[f.id] = ["radio", "yesno", "checks", "investment"].includes(f.type) ? s.errChoose : s.errRequired;
    });
    return !Object.keys(errors).length;
  }

  /* ---------- navegação entre etapas ---------- */
  function go(i, focusTitle = true) {
    if (i < 0 || i >= ENQ_STEPS.length || i > maxStep) return;
    errors = {};
    const formTop = () => { const f = $(".enq__body"); return f ? f.getBoundingClientRect().top + scrollY - 90 : 0; };
    const paint = () => {
      step = i; save(); shell();
      const t = formTop();
      if (scrollY > t) scrollTo({ top: t, behavior: reduced ? "auto" : "smooth" });
      if (focusTitle) $("[data-step-title]").focus({ preventScroll: true });
    };
    const box = $("[data-step]");
    if (!box || reduced) return paint();
    box.classList.add("is-leaving");
    setTimeout(paint, 180);
  }

  function next() {
    if (sending) return;
    const st = ENQ_STEPS[step];
    if (!validate(st)) {
      $("[data-step]").innerHTML = renderStep(st);
      $("[data-alert]").textContent = S().errStep;
      const first = $('[aria-invalid="true"]', mount);
      if (first) {
        first.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
        const focusable = first.matches("input, textarea") ? first : $("input, textarea", first);
        focusable && focusable.focus({ preventScroll: true });
      }
      return;
    }
    if (step < ENQ_STEPS.length - 1) { maxStep = Math.max(maxStep, step + 1); go(step + 1); }
    else submit();
  }

  /* =========================================================
     ENVIO — Web3Forms (fetch, sem sair da página)
     ========================================================= */
  function buildMessage() {
    const data = collect("en");
    const lines = ["NEW PROJECT ENQUIRY — Studio Nives website", `Visitor language: ${lang() === "pt" ? "Portuguese" : "English"}`, ""];
    data.forEach(s => {
      lines.push(`— ${pad(s.n)} ${s.title.toUpperCase()}`);
      s.groups.forEach(g => {
        if (g.title) lines.push(`[${g.title}]`);
        g.rows.forEach(r => lines.push(`${r.q}\n  ${Array.isArray(r.a) ? r.a.join("\n  ") : r.a}`));
        lines.push("");
      });
      lines.push("");
    });
    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  async function submit() {
    const status = $("[data-status]"), btn = $("[data-next]"), s = S();
    const svc = ENQ_SERVICES.find(x => x.id === A.service);
    const brand = A.brand || A.brandLate || A.fullName || "—";
    if (!ENQ_CONFIG.accessKey || ENQ_CONFIG.accessKey === "YOUR_ACCESS_KEY_HERE") {
      status.innerHTML = `<p class="enq__error">${esc(s.notConfigured)} <a href="mailto:${ENQ_CONFIG.studioEmail}">${ENQ_CONFIG.studioEmail}</a>.</p>`;
      return;
    }
    if ($("[data-honeypot]").checked) return;                 // robô
    sending = true;
    btn.disabled = true; btn.setAttribute("aria-busy", "true");
    btn.innerHTML = `${esc(s.sending)}`;
    status.innerHTML = "";
    const payload = {
      access_key: ENQ_CONFIG.accessKey,
      subject: `New Project Enquiry — ${brand} — ${svc ? svc.en : "Not specified"}`,
      from_name: ENQ_CONFIG.fromName,
      name: A.fullName || "",
      email: A.email || "",
      replyto: A.email || "",
      message: buildMessage(),
      service: svc ? svc.en : "",
      language: lang() === "pt" ? "Portuguese" : "English",
      botcheck: false
    };
    try {
      const res = await fetch(ENQ_CONFIG.endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload)
      });
      let json = {};
      try { json = await res.json(); } catch (e) {}
      if (res.ok && json.success === true) return success();
      throw Object.assign(new Error(json.message || "api"), { api: true });
    } catch (err) {
      sending = false;
      btn.disabled = false; btn.removeAttribute("aria-busy");
      btn.innerHTML = `${esc(s.retry)} <span class="arrow" aria-hidden="true">→</span>`;
      status.innerHTML = `<p class="enq__error">${esc(err.api ? s.errApi : s.errNet)}</p>`;
    }
  }

  function success() {
    done = true;
    try { sessionStorage.removeItem(ENQ_CONFIG.storageKey); } catch (e) {}
    const s = S();
    mount.innerHTML = `
      <section class="enq__done grid" tabindex="-1" data-done>
        <p class="enq__label">${esc(s.pageLabel)}</p>
        <h1 class="enq__title" data-reveal="title"><span class="rv"><span class="rv__in">${esc(s.successTitle)}</span></span></h1>
        <p class="enq__lead">${esc(s.successBody)}</p>
        <a class="arrow-link enq__home" href="../"><span class="arrow" aria-hidden="true">←</span> ${esc(s.successBack)}</a>
      </section>`;
    scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    $("[data-done]").focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("contentchange"));
  }

  /* ---------- idioma: redesenha sem perder nada ---------- */
  document.addEventListener("langchange", () => { if (done) return success(); errors = {}; shell(); });
  shell();
})();
