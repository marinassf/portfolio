/* =========================================================
   NIVES STUDIO — i18n.js
   Todo o copy do site, em EN e PT.
   · No HTML, cada texto tem data-i18n="chave" (texto) ou é montado
     pelo JS a partir destas listas (serviços e FAQ).
   · Para um idioma novo: copie o bloco "en", troque a sigla e traduza;
     depois crie um botão data-lang="xx" no topo das páginas.
   · "\n" num texto = quebra de linha (usado nos títulos).
   · Idioma inicial: ?lang=pt na URL > escolha salva > idioma do navegador > EN.
   ========================================================= */

const I18N = {
  en: {
    /* ---------- geral ---------- */
    "footer.faq": "FAQ",
    "footer.enquiries": "Project enquiries",
    "footer.hand": "new projects ↑",
    "footer.about": "Nives Studio is an independent brand identity and graphic design studio led by Marina Santana. Based in Brazil, working worldwide.",
    "services.lede": "The studio works on two fronts: identity systems built on a clear strategy, and the pieces that take them into the world — print, packaging and digital. Every project is led by Marina, from the first conversation to the final files.",
    "intro.b": "Brands with a point of view.",
    "intro.a": "Independent design studio, based in Brazil.",
    "meta.title": "Nives Studio — Visual identity & graphic design",
    "meta.description": "Nives Studio is an independent brand identity and graphic design studio led by Marina Santana. Based in Brazil, working worldwide.",
    "meta.services": "Services — Nives Studio",
    "nav.skip": "Skip to content",
    "nav.work": "Projects",
    "nav.services": "Services",
    "nav.contact": "Contact",


    "work.view": "Open project ↗",


    /* ---------- serviços ---------- */
    "services.title": "Services.",
    "services.inquire": "Inquire ↗",
    "s1.name": "Visual Identity",
    "s1.q": "From strategy to system.",
    "s1.p": "Positioning, personality and creative direction come first. Then the visual language: logo system, typography, colour, graphic elements and art direction, all documented in clear guidelines.",
    "s1.pkg": "The Signature Package",
    "s1.groups": [["Discovery", ["Brand discovery", "Narrative & personality", "Visual positioning", "Concept & moodboard"]], ["Identity system", ["Primary & secondary logos", "Supporting marks", "Colour palette", "Typography", "Graphic elements", "Image & art direction"]], ["Delivery", ["Application previews", "Brand guidelines", "Final file library"]]],
    "s1.more.q": "Need more?",
    "s1.more.p": "Add any graphic design service below.",
    "s1.subject": "Visual Identity — The Signature Package",
    "s2.name": "Graphic Design",
    "s2.q": "The identity, applied.",
    "s2.p": "Print, packaging and digital pieces, designed as part of an identity project or on their own, for brands that already have one.",
    "s2.groups": [
      ["Print", ["Editorial & publications", "Packaging & labels", "Stationery", "Catalogues & brochures", "Posters & menus"]],
      ["Digital", ["Social media", "Campaign assets", "Presentations", "Digital publications", "Newsletter design"]]
    ],
    "s2.note": "Standalone, or added to The Signature Package.",
    "s2.subject": "Graphic Design",

    /* ---------- FAQ ---------- */
    "faq.title": "The practical\nbits.",
    "faq.items": [["Who do you work with?", "Founders, independent businesses and professionals who see design as part of the business — often architecture studios, restaurants and independent practices, in Brazil and abroad."], ["How much does a project cost?", "It depends on the scope. You'll get a detailed proposal before committing to anything."], ["Can I pay in instalments?", "Yes — for clients in Brazil and abroad. Terms are in the proposal."], ["How do I start?", "Send the short pre-brief from the Services page. I reply with a proposal; once it's signed and the first payment is in, your dates are booked."], ["How long does it take?", "It depends on the project. Your proposal includes a timeline. Got a deadline? Say so early."], ["Can I customise The Signature Package?", "Yes. Add any graphic design service to it."], ["Can I hire you for just one piece?", "Yes, including work for brands that already have an identity."], ["Can I commission just a logo?", "No. A logo on its own rarely does the job, so I only design complete identity systems."], ["Do you work internationally?", "Yes. Fully remote, in English or Portuguese."], ["How do revisions work?", "Your proposal sets the rounds included. Anything extra is quoted separately."], ["What files will I receive?", "Print- and screen-ready finals. Formats and source files are agreed in the proposal."], ["Will I own the final designs?", "Rights are set out in the contract. Third-party assets may need their own licences."], ["Is printing included?", "No. You get production-ready artwork; printing is arranged separately."], ["Can we work together on an ongoing basis?", "Yes — recurring projects and agency collaborations, depending on availability."]],

    /* ---------- contato / rodapé ---------- */
    "footer.top": "Back to top ↑",
    "footer.subject": "New project",

    "status.country": "Brasil",
    "status.open": "studio open",
    "status.lunch": "lunch break",
    "status.closed": "studio closed",
    "weather.clear": "clear sky",
    "weather.cloudy": "cloudy",
    "weather.fog": "foggy",
    "weather.rain": "raining",
    "weather.storm": "storm",

    /* ---------- página de projeto ---------- */
    "project.scope": "Discipline",
    "project.sector": "Sector",
    "project.year": "Year",
    "project.intro": "One sentence: what was made, and for whom.",
    "ch.1.title": "Context",
    "ch.1.body": "Who the client is, what moment the business was in and what had to change. Plain facts, two or three sentences.",
    "ch.2.title": "The idea",
    "ch.2.body": "The single idea the identity is built on — often an image or a metaphor taken from the business itself — and why it belongs to this brand only.",
    "ch.3.title": "The system",
    "ch.3.body": "How the idea became a system: mark, type, colour, graphic rules and where it lives now. End with a thank-you to the client.",
    "project.prev": "Previous",
    "project.next": "Next",
    "project.all": "All projects",
    "slider.prev": "Previous image",
    "slider.next": "Next image"
  },

  pt: {
    /* ---------- geral ---------- */
    "footer.faq": "FAQ",
    "footer.enquiries": "Novos projetos",
    "footer.hand": "novos projetos ↑",
    "footer.about": "Nives Studio é um estúdio independente de identidade visual e design gráfico, liderado por Marina Santana. No Brasil, atendendo o mundo.",
    "services.lede": "O estúdio trabalha em duas frentes: sistemas de identidade construídos sobre uma estratégia clara, e as peças que levam essas marcas para o mundo — impresso, embalagem e digital. Todo projeto é conduzido pela Marina, da primeira conversa aos arquivos finais.",
    "intro.b": "Marcas com ponto de vista.",
    "intro.a": "Estúdio independente de design, no Brasil.",
    "meta.title": "Nives Studio — Identidade visual & design gráfico",
    "meta.description": "Nives Studio é um estúdio independente de identidade visual e design gráfico, liderado por Marina Santana. No Brasil, atendendo o mundo.",
    "meta.services": "Serviços — Nives Studio",
    "nav.skip": "Pular para o conteúdo",
    "nav.work": "Projetos",
    "nav.services": "Serviços",
    "nav.contact": "Contato",


    "work.view": "Abrir projeto ↗",


    /* ---------- serviços ---------- */
    "services.title": "Serviços.",
    "services.inquire": "Quero um orçamento ↗",
    "s1.name": "Identidade Visual",
    "s1.q": "Da estratégia ao sistema.",
    "s1.p": "Primeiro vêm posicionamento, personalidade e direção criativa. Depois, a linguagem visual: sistema de logo, tipografia, cor, elementos gráficos e direção de arte, tudo documentado em um manual claro.",
    "s1.pkg": "O Pacote Signature",
    "s1.groups": [["Descoberta", ["Descoberta da marca", "Narrativa & personalidade", "Posicionamento visual", "Conceito & moodboard"]], ["Sistema de identidade", ["Logos principal & secundários", "Marcas de apoio", "Paleta de cores", "Tipografia", "Elementos gráficos", "Direção de imagem & de arte"]], ["Entrega", ["Prévias de aplicação", "Manual da marca", "Biblioteca de arquivos finais"]]],
    "s1.more.q": "Precisa de mais?",
    "s1.more.p": "Adicione qualquer serviço de design gráfico abaixo.",
    "s1.subject": "Identidade Visual — Pacote Signature",
    "s2.name": "Design Gráfico",
    "s2.q": "A identidade, aplicada.",
    "s2.p": "Peças impressas, embalagens e digitais, criadas dentro de um projeto de identidade ou à parte, para marcas que já têm uma.",
    "s2.groups": [
      ["Impresso", ["Editorial & publicações", "Embalagens & rótulos", "Papelaria", "Catálogos & folders", "Cartazes & cardápios"]],
      ["Digital", ["Redes sociais", "Peças de campanha", "Apresentações", "Publicações digitais", "Design de newsletter"]]
    ],
    "s2.note": "Avulso, ou somado ao Pacote Signature.",
    "s2.subject": "Design Gráfico",

    /* ---------- FAQ ---------- */
    "faq.title": "As questões\npráticas.",
    "faq.items": [["Com quem você trabalha?", "Fundadores, negócios independentes e profissionais que enxergam o design como parte do negócio — muitas vezes escritórios de arquitetura, restaurantes e profissionais autônomos, no Brasil e fora dele."], ["Quanto custa um projeto?", "Depende do escopo. Você recebe uma proposta detalhada antes de fechar qualquer coisa."], ["Posso parcelar?", "Sim — para clientes do Brasil e de fora. As condições vêm na proposta."], ["Como eu começo?", "Preencha o pré-briefing curtinho na página de Serviços. Eu respondo com uma proposta; contrato assinado e primeiro pagamento feito, suas datas ficam reservadas."], ["Quanto tempo leva?", "Depende do projeto. A proposta traz um cronograma. Tem prazo? Me avise logo no começo."], ["Posso personalizar o Pacote Signature?", "Sim. Dá para somar qualquer serviço de design gráfico."], ["Posso contratar só uma peça?", "Sim, inclusive para marcas que já têm identidade."], ["Posso encomendar só um logo?", "Não. Um logo sozinho quase nunca resolve, por isso só desenho sistemas de identidade completos."], ["Você atende fora do Brasil?", "Sim. Tudo a distância, em português ou em inglês."], ["Como funcionam as alterações?", "A proposta define as rodadas incluídas. O que passar disso é orçado à parte."], ["Quais arquivos eu recebo?", "Finais prontos para impressão e tela. Formatos e arquivos abertos são combinados na proposta."], ["Os designs finais serão meus?", "Os direitos ficam definidos no contrato. Recursos de terceiros podem pedir licença própria."], ["A impressão está incluída?", "Não. Você recebe a arte final pronta para produção; a gráfica é combinada à parte."], ["Podemos trabalhar juntos de forma contínua?", "Sim — projetos recorrentes e parcerias com agências, conforme a agenda."]],

    /* ---------- contato / rodapé ---------- */
    "footer.top": "Voltar ao topo ↑",
    "footer.subject": "Novo projeto",

    "status.country": "Brasil",
    "status.open": "estúdio aberto",
    "status.lunch": "pausa para o almoço",
    "status.closed": "estúdio fechado",
    "weather.clear": "céu limpo",
    "weather.cloudy": "nublado",
    "weather.fog": "neblina",
    "weather.rain": "chovendo",
    "weather.storm": "tempestade",

    /* ---------- página de projeto ---------- */
    "project.scope": "Disciplina",
    "project.sector": "Setor",
    "project.year": "Ano",
    "project.intro": "Uma frase: o que foi feito, e para quem.",
    "ch.1.title": "Contexto",
    "ch.1.body": "Quem é o cliente, em que momento o negócio estava e o que precisava mudar. Fatos simples, em duas ou três frases.",
    "ch.2.title": "A ideia",
    "ch.2.body": "A ideia única em que a identidade se apoia — muitas vezes uma imagem ou metáfora tirada do próprio negócio — e por que ela pertence só a esta marca.",
    "ch.3.title": "O sistema",
    "ch.3.body": "Como a ideia virou sistema: marca, tipografia, cor, regras gráficas e onde ela vive hoje. Feche agradecendo ao cliente.",
    "project.prev": "Anterior",
    "project.next": "Próximo",
    "project.all": "Todos os projetos",
    "slider.prev": "Imagem anterior",
    "slider.next": "Próxima imagem"
  }
};

const LANGS = Object.keys(I18N);

function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS.includes(q)) return q;
  try {
    const saved = localStorage.getItem("nives-lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch (e) {}
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : "en";
}

let currentLang = detectLang();

/* t("chave") → texto (ou lista) no idioma atual; cai para EN se faltar */
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) ?? I18N.en[key] ?? key;
}

/* pega {en, pt} de um campo do data.js */
function pick(field) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[currentLang] ?? field.en ?? "";
}

function applyI18n() {
  document.documentElement.lang = currentLang === "pt" ? "pt-BR" : currentLang;
  const titleKey = document.body.dataset.title || "meta.title";
  document.title = t(titleKey);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = t("meta.description");

  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang)));

  document.dispatchEvent(new CustomEvent("langchange", { detail: currentLang }));
}

function setLang(lang) {
  if (!LANGS.includes(lang) || lang === currentLang) return;
  currentLang = lang;
  try { localStorage.setItem("nives-lang", lang); } catch (e) {}
  applyI18n();
}
