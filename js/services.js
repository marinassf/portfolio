/* =========================================================
   NIVES STUDIO — services.js
   Página de serviços + FAQ. As listas (o que vem no pacote, impresso,
   digital e as perguntas) ficam em js/i18n.js, em EN e PT.
   O que é comum às páginas está em common.js.
   ========================================================= */

(() => {
  const { esc, reduceMotion } = NV;

  function render() {
    // grupos de entregas: título + lista
    document.querySelectorAll("[data-groups]").forEach((box) => {
      box.innerHTML = t(box.dataset.groups).map(([title, list]) => `
        <div class="group">
          <h4 class="label group__title">${esc(title)}</h4>
          <ul class="text group__list">${list.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>`).join("");
    });

    // FAQ: perguntas que abrem e fecham
    const faq = document.querySelector("[data-faq]");
    const open = [...faq.querySelectorAll("details[open]")].map((d) => d.dataset.i);
    faq.innerHTML = t("faq.items").map(([q, a], i) => `
      <details class="faq__item" data-i="${i}"${open.includes(String(i)) ? " open" : ""}>
        <summary class="text"><span class="faq__q">${esc(q)}</span><span class="faq__icon" aria-hidden="true"></span></summary>
        <p class="text faq__a">${esc(a)}</p>
      </details>`).join("");
  }

  // blocos entram ao aparecer
  const els = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("is-in"));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  // quem chega por services.html#faq cai direto nas perguntas
  NV.start({ render });
})();
