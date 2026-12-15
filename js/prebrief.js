/* =========================================================
   NIVES STUDIO — prebrief.js
   Pré-briefing: um formulário único, em etapas, com três fluxos.
     prebrief.html               → a pessoa escolhe o serviço
     prebrief.html?s=identity    → Visual Identity já marcado
     prebrief.html?s=design      → Graphic Design já marcado
     prebrief.html?s=unsure      → Not sure yet já marcado

   Tudo o que muda com frequência fica nas configurações abaixo:
     1. WEB3FORMS_KEY ........ chave de envio
     2. COMMERCIAL ........... tabelas de preço (PT = BRL, EN = USD), independentes
     3. UI ................... textos da interface
     4. FIELDS / STEPS / FLOWS perguntas, etapas e fluxos
   O idioma do site define a tabela comercial. Nada de câmbio, nem de país.
   ========================================================= */

/* ---------- 1. envio ---------- */
const WEB3FORMS_KEY = "473c75d4-8eaf-4759-a453-7a72938c9586";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const STORE_KEY = "nives-prebrief";              // sessionStorage (só nesta aba)
const PRIVACY_URL = "";                           // PENDENTE: preencher quando existir a política de privacidade

/* ---------- 2. tabelas comerciais ----------
   Faixas: mínimo incluso, máximo excluído (max: null = "ou mais").
   As duas tabelas são definidas à parte. Nunca derivar uma da outra. */
const COMMERCIAL = {
  pt: {
    locale: "pt-BR", currency: "BRL", symbol: "R$",
    identity: {
      startingPrice: 2200,
      ranges: [[0, 2200], [2200, 3000], [3000, 5000], [5000, 8000], [8000, null]]
    },
    design: {
      startingPrice: 200,
      ranges: [[0, 200], [200, 600], [600, 1200], [1200, 2500], [2500, 5000], [5000, null]]
    },
    unsure: {
      startingPrice: null,
      ranges: [[0, 500], [500, 1500], [1500, 3000], [3000, 5000], [5000, null]]
    },
    revisionHourlyRate: 80
  },
  en: {
    locale: "en-US", currency: "USD", symbol: "US$",
    identity: {
      startingPrice: 750,
      ranges: [[0, 750], [750, 1000], [1000, 1500], [1500, 2500], [2500, null]]
    },
    design: {
      startingPrice: 75,
      ranges: [[0, 75], [75, 250], [250, 500], [500, 1000], [1000, 2000], [2000, null]]
    },
    unsure: {
      startingPrice: null,
      ranges: [[0, 150], [150, 500], [500, 1000], [1000, 2000], [2000, null]]
    },
    revisionHourlyRate: 30
  }
};
const IDENTITY_MIN_DAYS = 21;    // 3–5 semanas: prazo menor que 3 semanas pede avaliação

/* ---------- 3. textos ---------- */
const L = (en, pt) => ({ en, pt });

const UI = {
  pageTitle: L("Project inquiry", "Novo projeto"),
  eyebrow: L("Project inquiry", "Novo projeto"),
  introTitle: L("Before we begin.", "Antes de começarmos."),
  introText: L("A little context goes a long way. Tell me about your project so I can understand what you need and put together a proposal.",
               "Conte um pouco sobre seu projeto para que eu possa entender suas necessidades e preparar uma proposta alinhada a elas."),
  introSmall: L("A few questions. No commitment.", "Algumas perguntas, sem compromisso."),
  step: L("Step", "Etapa"),
  of: L("of", "de"),
  optional: L("Optional", "Opcional"),
  continue: L("Continue", "Continuar"),
  back: L("Back", "Voltar"),
  reviewBtn: L("Review inquiry", "Revisar projeto"),
  send: L("Send inquiry", "Enviar projeto"),
  sending: L("Sending…", "Enviando…"),
  edit: L("Edit", "Editar"),
  required: L("Please answer this question.", "Responda esta pergunta."),
  requiredOne: L("Please choose at least one option.", "Escolha pelo menos uma opção."),
  badEmail: L("This email address doesn't look right.", "Este e-mail parece incompleto."),
  pastDate: L("Please choose a date from today onwards.", "Escolha uma data a partir de hoje."),
  fixErrors: L("A few answers still need your attention.", "Algumas respostas ainda precisam de atenção."),
  selectCountry: L("Select a country", "Selecione um país"),
  starting: { identity: L("Starting at {p}.", "A partir de {p}."), design: L("Projects starting at {p}.", "Projetos a partir de {p}.") },
  budgetNote: {
    identity: L("The Signature Package starts at {p}.", "O Signature Package tem investimento inicial de {p}."),
    design: L("Graphic design projects start at {p}.", "Os projetos de design gráfico têm investimento inicial de {p}.")
  },
  belowStart: {
    identity: L("The Signature Package starts at {p}. You're still welcome to share your project, and I'll let you know what's possible.",
                "O Signature Package tem investimento inicial de {p}. Você ainda pode compartilhar seu projeto para que eu possa avaliar as possibilidades."),
    design: L("Graphic design projects start at {p}. You're still welcome to share your project, and I'll let you know what's possible.",
              "Os projetos de design gráfico têm investimento inicial de {p}. Você ainda pode compartilhar seu projeto para que eu possa avaliar as possibilidades.")
  },
  budgetReset: L("The budget options changed with the language. Please choose one again.",
                 "As faixas de investimento mudaram com o idioma. Escolha uma novamente."),
  under: L("Under {a}", "Abaixo de {a}"),
  between: L("{a} to under {b}", "De {a} a menos de {b}"),
  orMore: L("{a} or more", "{a} ou mais"),
  noBudget: L("I haven't established a budget yet.", "Ainda não defini um orçamento."),
  timeline: L("Estimated timeline: 3–5 weeks, depending on scope and feedback.",
              "Prazo estimado: 3 a 5 semanas, conforme o escopo e os retornos."),
  shortDeadline: L("A Signature Package usually takes 3–5 weeks, so availability for this date will need to be checked.",
                   "Um Signature Package costuma levar de 3 a 5 semanas, então a disponibilidade para essa data precisa ser avaliada."),
  includesTitle: L("The Signature Package includes", "O Signature Package inclui"),
  reviewNote: L("Submitting an inquiry does not commit you to a project. A personalised proposal will be prepared based on the information provided.",
                "Enviar este formulário não gera nenhum compromisso. A proposta é preparada individualmente, com base nas informações enviadas."),
  privacy: L("Your information will only be used to review your inquiry and get in touch about your project.",
             "Suas informações serão usadas apenas para analisar o pedido e entrar em contato sobre o projeto."),
  privacyLink: L("Privacy policy", "Política de privacidade"),
  service: L("Service", "Serviço"),
  doneEyebrow: L("Inquiry received", "Projeto recebido"),
  doneTitle: L("Thank you for reaching out.", "Obrigada pelo contato."),
  doneText: L("Your inquiry has been sent. I'll review the details and get back to you about the next steps.",
              "Recebi as informações do seu projeto. Vou analisar os detalhes e entrar em contato para conversarmos sobre os próximos passos."),
  doneBack: L("Back to the studio", "Voltar ao estúdio"),
  sendError: L("The inquiry couldn't be sent. Your answers are still here, so you can try again, or write to me at",
               "Não foi possível enviar. Suas respostas continuam aqui; tente de novo ou me escreva em"),
  notConnected: L("The form isn't connected yet. Please write to me at", "O formulário ainda não está conectado. Me escreva em")
};

const SERVICES = {
  identity: { name: L("Visual Identity", "Identidade Visual"), mail: "Visual Identity",
              desc: L("A complete visual identity for a new brand or a new chapter of an existing one.",
                      "Uma identidade visual completa para uma marca nova ou para um novo momento de uma marca existente.") },
  design:   { name: L("Graphic Design", "Design Gráfico"), mail: "Graphic Design",
              desc: L("Design for a specific project, product, publication or application.",
                      "Design para um projeto, produto, publicação ou aplicação específica.") },
  unsure:   { name: L("Not sure yet", "Ainda não sei"), mail: "General Inquiry",
              desc: L("You have something in mind but need help defining what comes next.",
                      "Você tem algo em mente, mas precisa de ajuda para definir o próximo passo.") }
};

const PACKAGE = [
  L("Strategic briefing", "Briefing estratégico"),
  L("Market and competitor research", "Pesquisa de mercado e concorrentes"),
  L("Brand foundations and creative concept", "Fundamentos da marca e conceito criativo"),
  L("Moodboard and creative direction", "Moodboard e direção criativa"),
  L("Primary and secondary logos", "Logo principal e secundário"),
  L("Brand marks and variations, where relevant", "Símbolos e variações, quando fizer sentido"),
  L("Colour palette", "Paleta de cores"),
  L("Typography system", "Sistema tipográfico"),
  L("Supporting graphic elements", "Elementos gráficos de apoio"),
  L("Image direction", "Direção de imagem"),
  L("Presentation mockups", "Mockups de apresentação"),
  L("Visual identity guidelines", "Manual de identidade visual"),
  L("Organised final files", "Arquivos finais organizados"),
  L("Two rounds of refinements", "Duas rodadas de refinamentos")
];

/* opções: [id estável, EN, PT, grupo?] */
const O = (id, en, pt, group) => ({ id, label: L(en, pt), group });
const NOT_SURE = O("notsure", "Not sure yet", "Ainda não sei");
const YES = O("yes", "Yes", "Sim"), NO = O("no", "No", "Não");
const PRINT_DIGITAL = [O("print", "Printed", "Impresso"), O("digital", "Digital", "Digital"), O("both", "Both", "Os dois"), NOT_SURE];
const READY = [O("ready", "Yes, it's ready", "Sim, está pronto"), O("partly", "Partly", "Em parte"), O("notready", "Not yet", "Ainda não"), NOT_SURE];

const COUNTRIES = "AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW".split(" ");

/* ---------- 4. perguntas ----------
   Cada pergunta: id estável, tipo, obrigatória?, rótulo, dica, opções,
   show(a) = quando aparece, sec = seção do e-mail, mail = rótulo no e-mail.
   Respostas com o mesmo id são compartilhadas entre fluxos (ex.: business, country). */
const is = (id, v) => (a) => a[id] === v;
const has = (id, v) => (a) => Array.isArray(a[id]) && a[id].includes(v);
const anyOf = (id, list) => (a) => Array.isArray(a[id]) && a[id].some((x) => list.includes(x));

const F = {
  /* --- comuns --- */
  service: { type: "service", req: true, label: L("What are you looking for?", "O que você está procurando?") },
  business: { type: "text", req: true, unless: "businessTbd", sec: "business", mail: "Business or project",
    label: L("What is the name of your brand or business?", "Qual é o nome da sua marca ou negócio?"), auto: "organization" },
  businessTbd: { type: "check", sec: "business", mail: "Name still in development",
    label: L("The name is still in development", "O nome ainda está em definição") },
  country: { type: "country", req: true, sec: "inquiry", mail: "Client country",
    label: L("Where is your business based?", "Onde fica o seu negócio?") },
  city: { type: "text", sec: "inquiry", mail: "City or region",
    label: L("City or region", "Cidade ou região") },

  /* --- A1 Visual Identity --- */
  about: { type: "textarea", req: true, sec: "business", mail: "Business description",
    label: L("What does your business do?", "O que o seu negócio faz?"),
    hint: L("Tell me what you offer, who you serve, and a little about the business itself.",
            "Conte o que você oferece, para quem, e um pouco sobre o próprio negócio.") },
  stage: { type: "radio", req: true, sec: "business", mail: "Brand stage",
    label: L("Where is your brand right now?", "Em que momento a sua marca está?"),
    options: [O("new", "I'm building a new brand.", "Estou criando uma marca nova."),
              O("rebrand", "I'm rebranding an existing business.", "Estou reposicionando um negócio que já existe."),
              O("refresh", "My current identity needs a refresh.", "Minha identidade atual precisa de uma atualização."),
              O("extension", "I'm developing a new product or business extension.", "Estou desenvolvendo um novo produto ou extensão do negócio."),
              O("other", "Something else.", "Outra situação.")] },
  online: { type: "text", sec: "additional", mail: "Website / social",
    label: L("Where can I find you online?", "Onde posso encontrar você online?"),
    hint: L("Website, Instagram or any other relevant link. Leave it blank if you're not online yet.",
            "Site, Instagram ou outro link relevante. Pode deixar em branco se ainda não tiver.") },

  /* --- A2 --- */
  ctxNew: { type: "textarea", req: true, sec: "business", mail: "Project context", show: is("stage", "new"),
    label: L("What inspired you to start this business, and what are you hoping to build?", "O que levou você a criar este negócio, e o que espera construir?") },
  ctxRebrand: { type: "textarea", req: true, sec: "business", mail: "Project context", show: is("stage", "rebrand"),
    label: L("What's no longer working with your current identity?", "O que não funciona mais na sua identidade atual?") },
  ctxRefresh: { type: "textarea", req: true, sec: "business", mail: "Project context", show: is("stage", "refresh"),
    label: L("What would you like to improve, and what needs to remain?", "O que você gostaria de melhorar, e o que precisa permanecer?") },
  ctxExtension: { type: "textarea", req: true, sec: "business", mail: "Project context", show: is("stage", "extension"),
    label: L("How does this new venture relate to your existing brand?", "Como esse novo projeto se relaciona com a marca que já existe?") },
  ctxOther: { type: "textarea", req: true, sec: "business", mail: "Project context", show: (a) => !a.stage || a.stage === "other",
    label: L("Tell me a little about where your brand is right now.", "Conte um pouco sobre o momento atual da sua marca.") },
  audience: { type: "textarea", req: true, sec: "business", mail: "Target audience",
    label: L("Who are you hoping to reach?", "Quem você quer alcançar?"),
    hint: L("Describe your ideal audience in your own words.", "Descreva o seu público ideal com as suas palavras.") },
  different: { type: "textarea", sec: "business", mail: "What makes it different",
    label: L("What makes your business different?", "O que torna o seu negócio diferente?") },
  goals: { type: "checks", req: true, sec: "business", mail: "Objectives",
    label: L("What would you like this project to achieve?", "O que você espera deste projeto?"),
    options: [O("launch", "Launch a new business", "Lançar um negócio novo"),
              O("presence", "Build a stronger brand presence", "Fortalecer a presença da marca"),
              O("audience", "Reach a new audience", "Alcançar um novo público"),
              O("evolution", "Reflect the evolution of my business", "Refletir a evolução do negócio"),
              O("consistent", "Create a more consistent visual identity", "Ter uma identidade visual mais consistente"),
              O("perception", "Improve how my brand is perceived", "Melhorar a percepção da marca"),
              O("product", "Support a new product or service", "Apoiar um novo produto ou serviço"),
              O("other", "Other", "Outro")] },
  goalsOther: { type: "text", req: true, sec: "business", mail: "Objectives (other)", show: has("goals", "other"),
    label: L("Tell me more", "Conte mais") },
  whyNow: { type: "textarea", sec: "business", mail: "Why now",
    label: L("Why does this project feel important right now?", "Por que este projeto é importante agora?") },

  /* --- A3 --- */
  addons: { type: "checks", req: true, sec: "scope", mail: "Additional applications", grouped: true,
    label: L("What else might your brand need?", "Do que mais a sua marca pode precisar?"),
    hint: L("Select any additional applications you'd like to explore as part of your project.",
            "Marque as aplicações adicionais que você gostaria de considerar no projeto."),
    exclusive: ["none", "guidance"],
    groups: { print: L("Stationery & print", "Papelaria e impressos"), pack: L("Packaging", "Embalagem"),
              digital: L("Digital", "Digital"), more: L("Other applications", "Outras aplicações") },
    options: [O("cards", "Business cards", "Cartões de visita", "print"), O("letterheads", "Letterheads", "Papel timbrado", "print"),
              O("stationery", "Stationery sets", "Kits de papelaria", "print"), O("flyers", "Flyers and promotional materials", "Flyers e materiais promocionais", "print"),
              O("thanks", "Thank-you cards", "Cartões de agradecimento", "print"), O("stickers", "Stickers and tags", "Adesivos e tags", "print"),
              O("packaging", "Product packaging", "Embalagem de produto", "pack"), O("labels", "Labels", "Rótulos", "pack"),
              O("bags", "Shopping bags", "Sacolas", "pack"), O("tissue", "Tissue paper", "Papel de seda", "pack"),
              O("packvar", "Packaging variations", "Variações de embalagem", "pack"),
              O("social", "Social media templates", "Templates para redes sociais", "digital"), O("promo", "Digital promotional assets", "Peças digitais promocionais", "digital"),
              O("signature", "Email signatures", "Assinaturas de e-mail", "digital"), O("decks", "Presentation decks", "Apresentações", "digital"),
              O("menus", "Menus and price lists", "Cardápios e tabelas de preço", "more"), O("editorial", "Editorial materials", "Materiais editoriais", "more"),
              O("signage", "Signage and environmental graphics", "Sinalização e ambientação", "more"), O("custom", "Custom brand applications", "Aplicações sob medida", "more"),
              O("other", "Other", "Outro", "more"),
              O("none", "Nothing additional for now", "Nada além do pacote, por enquanto"),
              O("guidance", "I'm not sure, I'd love some guidance", "Não sei, gostaria de uma orientação")] },
  addonsOther: { type: "text", req: true, sec: "scope", mail: "Additional applications (other)", show: has("addons", "other"),
    label: L("Which other application?", "Qual outra aplicação?") },
  addonsDetails: { type: "textarea", sec: "scope", mail: "Quantities and specifications",
    show: (a) => Array.isArray(a.addons) && a.addons.some((x) => x !== "none" && x !== "guidance"),
    label: L("Is there anything specific I should know about these materials?", "Há algo específico que eu deva saber sobre esses materiais?"),
    hint: L("Quantities, formats, variations or anything particular.", "Quantidades, formatos, variações ou qualquer particularidade.") },
  considerations: { type: "textarea", sec: "scope", mail: "Considerations for the identity",
    label: L("Is there anything that should be considered when developing your new identity?", "Há algo que deva ser considerado no desenvolvimento da nova identidade?"),
    hint: L("Commercial restrictions, specific needs or existing requirements.", "Restrições comerciais, necessidades específicas ou exigências já existentes.") },

  /* --- B1 Graphic Design --- */
  projectName: { type: "text", req: true, sec: "business", mail: "Business or project", same: "business",
    label: L("What is the name of your business, brand or project?", "Qual é o nome do seu negócio, marca ou projeto?"), auto: "organization" },
  countryB: { type: "country", req: true, sec: "inquiry", mail: "Client country", same: "country",
    label: L("Where is your business or project based?", "Onde fica o seu negócio ou projeto?") },
  kinds: { type: "checks", req: true, sec: "scope", mail: "Design needed",
    label: L("What kind of design do you need?", "De que tipo de design você precisa?"),
    options: [O("packaging", "Packaging and labels", "Embalagens e rótulos"), O("books", "Books and publications", "Livros e publicações"),
              O("editorial", "Editorial design", "Design editorial"), O("brochures", "Brochures and catalogues", "Folders e catálogos"),
              O("posters", "Posters and promotional materials", "Cartazes e materiais promocionais"),
              O("stationery", "Stationery and printed materials", "Papelaria e impressos"),
              O("social", "Social media and digital assets", "Redes sociais e peças digitais"), O("decks", "Presentation decks", "Apresentações"),
              O("menus", "Menus and price lists", "Cardápios e tabelas de preço"), O("signage", "Signage and environmental graphics", "Sinalização e ambientação"),
              O("other", "Other", "Outro")] },
  kindsOther: { type: "text", req: true, sec: "scope", mail: "Design needed (other)", show: has("kinds", "other"),
    label: L("What else do you need?", "Do que mais você precisa?") },
  projectAbout: { type: "textarea", req: true, sec: "business", mail: "Project description",
    label: L("Tell me a little about your project.", "Conte um pouco sobre o projeto."),
    hint: L("What are you creating, why do you need it, and where will it be used?", "O que você está criando, por que precisa e onde vai ser usado?") },
  projectAudience: { type: "textarea", sec: "business", mail: "Target audience",
    label: L("Who is this project intended for?", "Para quem é este projeto?") },

  /* --- B2 especificações (só as das categorias marcadas) --- */
  pkProduct: { type: "text", sec: "specs", mail: "Packaging: product", block: "packaging", label: L("What type of product is this for?", "Para que tipo de produto é?") },
  pkCount: { type: "text", sec: "specs", mail: "Packaging: products / variations", block: "packaging", label: L("How many products or variations are involved?", "Quantos produtos ou variações?") },
  pkDieline: { type: "radio", sec: "specs", mail: "Packaging: dimensions / dielines", block: "packaging", label: L("Do you already have packaging dimensions or dielines?", "Você já tem as medidas ou a faca da embalagem?"), options: [YES, NO, NOT_SURE] },
  pkLegal: { type: "radio", sec: "specs", mail: "Packaging: mandatory information", block: "packaging",
    label: L("Are there any mandatory product or regulatory requirements?", "Existem informações obrigatórias ou exigências regulatórias?"),
    hint: L("You'll need to provide the product's mandatory legal information.", "As informações legais obrigatórias do produto ficam por sua conta."),
    options: [O("yes", "Yes, and I have the information", "Sim, e tenho as informações"), O("yesmissing", "Yes, but I don't have it yet", "Sim, mas ainda não tenho"), NO, NOT_SURE] },
  pubType: { type: "text", sec: "specs", mail: "Publication: type", block: "publication", label: L("What type of publication is it?", "Que tipo de publicação é?") },
  pubPages: { type: "text", sec: "specs", mail: "Publication: pages", block: "publication", label: L("Approximately how many pages will it have?", "Quantas páginas, aproximadamente?") },
  pubReady: { type: "radio", sec: "specs", mail: "Publication: content ready", block: "publication", label: L("Is the content ready?", "O conteúdo está pronto?"), options: READY },
  pubMedium: { type: "radio", sec: "specs", mail: "Publication: medium", block: "publication", label: L("Will it be printed, digital, or both?", "Vai ser impresso, digital ou os dois?"), options: PRINT_DIGITAL },
  prFormats: { type: "text", sec: "specs", mail: "Print: materials and formats", block: "print", label: L("What materials and formats do you need?", "Quais materiais e formatos você precisa?") },
  prPages: { type: "text", sec: "specs", mail: "Print: pages / variations", block: "print", label: L("Approximately how many pages or variations, if applicable?", "Quantas páginas ou variações, se for o caso?") },
  prSpecs: { type: "radio", sec: "specs", mail: "Print: dimensions / specifications", block: "print", label: L("Do you already have dimensions or printing specifications?", "Você já tem medidas ou especificações de impressão?"), options: [YES, NO, NOT_SURE] },
  prSupplier: { type: "radio", sec: "specs", mail: "Print: printing supplier", block: "print", label: L("Are you working with a printing supplier?", "Você já trabalha com alguma gráfica?"), options: [YES, NO, NOT_SURE] },
  dgPlatforms: { type: "text", sec: "specs", mail: "Digital: platforms", block: "digital", label: L("Which platforms will the materials be used on?", "Em quais plataformas os materiais serão usados?") },
  dgCount: { type: "text", sec: "specs", mail: "Digital: assets / variations", block: "digital", label: L("Approximately how many assets or variations do you need?", "Quantas peças ou variações, aproximadamente?") },
  dgFormat: { type: "radio", sec: "specs", mail: "Digital: templates or final artwork", block: "digital", label: L("Do you need editable templates or final artwork?", "Você precisa de templates editáveis ou artes finais?"),
    options: [O("templates", "Editable templates", "Templates editáveis"), O("final", "Final artwork", "Artes finais"), O("both", "Both", "Os dois"), NOT_SURE] },
  dkSlides: { type: "text", sec: "specs", mail: "Deck: slides", block: "deck", label: L("Approximately how many slides are required?", "Quantos slides, aproximadamente?") },
  dkPurpose: { type: "text", sec: "specs", mail: "Deck: purpose", block: "deck", label: L("What is the purpose of the presentation?", "Qual é o objetivo da apresentação?") },
  dkReady: { type: "radio", sec: "specs", mail: "Deck: content structured", block: "deck", label: L("Is the content already structured?", "O conteúdo já está estruturado?"), options: READY },
  mnPages: { type: "text", sec: "specs", mail: "Menu: pages / formats", block: "menu", label: L("How many pages or formats do you need?", "Quantas páginas ou formatos você precisa?") },
  mnMedium: { type: "radio", sec: "specs", mail: "Menu: medium", block: "menu", label: L("Will the material be printed, digital, or both?", "O material vai ser impresso, digital ou os dois?"), options: PRINT_DIGITAL },
  mnReady: { type: "radio", sec: "specs", mail: "Menu: content available", block: "menu", label: L("Is the content already available?", "O conteúdo já está disponível?"), options: READY },
  sgWhere: { type: "text", sec: "specs", mail: "Signage: location", block: "signage", label: L("Where will the design be installed?", "Onde o design vai ser instalado?") },
  sgMeasures: { type: "radio", sec: "specs", mail: "Signage: measurements / photos", block: "signage", label: L("Do you have measurements or photographs of the space?", "Você tem medidas ou fotos do espaço?"),
    options: [O("both", "Yes, both", "Sim, os dois"), O("some", "Some of them", "Alguns"), NO, NOT_SURE] },
  sgReqs: { type: "text", sec: "specs", mail: "Signage: production / installation", block: "signage", label: L("Are there any production or installation requirements?", "Existem exigências de produção ou instalação?") },
  otSpecs: { type: "textarea", sec: "specs", mail: "Other: formats and requirements", block: "other",
    label: L("Are there any specific formats, quantities or technical requirements I should know about?", "Há formatos, quantidades ou requisitos técnicos que eu deva saber?") },

  /* --- B3 --- */
  hasIdentity: { type: "radio", req: true, sec: "scope", mail: "Existing visual identity",
    label: L("Do you already have a visual identity?", "Você já tem uma identidade visual?"),
    options: [O("guides", "Yes, with brand guidelines", "Sim, com manual de marca"), O("noguides", "Yes, but without brand guidelines", "Sim, mas sem manual"),
              O("partial", "Partially", "Em parte"), O("no", "No", "Não"), O("notneeded", "This project doesn't require an existing identity", "Este projeto não depende de uma identidade existente")] },
  brandLink: { type: "text", sec: "scope", mail: "Link to brand materials", show: (a) => ["guides", "noguides", "partial"].includes(a.hasIdentity),
    label: L("Can you share a link to your existing brand materials?", "Pode compartilhar um link com os materiais da marca?") },
  wantsIdentity: { type: "radio", sec: "scope", mail: "Interest in a visual identity project", show: is("hasIdentity", "no"),
    label: L("Would you also like to explore a visual identity project?", "Você também gostaria de conversar sobre um projeto de identidade visual?"),
    options: [YES, O("maybe", "Maybe, I'd like to discuss it", "Talvez, gostaria de conversar"), O("no", "No, not at the moment", "Não, por enquanto não")] },
  materials: { type: "checks", req: true, sec: "scope", mail: "Materials available", exclusive: ["all", "nothing"],
    label: L("Which materials are already available?", "Quais materiais já estão disponíveis?"),
    options: [O("logo", "Logo and brand assets", "Logo e arquivos da marca"), O("guides", "Brand guidelines", "Manual de marca"),
              O("copy", "Written content", "Textos"), O("photos", "Photography", "Fotografias"), O("illustrations", "Illustrations", "Ilustrações"),
              O("product", "Product information", "Informações de produto"), O("tech", "Technical specifications", "Especificações técnicas"),
              O("all", "Everything is ready", "Está tudo pronto"), O("nothing", "Nothing is ready yet", "Nada está pronto ainda")] },
  contentHelp: { type: "radio", req: true, sec: "scope", mail: "Needs support preparing content",
    label: L("Will you need any support preparing the content or assets?", "Você vai precisar de apoio para preparar conteúdos ou materiais?"),
    hint: L("Photography, copywriting and illustration are quoted separately when needed.", "Fotografia, redação e ilustração são orçadas à parte, quando necessárias."),
    options: [YES, NO, NOT_SURE] },
  designNotes: { type: "textarea", sec: "additional", mail: "Project notes",
    label: L("Is there anything else I should know about the project?", "Há mais alguma coisa que eu deva saber sobre o projeto?") },

  /* --- C Not sure yet --- */
  unWorking: { type: "textarea", req: true, sec: "business", mail: "What they're working on", label: L("What are you working on?", "No que você está trabalhando?") },
  unReason: { type: "textarea", sec: "business", mail: "What made them reach out", label: L("What made you reach out?", "O que fez você entrar em contato?") },
  unAchieve: { type: "textarea", sec: "business", mail: "What they'd like to achieve", label: L("What would you like to achieve?", "O que você gostaria de alcançar?") },
  unBrand: { type: "radio", sec: "scope", mail: "Existing brand or identity",
    label: L("Do you already have an existing brand or visual identity?", "Você já tem uma marca ou identidade visual?"),
    options: [YES, O("partial", "Partially", "Em parte"), NO, NOT_SURE] },
  countryC: { type: "country", sec: "inquiry", mail: "Client country", same: "country",
    label: L("Where is your business or project based?", "Onde fica o seu negócio ou projeto?") },
  unShare: { type: "textarea", sec: "additional", mail: "Links, materials and references",
    label: L("Is there anything you'd like to share that could help me understand your project?", "Quer compartilhar algo que me ajude a entender o projeto?"),
    hint: L("Links, materials or references are welcome.", "Links, materiais e referências são bem-vindos.") },

  /* --- investimento --- */
  budget: { type: "budget", req: true, sec: "investment", mail: "Selected budget range",
    label: L("What budget have you set aside for this project?", "Qual é o investimento previsto para este projeto?") },

  /* --- prazo --- */
  start: { type: "radio", req: true, sec: "investment", mail: "Desired start",
    label: L("When would you like to get started?", "Quando você gostaria de começar?"),
    options: [O("asap", "As soon as possible", "O quanto antes"), O("month", "Within the next month", "No próximo mês"),
              O("2-3", "Within the next 2–3 months", "Nos próximos 2 ou 3 meses"), O("4+", "In 4 months or later", "Daqui a 4 meses ou mais"),
              O("flexible", "I'm flexible", "Tenho flexibilidade")] },
  hasDeadline: { type: "radio", req: true, sec: "investment", mail: "Has a deadline",
    label: L("Do you have a specific deadline?", "Existe um prazo específico?"), options: [YES, NO, NOT_SURE] },
  deadline: { type: "date", req: true, sec: "investment", mail: "Deadline", show: is("hasDeadline", "yes"),
    label: L("Deadline", "Prazo") },
  deadlineWhy: { type: "text", sec: "investment", mail: "Reason for deadline", show: is("hasDeadline", "yes"),
    label: L("Is there a particular reason for this deadline?", "Existe um motivo para esse prazo?") },
  approval: { type: "radio", req: true, sec: "investment", mail: "Decision-makers",
    label: L("Who will be involved in approving the project?", "Quem vai participar da aprovação do projeto?"),
    options: [O("me", "Just me", "Só eu"), O("partner", "Me and a business partner", "Eu e um sócio ou sócia"), O("team", "An internal team", "Uma equipe interna"),
              O("client", "I'm enquiring on behalf of a client", "Estou entrando em contato em nome de um cliente"), O("other", "Other", "Outro")] },
  approvalRole: { type: "text", sec: "investment", mail: "Role (on behalf of a client)", show: is("approval", "client"),
    label: L("What is your role in the project?", "Qual é o seu papel no projeto?") },
  approvalOther: { type: "text", sec: "investment", mail: "Decision-makers (other)", show: is("approval", "other"),
    label: L("Tell me more", "Conte mais") },

  /* --- contato --- */
  name: { type: "text", req: true, sec: "contact", mail: "Name", label: L("Full name", "Nome completo"), auto: "name", personal: true },
  email: { type: "email", req: true, sec: "contact", mail: "Email", label: L("Email address", "E-mail"), auto: "email", personal: true },
  company: { type: "text", sec: "contact", mail: "Company", label: L("Company or organisation", "Empresa ou organização"), personal: true },
  role: { type: "text", sec: "contact", mail: "Role", label: L("Your role in the business", "Seu papel no negócio"), personal: true },
  commLang: { type: "radio", req: true, sec: "inquiry", mail: "Preferred communication language",
    label: L("Preferred language for our conversation", "Idioma preferido para conversarmos"),
    options: [O("en", "English", "English"), O("pt", "Português", "Português")] },
  found: { type: "radio", sec: "additional", mail: "How they found Nives Studio",
    label: L("How did you find Nives Studio?", "Como você conheceu a Nives Studio?"),
    options: [O("instagram", "Instagram", "Instagram"), O("behance", "Behance", "Behance"), O("pinterest", "Pinterest", "Pinterest"),
              O("google", "Google", "Google"), O("recommendation", "Recommendation", "Indicação"), O("other", "Other", "Outro")] },
  foundOther: { type: "text", sec: "additional", mail: "How they found Nives Studio (other)", show: is("found", "other"),
    label: L("Where?", "Onde?") },
  notes: { type: "textarea", sec: "additional", mail: "Additional notes",
    label: L("Anything else you'd like me to know?", "Mais alguma coisa que você queira me contar?"),
    hint: L("Links to documents, folders, references or existing materials are welcome.", "Links para documentos, pastas, referências ou materiais existentes são bem-vindos.") }
};
Object.entries(F).forEach(([id, f]) => { f.id = id; f.key = f.same || id; });

/* blocos de especificação de design gráfico: categoria → bloco */
const SPEC_BLOCKS = {
  packaging: { kinds: ["packaging"], title: L("Packaging and labels", "Embalagens e rótulos") },
  publication: { kinds: ["books", "editorial"], title: L("Books, publications and editorial", "Livros, publicações e editorial") },
  print: { kinds: ["brochures", "posters", "stationery"], title: L("Brochures, catalogues and printed materials", "Folders, catálogos e impressos") },
  digital: { kinds: ["social"], title: L("Digital and social media", "Digital e redes sociais") },
  deck: { kinds: ["decks"], title: L("Presentation decks", "Apresentações") },
  menu: { kinds: ["menus"], title: L("Menus and price lists", "Cardápios e tabelas de preço") },
  signage: { kinds: ["signage"], title: L("Signage and environmental graphics", "Sinalização e ambientação") },
  other: { kinds: ["other"], title: L("Other", "Outro") }
};
Object.values(F).forEach((f) => { if (f.block) f.show = anyOf("kinds", SPEC_BLOCKS[f.block].kinds); });

/* ---------- etapas e fluxos ---------- */
const STEPS = {
  project:  { label: L("The project", "O projeto"), title: L("Before we begin.", "Antes de começarmos."), fields: ["service"] },
  idBusiness: { label: L("The business", "O negócio"), title: L("A little about your business.", "Um pouco sobre o seu negócio."),
    fields: ["business", "businessTbd", "about", "country", "city", "stage", "online"] },
  idContext: { label: L("Context & direction", "Contexto e direção"), title: L("Understanding the bigger picture.", "Entendendo o contexto."),
    fields: ["ctxNew", "ctxRebrand", "ctxRefresh", "ctxExtension", "ctxOther", "audience", "different", "goals", "goalsOther", "whyNow"] },
  idScope: { label: L("The scope", "O escopo"), title: L("Beyond the identity.", "Além da identidade."),
    intro: L("The Signature Package brings together the foundations of your brand's visual identity. Additional applications can be developed around the specific needs of your business.",
             "O Signature Package reúne os fundamentos da identidade visual da sua marca. Aplicações adicionais podem ser desenvolvidas de acordo com as necessidades do negócio."),
    package: true, fields: ["addons", "addonsOther", "addonsDetails", "considerations"] },
  dsProject: { label: L("The project", "O projeto"), title: L("What are we making?", "O que vamos criar?"),
    fields: ["projectName", "countryB", "city", "kinds", "kindsOther", "projectAbout", "projectAudience"] },
  dsSpecs: { label: L("Specifications", "Especificações"), title: L("Getting into the details.", "Entrando nos detalhes."),
    intro: L("Answer what you can. If you don't know something yet, that's fine.", "Responda o que souber. Se ainda não tiver alguma informação, tudo bem."),
    specs: true, fields: Object.keys(F).filter((id) => F[id].block) },
  dsMaterials: { label: L("Existing materials", "Materiais existentes"), title: L("What are we working with?", "Com o que vamos trabalhar?"),
    fields: ["hasIdentity", "brandLink", "wantsIdentity", "materials", "contentHelp", "designNotes"] },
  unsure: { label: L("Your project", "Seu projeto"), title: L("Let's figure it out.", "Vamos descobrir juntos."),
    intro: L("You don't need to have everything figured out. A little context is enough to start the conversation.",
             "Você não precisa ter tudo definido. Um pouco de contexto já é suficiente para começarmos a conversa."),
    fields: ["unWorking", "unReason", "unAchieve", "unBrand", "countryC", "city", "unShare"] },
  investment: { label: L("Investment", "Investimento"), title: L("Let's talk numbers.", "Vamos falar de valores."),
    intro: L("Knowing your budget helps me understand what's possible and put together a proposal that makes sense for your project.",
             "Saber o investimento previsto me ajuda a entender o que é possível e a montar uma proposta que faça sentido para o seu projeto."),
    fields: ["budget"] },
  timing: { label: L("Timing", "Prazo"), title: L("Making time for it.", "Encontrando o tempo certo."),
    fields: ["start", "hasDeadline", "deadline", "deadlineWhy", "approval", "approvalRole", "approvalOther"] },
  contact: { label: L("Contact", "Contato"), title: L("A little about you.", "Um pouco sobre você."),
    fields: ["name", "email", "company", "role", "commLang", "found", "foundOther", "notes"] },
  review: { label: L("Review", "Revisão"), title: L("One last look.", "Uma última olhada."), review: true, fields: [] }
};
const FLOWS = {
  identity: ["project", "idBusiness", "idContext", "idScope", "investment", "timing", "contact", "review"],
  design: ["project", "dsProject", "dsSpecs", "dsMaterials", "investment", "timing", "contact", "review"],
  unsure: ["project", "unsure", "investment", "timing", "contact", "review"]
};
const MAIL_SECTIONS = [
  ["inquiry", "PROJECT INQUIRY"], ["contact", "CONTACT"], ["business", "BUSINESS & PROJECT"],
  ["scope", "SCOPE"], ["specs", "SPECIFICATIONS"], ["investment", "INVESTMENT & TIMING"], ["additional", "ADDITIONAL INFORMATION"]
];

/* =========================================================
   motor do formulário
   ========================================================= */
(() => {
  const mount = document.querySelector("[data-prebrief]");
  if (!mount) return;
  const esc = NV.esc;
  const tr = (x) => (x == null ? "" : typeof x === "string" ? x : (x[currentLang] ?? x.en));
  const fill = (s, map) => s.replace(/\{(\w+)\}/g, (_, k) => map[k] ?? "");

  /* estado */
  const S = {
    lang: currentLang, service: null, step: 0, a: {},
    budgetReset: false, errors: {}, sending: false, done: false, failed: null
  };

  /* --- armazenamento temporário (sessionStorage, sem dados de contato) --- */
  function save() {
    try {
      const a = {};
      Object.entries(S.a).forEach(([k, v]) => { if (!(F[k] && F[k].personal)) a[k] = v; });
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ service: S.service, step: S.step, a, lang: S.lang }));
    } catch (e) {}
  }
  function restore() {
    try {
      const d = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
      if (!d) return;
      S.service = FLOWS[d.service] ? d.service : null;
      S.a = d.a || {};
      S.step = S.service ? Math.min(d.step || 0, FLOWS[S.service].length - 1) : 0;
      if (d.lang && d.lang !== currentLang) delete S.a.budget;   // outra tabela comercial
    } catch (e) {}
  }
  const clearStore = () => { try { sessionStorage.removeItem(STORE_KEY); } catch (e) {} };

  /* --- comercial --- */
  const table = () => COMMERCIAL[currentLang] || COMMERCIAL.en;
  const money = (n) => `${table().symbol} ${new Intl.NumberFormat(table().locale).format(n)}`;
  const startPrice = () => (S.service ? table()[S.service].startingPrice : null);
  function budgetOptions() {
    const T = table()[S.service || "unsure"];
    const opts = T.ranges.map(([min, max], i) => ({
      id: `r${i}`,
      text: min === 0 ? fill(tr(UI.under), { a: money(max) })
          : max == null ? fill(tr(UI.orMore), { a: money(min) })
          : fill(tr(UI.between), { a: money(min), b: money(max) }),
      below: T.startingPrice != null && max != null && max <= T.startingPrice
    }));
    opts.push({ id: "none", text: tr(UI.noBudget), below: false });
    return opts;
  }
  const budgetChoice = () => budgetOptions().find((o) => o.id === S.a.budget);

  /* --- visibilidade --- */
  const flow = () => (S.service ? FLOWS[S.service] : ["project"]);
  const stepKey = () => flow()[S.step];
  const val = (f) => S.a[f.key];
  const visible = (f) => !f.show || f.show(S.a);
  const answered = (f) => { const v = val(f); return Array.isArray(v) ? v.length > 0 : v != null && v !== "" && v !== false; };
  const stepFields = (key) => STEPS[key].fields.map((id) => F[id]).filter(visible);

  /* --- textos de opção --- */
  const optText = (f, id) => {
    if (f.type === "budget") { const o = budgetOptions().find((x) => x.id === id); return o ? o.text : ""; }
    if (f.type === "country") return countryName(id);
    const o = (f.options || []).find((x) => x.id === id);
    return o ? tr(o.label) : id;
  };
  const optMail = (f, id) => {
    if (f.type === "budget") return optText(f, id);
    if (f.type === "country") return countryName(id, "en");
    const o = (f.options || []).find((x) => x.id === id);
    return o ? o.label.en : id;
  };
  let names = {};
  function countryName(code, lang = currentLang) {
    if (!code) return "";
    try {
      names[lang] = names[lang] || new Intl.DisplayNames([lang === "pt" ? "pt-BR" : "en"], { type: "region" });
      return names[lang].of(code);
    } catch (e) { return code; }
  }
  const display = (f) => {
    const v = val(f);
    if (f.type === "check") return v ? tr(L("Yes", "Sim")) : "";
    if (Array.isArray(v)) return v.map((id) => optText(f, id)).join(", ");
    if (["radio", "budget", "country"].includes(f.type)) return optText(f, v);
    if (f.type === "date" && v) return new Intl.DateTimeFormat(table().locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(v + "T12:00"));
    return v || "";
  };

  /* =========================================================
     desenho dos campos
     ========================================================= */
  const tag = (f) => (f.req ? "" : `<span class="pb-opt">${esc(tr(UI.optional))}</span>`);
  const hintHtml = (f) => (f.hint ? `<span class="pb-hint" id="h-${f.id}">${esc(tr(f.hint))}</span>` : "");
  const errHtml = (f) => `<span class="pb-error" id="e-${f.id}" role="alert">${S.errors[f.id] ? esc(S.errors[f.id]) : ""}</span>`;
  const described = (f) => [f.hint ? `h-${f.id}` : "", `e-${f.id}`].filter(Boolean).join(" ");
  const MARK = '<svg class="mark" aria-hidden="true"><use href="#scribble"/></svg>';

  function choice(f, o, kind) {
    const v = val(f);
    const on = kind === "radio" ? v === o.id : Array.isArray(v) && v.includes(o.id);
    const text = o.text ?? tr(o.label);
    return `<label class="pb-choice pb-choice--${kind}">
      <input type="${kind === "radio" ? "radio" : "checkbox"}" name="${f.id}" value="${esc(o.id)}"${on ? " checked" : ""}>
      <span class="pb-choice__box" aria-hidden="true"></span>
      <span class="pb-choice__text">${esc(text)}${kind === "radio" ? MARK : ""}</span>
    </label>`;
  }

  function fieldHtml(f) {
    const v = val(f) ?? "";
    const req = f.req ? " aria-required=\"true\"" : "";
    const inv = S.errors[f.id] ? " aria-invalid=\"true\"" : "";
    const head = `<span class="pb-q">${esc(tr(f.label))}${tag(f)}</span>${hintHtml(f)}`;
    let body = "";

    switch (f.type) {
      case "text": case "email":
        body = `<label class="pb-label" for="f-${f.id}">${head}</label>
          <input class="pb-input" id="f-${f.id}" name="${f.id}" type="${f.type}" value="${esc(v)}"${f.auto ? ` autocomplete="${f.auto}"` : ""} aria-describedby="${described(f)}"${req}${inv}>`;
        break;
      case "textarea":
        body = `<label class="pb-label" for="f-${f.id}">${head}</label>
          <textarea class="pb-input" id="f-${f.id}" name="${f.id}" rows="3" aria-describedby="${described(f)}"${req}${inv}>${esc(v)}</textarea>`;
        break;
      case "date": {
        const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
        body = `<label class="pb-label" for="f-${f.id}">${head}</label>
          <input class="pb-input pb-input--date" id="f-${f.id}" name="${f.id}" type="date" min="${today.toISOString().slice(0, 10)}" value="${esc(v)}" aria-describedby="${described(f)}"${req}${inv}>`;
        break;
      }
      case "country": {
        const list = COUNTRIES.map((c) => [c, countryName(c)]).sort((x, y) => x[1].localeCompare(y[1], currentLang));
        body = `<label class="pb-label" for="f-${f.id}">${head}</label>
          <select class="pb-input pb-select" id="f-${f.id}" name="${f.id}" aria-describedby="${described(f)}"${req}${inv}>
            <option value="">${esc(tr(UI.selectCountry))}</option>
            ${list.map(([c, n]) => `<option value="${c}"${c === v ? " selected" : ""}>${esc(n)}</option>`).join("")}
          </select>`;
        break;
      }
      case "check":
        return `<div class="pb-field pb-field--check" data-field="${f.id}">
          <label class="pb-choice pb-choice--check"><input type="checkbox" name="${f.id}" value="1"${v ? " checked" : ""}>
          <span class="pb-choice__box" aria-hidden="true"></span><span class="pb-choice__text">${esc(tr(f.label))}</span></label></div>`;
      case "service":
        return `<fieldset class="pb-field pb-field--service" data-field="service" aria-describedby="e-service">
          <legend class="pb-q pb-q--big">${esc(tr(f.label))}</legend>
          <div class="pb-services">
            ${Object.entries(SERVICES).map(([id, s]) => {
              const p = COMMERCIAL[currentLang] && COMMERCIAL[currentLang][id].startingPrice;
              const price = p != null && UI.starting[id] ? fill(tr(UI.starting[id]), { p: money(p) }) : "";
              return `<label class="pb-service">
                <input type="radio" name="service" value="${id}"${S.service === id ? " checked" : ""}>
                <span class="pb-service__name">${esc(tr(s.name))}${MARK}</span>
                <span class="pb-service__desc">${esc(tr(s.desc))}</span>
                ${price ? `<span class="pb-service__price">${esc(price)}</span>` : ""}
              </label>`;
            }).join("")}
          </div>${errHtml(f)}</fieldset>`;
      case "budget": {
        const T = table()[S.service];
        const note = T.startingPrice != null && UI.budgetNote[S.service] ? `<p class="pb-caption">${esc(fill(tr(UI.budgetNote[S.service]), { p: money(T.startingPrice) }))}</p>` : "";
        const reset = S.budgetReset ? `<p class="pb-flag" role="status">${esc(tr(UI.budgetReset))}</p>` : "";
        const c = budgetChoice();
        const below = c && c.below ? `<p class="pb-flag" role="status">${esc(fill(tr(UI.belowStart[S.service]), { p: money(T.startingPrice) }))}</p>` : "";
        return `<fieldset class="pb-field" data-field="budget" aria-describedby="e-budget">
          <legend class="pb-q">${esc(tr(f.label))}</legend>${note}${reset}
          <div class="pb-choices pb-choices--stack">${budgetOptions().map((o) => choice(f, o, "radio")).join("")}</div>
          <div data-below>${below}</div>${errHtml(f)}</fieldset>`;
      }
      case "radio": case "checks": {
        const kind = f.type === "radio" ? "radio" : "check";
        let opts;
        if (f.grouped) {
          const regular = f.options.filter((o) => o.group), extra = f.options.filter((o) => !o.group);
          const v = val(f) || [];
          opts = Object.entries(f.groups).map(([g, title]) => {
            const items = regular.filter((o) => o.group === g);
            const n = items.filter((o) => v.includes(o.id)).length;
            return `<details class="pb-group"${n ? " open" : ""}><summary><span>${esc(tr(title))}</span><span class="pb-group__n">${n ? n : ""}</span></summary>
              <div class="pb-choices pb-choices--stack">${items.map((o) => choice(f, o, kind)).join("")}</div></details>`;
          }).join("") + `<div class="pb-choices pb-choices--stack pb-choices--extra">${extra.map((o) => choice(f, o, kind)).join("")}</div>`;
        } else {
          const stack = f.options.some((o) => tr(o.label).length > 26) ? " pb-choices--stack" : "";
          opts = `<div class="pb-choices${stack}">${f.options.map((o) => choice(f, o, kind)).join("")}</div>`;
        }
        return `<fieldset class="pb-field" data-field="${f.id}" aria-describedby="${described(f)}">
          <legend class="pb-q">${esc(tr(f.label))}${tag(f)}</legend>${hintHtml(f)}${opts}${errHtml(f)}</fieldset>`;
      }
    }
    const extra = f.id === "deadline" ? `<p class="pb-flag" data-short role="status" hidden>${esc(tr(UI.shortDeadline))}</p>` : "";
    return `<div class="pb-field" data-field="${f.id}">${body}${errHtml(f)}${extra}</div>`;
  }

  /* todos os campos da etapa são desenhados; os condicionais ficam escondidos até valerem */
  function fieldsHtml(key) {
    const ids = STEPS[key].fields;
    if (STEPS[key].specs) {
      return Object.entries(SPEC_BLOCKS).map(([b, B]) => {
        const fs = ids.filter((id) => F[id].block === b);
        return `<section class="pb-block" data-block="${b}"><h3 class="label pb-block__title">${esc(tr(B.title))}</h3>${fs.map((id) => wrap(F[id])).join("")}</section>`;
      }).join("");
    }
    return ids.map((id) => wrap(F[id])).join("");
  }
  const wrap = (f) => `<div class="pb-slot" data-slot="${f.id}"${visible(f) ? "" : " hidden"}>${fieldHtml(f)}</div>`;

  /* =========================================================
     telas
     ========================================================= */
  function sideHtml(key) {
    const st = STEPS[key];
    const total = S.service ? flow().length : null;
    const n = S.step + 1;
    const pct = total ? Math.round((n / total) * 100) : 0;
    let caption = "";
    if (key === "idScope") caption = tr(UI.timeline);
    if (key === "project" && S.service && startPrice() != null) caption = fill(tr(UI.starting[S.service]), { p: money(startPrice()) });
    return `<aside class="pb-side">
      <div class="pb-side__in">
        <p class="label pb-eyebrow">${esc(tr(UI.eyebrow))}</p>
        <p class="pb-num" aria-hidden="true">${String(n).padStart(2, "0")}</p>
        <p class="label pb-steplabel">${esc(tr(st.label))}</p>
        <h1 class="pb-title" tabindex="-1">${esc(tr(st.title))}</h1>
        <div class="pb-progress" role="group" aria-label="${esc(tr(UI.step))}">
          <span class="pb-progress__text">${esc(tr(UI.step))} ${n}${total ? ` ${esc(tr(UI.of))} ${total}` : ""}</span>
          <span class="pb-progress__bar"><span style="width:${pct}%"></span></span>
        </div>
        ${caption ? `<p class="pb-caption pb-side__caption">${esc(caption)}</p>` : ""}
      </div>
    </aside>`;
  }

  function packageHtml() {
    return `<details class="pb-package">
      <summary><span class="pb-q">${esc(tr(UI.includesTitle))}</span><span class="pb-package__sign" aria-hidden="true"></span></summary>
      <ul>${PACKAGE.map((x) => `<li>${esc(tr(x))}</li>`).join("")}</ul>
    </details>`;
  }

  function navHtml(key) {
    const last = flow().length - 1;
    const isReview = key === "review";
    const label = isReview ? UI.send : S.step === last - 1 ? UI.reviewBtn : UI.continue;
    const back = S.step > 0 ? `<button class="text pb-btn pb-btn--back" type="button" data-back><span class="roll">${esc(tr(UI.back))}</span></button>` : "<span></span>";
    return `<div class="pb-nav">${back}
      <button class="text-l pb-btn pb-btn--go" type="submit"${S.sending ? " disabled aria-busy=\"true\"" : ""}>
        <span class="roll">${esc(tr(S.sending ? UI.sending : label))}</span>${MARK}</button></div>`;
  }

  function reviewHtml() {
    const sections = flow().slice(0, -1).map((key, i) => {
      let rows;
      if (key === "project") {
        rows = [[tr(UI.service), tr(SERVICES[S.service].name)]];
      } else {
        rows = stepFields(key).filter(answered).map((f) => [tr(f.label), display(f)]);
      }
      if (!rows.length) return "";
      return `<section class="pb-sum">
        <div class="pb-sum__head"><h2 class="label">${esc(tr(STEPS[key].label))}</h2>
          <button class="pb-edit" type="button" data-goto="${i}"><span class="roll">${esc(tr(UI.edit))}</span><span class="visually-hidden"> ${esc(tr(STEPS[key].label))}</span></button></div>
        <dl>${rows.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>
      </section>`;
    }).join("");
    const privacy = PRIVACY_URL ? ` <a href="${esc(PRIVACY_URL)}">${esc(tr(UI.privacyLink))}</a>` : "";
    return `${sections}
      <div class="pb-legal">
        <p>${esc(tr(UI.reviewNote))}</p>
        <p class="pb-caption">${esc(tr(UI.privacy))}${privacy}</p>
      </div>
      <label class="pb-hp" aria-hidden="true">Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
      ${S.failed ? `<p class="pb-flag pb-flag--error" role="alert">${esc(tr(S.failed))} <a href="mailto:hello@nives.studio">hello@nives.studio</a>.</p>` : ""}`;
  }

  function render() {
    document.title = `${tr(UI.pageTitle)} | Nives Studio`;
    if (S.done) {
      mount.innerHTML = `<section class="pb-screen pb-done" aria-live="polite">
        <p class="label pb-eyebrow">${esc(tr(UI.doneEyebrow))}</p>
        <h1 class="pb-done__title" tabindex="-1">${esc(tr(UI.doneTitle))}</h1>
        <p class="text-l pb-done__text">${esc(tr(UI.doneText))}</p>
        <a class="text-l pb-btn pb-btn--go" href="index.html"><span class="roll">${esc(tr(UI.doneBack))}</span>${MARK}</a>
      </section>`;
      mount.querySelectorAll(".roll").forEach(NV.rollify);
      return;
    }
    const key = stepKey();
    const st = STEPS[key];
    const intro = key === "project"
      ? `<div class="pb-intro"><p class="text-l">${esc(tr(UI.introText))}</p><p class="pb-caption">${esc(tr(UI.introSmall))}</p></div>`
      : st.intro ? `<div class="pb-intro"><p class="text-l">${esc(tr(st.intro))}</p></div>` : "";
    mount.innerHTML = `<form class="pb-screen pb-step grid" novalidate data-form data-step="${key}">
      ${sideHtml(key)}
      <div class="pb-main">
        ${intro}
        ${st.package ? packageHtml() : ""}
        ${st.review ? reviewHtml() : fieldsHtml(key)}
        <p class="pb-flag pb-flag--error" data-summary role="alert" hidden></p>
        ${navHtml(key)}
      </div>
    </form>`;
    refresh();
    mount.querySelectorAll(".roll").forEach(NV.rollify);
  }

  /* mostra/esconde condicionais sem redesenhar a etapa (o foco não se perde) */
  function refresh() {
    const form = mount.querySelector("[data-form]");
    if (!form) return;
    form.querySelectorAll("[data-slot]").forEach((el) => { el.hidden = !visible(F[el.dataset.slot]); });
    form.querySelectorAll("[data-block]").forEach((el) => { el.hidden = !el.querySelector("[data-slot]:not([hidden])"); });
    const below = form.querySelector("[data-below]");
    if (below) {
      const c = budgetChoice(), T = table()[S.service];
      below.innerHTML = c && c.below ? `<p class="pb-flag" role="status">${esc(fill(tr(UI.belowStart[S.service]), { p: money(T.startingPrice) }))}</p>` : "";
    }
    const short = form.querySelector("[data-short]");
    if (short) {
      const d = S.a.deadline && new Date(S.a.deadline + "T12:00");
      short.hidden = !(S.service === "identity" && d && (d - new Date()) / 864e5 < IDENTITY_MIN_DAYS);
    }
    form.querySelectorAll(".pb-group").forEach((g) => {
      const n = g.querySelectorAll("input:checked").length;
      g.querySelector(".pb-group__n").textContent = n || "";
    });
    if (stepKey() === "project") {             // progresso e preço inicial mudam com o serviço
      const old = form.querySelector(".pb-side");
      if (old) old.outerHTML = sideHtml("project");
    }
  }

  /* =========================================================
     entrada de dados
     ========================================================= */
  function onInput(e) {
    const el = e.target;
    const id = el.name;
    if (!id || id === "website") return;
    if (id === "service") { setService(el.value); return; }
    const f = F[id];
    if (!f) return;
    if (f.type === "checks") {
      let v = new Set(S.a[f.key] || []);
      if (el.checked) {
        v.add(el.value);
        if (f.exclusive && f.exclusive.includes(el.value)) v = new Set([el.value]);
        else if (f.exclusive) f.exclusive.forEach((x) => v.delete(x));
      } else v.delete(el.value);
      S.a[f.key] = [...v];
      mount.querySelectorAll(`input[name="${id}"]`).forEach((i) => { i.checked = S.a[f.key].includes(i.value); });
    } else if (f.type === "check") {
      S.a[f.key] = el.checked;
    } else {
      S.a[f.key] = el.value;
      if (f.type === "budget") S.budgetReset = false;
    }
    if (S.errors[id]) { delete S.errors[id]; setError(f, ""); }
    refresh();
    save();
  }

  function setService(id) {
    if (!FLOWS[id]) return;
    S.service = id;
    delete S.a.budget;              // a faixa depende do serviço
    S.errors = {};
    save();
    refresh();
    const err = mount.querySelector("#e-service"); if (err) err.textContent = "";
  }

  function setError(f, msg) {
    S.errors[f.id] = msg || undefined;
    if (!msg) delete S.errors[f.id];
    const e = mount.querySelector(`#e-${f.id}`);
    if (e) e.textContent = msg;
    mount.querySelectorAll(`[name="${f.id}"]`).forEach((i) => {
      if (["text", "email", "date", "textarea", "select-one"].includes(i.type)) msg ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid");
    });
    const slot = mount.querySelector(`[data-field="${f.id}"]`);
    if (slot) slot.classList.toggle("is-error", !!msg);
  }

  function validate(key) {
    if (key === "project") {
      if (!S.service) { const e = mount.querySelector("#e-service"); e.textContent = tr(UI.required); mount.querySelector('[name="service"]').focus(); return false; }
      return true;
    }
    let first = null;
    stepFields(key).forEach((f) => {
      let msg = "";
      const v = val(f);
      if (f.req && !(f.unless && S.a[f.unless]) && !answered(f)) msg = f.type === "checks" ? tr(UI.requiredOne) : tr(UI.required);
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = tr(UI.badEmail);
      else if (f.type === "date" && v) {
        const t = new Date(); t.setHours(0, 0, 0, 0);
        if (new Date(v + "T12:00") < t) msg = tr(UI.pastDate);
      }
      setError(f, msg);
      if (msg && !first) first = f;
    });
    const sum = mount.querySelector("[data-summary]");
    if (first) {
      sum.hidden = false; sum.textContent = tr(UI.fixErrors);
      const el = mount.querySelector(`[name="${first.id}"]`);
      el && el.focus();
      return false;
    }
    sum.hidden = true;
    return true;
  }

  function go(i, focus = true) {
    S.step = Math.max(0, Math.min(flow().length - 1, i));
    S.errors = {}; S.failed = null;
    save();
    render();
    const top = mount.getBoundingClientRect().top + window.scrollY - 10;
    window.scrollTo({ top: Math.max(0, top - 60), behavior: "instant" });
    if (focus) { const h = mount.querySelector(".pb-title"); h && h.focus({ preventScroll: true }); }
  }

  /* =========================================================
     envio
     ========================================================= */
  function payload() {
    const T = table();
    const c = budgetChoice();
    const sp = startPrice();
    const biz = S.a.business || S.a.company || S.a.name || "";
    const out = {
      access_key: WEB3FORMS_KEY,
      subject: `Nives Studio | ${SERVICES[S.service].mail} | ${T.currency} | ${biz}`,
      from_name: "Nives Studio pre-brief",
      replyto: S.a.email,
      email: S.a.email,
      name: S.a.name
    };
    const sec = {};
    MAIL_SECTIONS.forEach(([k]) => (sec[k] = []));
    sec.inquiry.push(["Selected service", SERVICES[S.service].mail], ["Website language", currentLang === "pt" ? "Portuguese (PT-BR)" : "English (EN)"], ["Currency", T.currency]);
    // só os campos das etapas do fluxo ativo, visíveis e respondidos
    const seen = new Set();
    flow().forEach((key) => {
      if (key === "project" || key === "review") return;
      stepFields(key).filter(answered).forEach((f) => {
        if (seen.has(f.key + f.mail)) return;
        seen.add(f.key + f.mail);
        let v;
        const raw = val(f);
        if (f.type === "check") v = "Yes";
        else if (Array.isArray(raw)) v = raw.map((id) => optMail(f, id)).join(", ");
        else if (["radio", "budget", "country"].includes(f.type)) v = optMail(f, raw);
        else v = String(raw);
        sec[f.sec].push([f.mail, v]);
      });
    });
    if (sp != null) sec.investment.unshift(["Applicable starting price", `${money(sp)} (${T.currency})`]);
    if (c) sec.investment.push(["Budget currency", T.currency], ["Budget below starting price", c.below ? "Yes" : "No"]);
    let n = 0;
    MAIL_SECTIONS.forEach(([k, title]) => {
      sec[k].forEach(([q, v]) => { n++; out[`${title} / ${q}`] = v; });
    });
    return out;
  }

  async function send() {
    if (S.sending) return;                                   // evita envio duplicado
    const hp = mount.querySelector('[name="website"]');
    if (hp && hp.value) return;                              // robô
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith("COLE_")) { S.failed = UI.notConnected; render(); return; }
    S.sending = true; S.failed = null; render();
    try {
      const r = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload())
      });
      const json = await r.json().catch(() => ({}));
      if (r.ok && json.success !== false) {
        S.sending = false; S.done = true; S.a = {}; S.service = null; S.step = 0;
        clearStore(); render();
        window.scrollTo({ top: 0, behavior: "instant" });
        const h = mount.querySelector(".pb-done__title"); h && h.focus({ preventScroll: true });
        return;
      }
      throw new Error(json.message || r.status);
    } catch (err) {
      S.sending = false; S.failed = UI.sendError; render();
      const a = mount.querySelector(".pb-flag--error"); a && a.scrollIntoView({ block: "center" });
    }
  }

  /* =========================================================
     eventos
     ========================================================= */
  mount.addEventListener("input", onInput);
  mount.addEventListener("change", (e) => { if (e.target.type === "radio" || e.target.type === "checkbox" || e.target.tagName === "SELECT") onInput(e); });
  mount.addEventListener("submit", (e) => {
    e.preventDefault();
    const key = stepKey();
    if (key === "review") { send(); return; }
    if (validate(key)) go(S.step + 1);
  });
  mount.addEventListener("click", (e) => {
    const b = e.target.closest("[data-back]");
    if (b) { go(S.step - 1); return; }
    const g = e.target.closest("[data-goto]");
    if (g) go(+g.dataset.goto);
  });

  /* idioma: mantém as respostas, troca a tabela comercial e limpa só a faixa de investimento */
  function onLang() {
    if (S.lang !== currentLang) {
      if (S.a.budget) { delete S.a.budget; S.budgetReset = true; }
      S.lang = currentLang;
      S.errors = {};
      save();
    }
    render();
  }

  /* início */
  restore();
  const q = new URLSearchParams(location.search).get("s");
  if (FLOWS[q] && q !== S.service) { if (S.service) delete S.a.budget; S.service = q; S.step = 0; }
  if (q) { try { history.replaceState(null, "", location.pathname); } catch (e) {} }   // recarregar retoma de onde parou
  if (!S.a.commLang) S.a.commLang = currentLang;
  S.lang = currentLang;
  NV.start({ render: onLang });
})();
