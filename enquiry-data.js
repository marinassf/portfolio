/* =========================================================
   STUDIO NIVES — enquiry-data.js
   Tudo o que o pré-briefing pergunta fica AQUI: configuração,
   faixas de investimento, textos, etapas, perguntas, opções e
   regras condicionais. O enquiry.js só desenha e envia.

   ---------------------------------------------------------
   1. CHAVE DO WEB3FORMS
      Troque YOUR_ACCESS_KEY_HERE pela sua Access Key
      (web3forms.com → crie a chave com hello@nives.studio).
      Enquanto estiver com o texto de exemplo, o formulário
      avisa que ainda não está conectado e NÃO finge um envio.

   2. FAIXAS DE INVESTIMENTO  →  ENQ_INVESTMENT (logo abaixo)
      Cada serviço tem faixas por moeda: [mínimo, máximo].
      null = sem limite. Os rótulos são montados sozinhos.
      ⚠ Os valores atuais são um RASCUNHO para você aprovar.

   3. PERGUNTAS  →  ENQ_STEPS
      Cada etapa tem módulos; cada módulo tem campos.
      Um campo:  { id, type, label: {en, pt}, required?, options?, when? }
      type: text · textarea · email · tel · url · date · number ·
            radio · checks · yesno · links · note
      when: (a) => condição usando as respostas (a.service, a.stage…).
            Se for falsa, o campo some e NÃO é enviado.
      Opções: o("id", "inglês", "português")
   ========================================================= */

const ENQ_CONFIG = {
  accessKey: "473c75d4-8eaf-4759-a453-7a72938c9586",
  endpoint: "https://api.web3forms.com/submit",
  privacyUrl: "../privacy/",
  studioEmail: "hello@nives.studio",
  fromName: "Studio Nives — website",
  storageKey: "nives-enquiry"
};

/* ---------- Faixas de investimento (RASCUNHO — aprovar) ---------- */
const ENQ_INVESTMENT = {
  currencies: ["USD", "EUR", "BRL"],
  defaultCurrency: { en: "USD", pt: "BRL" },
  ranges: {
    identity: {
      USD: [[null, 1500], [1500, 3000], [3000, 5000], [5000, null]],
      EUR: [[null, 1500], [1500, 3000], [3000, 5000], [5000, null]],
      BRL: [[null, 3500], [3500, 7000], [7000, 12000], [12000, null]]
    },
    graphic: {
      USD: [[null, 300], [300, 800], [800, 2000], [2000, null]],
      EUR: [[null, 300], [300, 800], [800, 2000], [2000, null]],
      BRL: [[null, 1000], [1000, 3000], [3000, 6000], [6000, null]]
    },
    unsure: {
      USD: [[null, 800], [800, 2000], [2000, 5000], [5000, null]],
      EUR: [[null, 800], [800, 2000], [2000, 5000], [5000, null]],
      BRL: [[null, 3000], [3000, 7000], [7000, 12000], [12000, null]]
    }
  }
};

/* ---------- ajudantes ---------- */
const o = (id, en, pt, desc) => ({ id, en, pt, desc });
const L = (en, pt) => ({ en, pt });
const ND = o("nd", "Not defined yet", "Ainda não definido");
const has = (v, id) => Array.isArray(v) ? v.includes(id) : v === id;
/* itens escolhidos na etapa 03 (ex.: "stationery:business-cards") */
const picked = (a, cat) => (a.scope || []).filter(s => s.startsWith(cat + ":"));
const pickedItem = (a, key) => (a.scope || []).includes(key);
const isId = a => a.service === "identity", isGd = a => a.service === "graphic", isUn = a => a.service === "unsure";
const FORMAT = [o("print", "Print", "Impresso"), o("digital", "Digital", "Digital"), o("both", "Both", "Ambos"), ND];
const YESNO = [o("yes", "Yes", "Sim"), o("no", "No", "Não"), o("unsure", "Not sure", "Não sei")];

/* ---------- textos da interface ---------- */
const ENQ_TEXT = {
  en: {
    pageLabel: "Project Enquiry", headline: "Tell me about your project.",
    intro: "A few questions to understand what you're working on and what you need.",
    note: "No commitment at this stage.",
    step: "Step", of: "of", back: "Back", next: "Continue", review: "Review", submit: "Send enquiry", sending: "Sending…",
    required: "Required", optional: "Optional", edit: "Edit", other: "Other — please specify",
    errRequired: "This field is required.", errEmail: "Please enter a valid email address.",
    errChoose: "Please choose an option.", errScope: "Choose at least one item, or ask for guidance.",
    errStep: "Some answers are missing — they’re marked below.",
    maxPick: n => `Choose up to ${n}.`,
    selected: "Selected", nothingSelected: "Nothing selected yet.",
    currency: "Currency", consent: "I agree to Studio Nives using these answers to reply to this enquiry, as described in the",
    privacy: "privacy policy", notContract: "Sending this enquiry is not a contract and does not reserve a place in the schedule.",
    notConfigured: "The enquiry form isn’t connected yet. Your answers are saved on this page — please write to",
    errApi: "The enquiry couldn’t be sent. Your answers are saved — please try again.",
    errNet: "No connection. Your answers are saved — check your connection and try again.",
    retry: "Try again",
    successTitle: "Enquiry received.",
    successBody: "I'll review your project and get back to you with the next steps.",
    successBack: "Back to the studio",
    progress: (d, t) => `${d} of ${t} steps completed`,
    under: "Under", over: "Over", guidance: "I’d like guidance on what I need",
    none: "—"
  },
  pt: {
    pageLabel: "Novo projeto", headline: "Conte-me sobre seu projeto.",
    intro: "Algumas perguntas para entender o que você está construindo e o que precisa.",
    note: "Sem compromisso nesta etapa.",
    step: "Etapa", of: "de", back: "Voltar", next: "Continuar", review: "Revisar", submit: "Enviar solicitação", sending: "Enviando…",
    required: "Obrigatório", optional: "Opcional", edit: "Editar", other: "Outro — especifique",
    errRequired: "Este campo é obrigatório.", errEmail: "Digite um e-mail válido.",
    errChoose: "Escolha uma opção.", errScope: "Escolha ao menos um item ou peça orientação.",
    errStep: "Faltam algumas respostas — elas estão marcadas abaixo.",
    maxPick: n => `Escolha até ${n}.`,
    selected: "Selecionados", nothingSelected: "Nada selecionado ainda.",
    currency: "Moeda", consent: "Concordo que o Studio Nives use estas respostas para responder a esta solicitação, como descrito na",
    privacy: "política de privacidade", notContract: "O envio não constitui contratação nem reserva de agenda.",
    notConfigured: "O formulário ainda não está conectado. Suas respostas continuam salvas nesta página — escreva para",
    errApi: "Não foi possível enviar. Suas respostas estão salvas — tente novamente.",
    errNet: "Sem conexão. Suas respostas estão salvas — verifique a internet e tente de novo.",
    retry: "Tentar novamente",
    successTitle: "Solicitação recebida.",
    successBody: "Analisarei seu projeto e entrarei em contato para conversarmos sobre os próximos passos.",
    successBack: "Voltar ao estúdio",
    progress: (d, t) => `${d} de ${t} etapas concluídas`,
    under: "Até", over: "Acima de", guidance: "Gostaria de orientação sobre o que preciso",
    none: "—"
  }
};

/* ---------- serviços (etapa 01) ---------- */
const ENQ_SERVICES = [
  o("identity", "Brand Identity", "Identidade de Marca", L("The Signature Package. A new visual identity, or the redesign of an existing one.", "O Pacote Signature. Uma nova identidade visual ou a reformulação de uma identidade existente.")),
  o("graphic", "Graphic Design", "Design Gráfico", L("Standalone graphic projects for print and digital.", "Projetos gráficos independentes para meios impressos e digitais.")),
  o("unsure", "Not quite sure yet", "Ainda não tenho certeza", L("For when you need some guidance first.", "Para quem precisa de orientação."))
];

/* =========================================================
   ETAPAS
   ========================================================= */
const ENQ_STEPS = [
  /* ---------------- 01 ---------------- */
  {
    id: "project", title: L("The Project", "O projeto"),
    desc: L("Start with what you’d like to create.", "Comece pelo que você gostaria de desenvolver."),
    modules: [{
      id: "service", fields: [
        { id: "service", type: "radio", style: "cards", required: true,
          label: L("What are you looking to create?", "O que você gostaria de desenvolver?"), options: ENQ_SERVICES }
      ]
    }]
  },

  /* ---------------- 02 ---------------- */
  {
    id: "context", title: L("Context & Direction", "Contexto e direção"),
    desc: L("The business behind the project, and where it’s heading.", "O negócio por trás do projeto e para onde ele vai."),
    modules: [
      /* Percurso A — Brand Identity */
      { id: "business", when: isId, title: L("Business context", "Contexto do negócio"), fields: [
        { id: "brand", type: "text", required: true, label: L("What’s the name of your brand?", "Qual é o nome da sua marca?") },
        { id: "sector", type: "text", label: L("What sector are you in?", "Em qual segmento atua?") },
        { id: "offer", type: "textarea", label: L("What does your brand offer?", "O que sua marca oferece?") },
        { id: "stage", type: "radio", required: true, label: L("What stage is the business at?", "Em qual estágio o negócio se encontra?"), options: [
          o("planning", "Planning", "Planejamento"), o("prelaunch", "Pre-launch", "Pré-lançamento"), o("new", "Recently launched", "Negócio recente"),
          o("established", "Established brand", "Marca estabelecida"), o("expansion", "Expanding", "Expansão"), o("rebrand", "Rebranding", "Reformulação") ] },
        { id: "markets", type: "text", label: L("Where do you operate, or plan to?", "Onde atua ou pretende atuar?") },
        { id: "online", type: "links", label: L("Website or social media, if any", "Website ou redes sociais, se houver") }
      ] },
      { id: "motivation", when: isId, title: L("Motivation & objectives", "Motivação e objetivos"), fields: [
        { id: "whyNow", type: "textarea", label: L("What made you look for a new identity now?", "O que motivou a busca por uma nova identidade neste momento?") },
        { id: "challenge", type: "textarea", label: L("What’s the brand’s main challenge today?", "Qual é o principal desafio atual da marca?") },
        { id: "goals", type: "checks", other: true, label: L("What do you hope the project achieves?", "O que espera alcançar com o projeto?"), options: [
          o("launch", "Launch", "Lançamento"), o("reposition", "Repositioning", "Reposicionamento"), o("professional", "Look more professional", "Profissionalização"),
          o("differentiate", "Stand out", "Diferenciação"), o("value", "Perceived value", "Percepção de valor"), o("audiences", "Reach new audiences", "Atração de novos públicos"),
          o("expand", "Expansion", "Expansão"), o("consistency", "Visual consistency", "Consistência visual"), o("growth", "Keep up with growth", "Acompanhamento do crescimento") ] },
        { id: "success", type: "textarea", label: L("What would make the project a success for you?", "O que faria você considerar o projeto bem-sucedido?") }
      ] },
      { id: "existing", when: isId, title: L("Existing identity", "Identidade atual"), fields: [
        { id: "hasIdentity", type: "radio", required: true, label: L("Does the brand have an identity today?", "A marca possui identidade hoje?"), options: [
          o("none", "No identity", "Nenhuma identidade"), o("logo", "Only a logo", "Apenas um logotipo"),
          o("partial", "A partial identity", "Identidade parcial"), o("full", "A complete visual identity", "Identidade visual completa") ] },
        { id: "nameDefined", type: "yesno", when: a => a.hasIdentity === "none", label: L("Is the brand name already defined?", "O nome da marca já está definido?") },
        { id: "works", type: "textarea", when: a => a.hasIdentity && a.hasIdentity !== "none", label: L("What works today?", "O que funciona atualmente?") },
        { id: "change", type: "textarea", when: a => a.hasIdentity && a.hasIdentity !== "none", label: L("What needs to change?", "O que precisa mudar?") },
        { id: "keep", type: "textarea", when: a => a.hasIdentity && a.hasIdentity !== "none", label: L("Which elements should be kept?", "Quais elementos devem ser preservados?") },
        { id: "transform", type: "radio", when: a => a.hasIdentity && a.hasIdentity !== "none", label: L("How much change are you looking for?", "Qual nível de transformação procura?"), options: [
          o("subtle", "A subtle evolution", "Evolução sutil"), o("significant", "A significant redesign", "Reformulação significativa"),
          o("new", "A completely new identity", "Identidade completamente nova"), o("guidance", "I need guidance", "Preciso de orientação") ] },
        { id: "currentLinks", type: "links", when: a => a.hasIdentity && a.hasIdentity !== "none", label: L("Links to your current materials", "Links para os materiais atuais") }
      ] },
      { id: "audience", when: isId, title: L("Audience & positioning", "Público e posicionamento"), fields: [
        { id: "idealClient", type: "textarea", label: L("Who is the brand’s ideal client?", "Quem é o cliente ideal da marca?") },
        { id: "whyChoose", type: "textarea", label: L("Why do they choose you?", "Por que esse público escolhe o negócio?") },
        { id: "different", type: "textarea", label: L("What sets the brand apart from competitors?", "O que diferencia a marca de seus concorrentes?") },
        { id: "competitors", type: "text", label: L("Who are your main competitors?", "Quais são seus principais concorrentes?") },
        { id: "attributes", type: "checks", max: 5, other: true, label: L("How should the brand be perceived? Choose up to five.", "Como deseja que a marca seja percebida? Escolha até cinco."), options: [
          o("sophisticated", "Sophisticated", "Sofisticada"), o("accessible", "Accessible", "Acessível"), o("contemporary", "Contemporary", "Contemporânea"),
          o("timeless", "Timeless", "Atemporal"), o("authorial", "Authorial", "Autoral"), o("trustworthy", "Trustworthy", "Confiável"),
          o("experimental", "Experimental", "Experimental"), o("understated", "Understated", "Discreta"), o("expressive", "Expressive", "Expressiva"),
          o("traditional", "Traditional", "Tradicional"), o("warm", "Warm", "Acolhedora"), o("exclusive", "Exclusive", "Exclusiva"),
          o("youthful", "Youthful", "Jovial"), o("institutional", "Institutional", "Institucional"), o("rebellious", "Rebellious", "Rebelde"),
          o("minimal", "Minimal", "Minimalista"), o("crafted", "Handcrafted", "Artesanal"), o("innovative", "Innovative", "Inovadora") ] },
        { id: "newAudience", type: "textarea", label: L("Is there a new audience you’d like to reach?", "Existe algum novo público que gostaria de alcançar?") }
      ] },
      { id: "visual", when: isId, title: L("Visual direction", "Direção visual"), fields: [
        { id: "admire", type: "textarea", label: L("Brands, artists or visual references you admire", "Marcas, artistas ou referências visuais que admira") },
        { id: "attracts", type: "textarea", label: L("What draws you to them?", "O que chama sua atenção nessas referências?") },
        { id: "avoid", type: "textarea", label: L("Anything you’d like to avoid?", "Existe algo que deseja evitar?") },
        { id: "constraints", type: "textarea", label: L("Visual constraints, or elements that must stay", "Restrições visuais ou elementos que precisam ser preservados") },
        { id: "freedom", type: "radio", label: L("How much creative freedom would you like to give the studio?", "Quanto de liberdade criativa deseja conceder ao estúdio?"), options: [
          o("defined", "A defined direction", "Direção definida"), o("collab", "A collaborative direction", "Direção colaborativa"),
          o("free", "Creative freedom", "Liberdade criativa"), o("unsure", "Not sure yet", "Ainda não sei") ] },
        { id: "refLinks", type: "links", label: L("Links to references (Pinterest, Behance, websites…)", "Links de referências (Pinterest, Behance, sites…)") }
      ] },

      /* Percurso B — Graphic Design */
      { id: "gdProject", when: isGd, title: L("The project", "O projeto"), fields: [
        { id: "brand", type: "text", required: true, label: L("Which brand or project is the material for?", "Para qual marca ou projeto o material será desenvolvido?") },
        { id: "gdWhat", type: "textarea", label: L("What does the brand do?", "O que a marca faz?") },
        { id: "gdGoal", type: "textarea", required: true, label: L("What is the project for?", "Qual é o objetivo do projeto?") },
        { id: "gdAudience", type: "text", label: L("Who will receive or use the material?", "Quem deverá receber ou utilizar o material?") },
        { id: "gdWhere", type: "text", label: L("Where will it be used or distributed?", "Onde será utilizado ou distribuído?") },
        { id: "gdMessage", type: "textarea", label: L("What does it need to communicate?", "Qual mensagem precisa comunicar?") },
        { id: "gdResult", type: "textarea", label: L("What result do you expect?", "Qual resultado espera alcançar?") },
        { id: "gdNew", type: "radio", label: L("Is it new, or an update of something existing?", "Trata-se de um material novo ou atualização de um existente?"), options: [
          o("new", "New material", "Material novo"), o("update", "An update", "Atualização"), ND ] },
        { id: "gdIdentity", type: "yesno", label: L("Does the brand have a visual identity?", "A marca possui identidade visual?") },
        { id: "gdContent", type: "radio", label: L("Is the content ready?", "Os conteúdos necessários já estão disponíveis?"), options: [
          o("ready", "Yes, ready", "Sim, prontos"), o("partly", "Partly", "Em parte"), o("no", "Not yet", "Ainda não") ] },
        { id: "gdFiles", type: "checks", label: L("Which files and materials do you have?", "Quais arquivos e materiais você possui?"), options: [
          o("vector", "Vector logo", "Logotipo vetorial"), o("guidelines", "Brand guidelines", "Manual de identidade visual"),
          o("palette", "Colour palette & typography", "Paleta e tipografia"), o("elements", "Graphic elements", "Elementos gráficos"),
          o("photos", "Photography", "Fotografias"), o("copy", "Proofread copy", "Textos revisados"),
          o("specs", "Technical information", "Informações técnicas"), o("none", "None of these", "Nenhum desses materiais") ] }
      ] },

      /* Percurso C — Not quite sure yet */
      { id: "unProject", when: isUn, title: L("Where you are", "Onde você está"), fields: [
        { id: "unBuilding", type: "textarea", required: true, label: L("What are you building?", "O que você está construindo?") },
        { id: "unProblem", type: "textarea", label: L("What would you like to solve?", "Qual dificuldade gostaria de resolver?") },
        { id: "unMaterial", type: "textarea", label: L("What kind of material do you imagine you need?", "Que tipo de material imagina precisar?") },
        { id: "unIdentity", type: "yesno", label: L("Does your brand already have a visual identity?", "Sua marca já possui identidade visual?") },
        { id: "unRefs", type: "links", label: L("Any reference, or a similar project to what you’re after?", "Alguma referência ou projeto semelhante ao que procura?") }
      ] }
    ]
  },

  /* ---------------- 03 ---------------- */
  {
    id: "scope", title: L("Scope & Deliverables", "Escopo e entregáveis"),
    desc: L("What the project should include. Technical details only for what you choose.", "O que o projeto deve incluir. Detalhes técnicos só do que você escolher."),
    modules: [
      { id: "scopePick", fields: [
        { id: "scope", type: "scope", required: a => isGd(a),
          label: a => isId(a) ? L("Additional deliverables (optional)", "Materiais adicionais (opcional)") : L("Project deliverables", "Entregáveis do projeto") }
      ] },
      /* técnicos: aparecem só para as categorias escolhidas */
      { id: "techStationery", when: a => picked(a, "stationery").length, title: L("Stationery — details", "Papelaria — detalhes"), fields: [
        { id: "stPeople", type: "number", when: a => pickedItem(a, "stationery:business-cards"), label: L("How many people need individual business cards?", "Quantas pessoas precisam de cartões de visita individuais?") },
        { id: "stModels", type: "text", label: L("Number of designs and variations", "Quantidade de modelos e variações") },
        { id: "stPersonal", type: "yesno", label: L("Personalised for different people or departments?", "Personalização para diferentes pessoas ou departamentos?") },
        { id: "stFormat", type: "radio", label: L("Format", "Formato"), options: FORMAT },
        { id: "stSize", type: "text", label: L("Sizes, if known", "Dimensões, se souber") },
        { id: "stPrinter", type: "textarea", label: L("Printer specifications or special finishes", "Especificações da gráfica ou acabamentos especiais") },
        { id: "stEditable", type: "yesno", label: L("Do you need editable files?", "Precisa de arquivos editáveis?") }
      ] },
      { id: "techEditorial", when: a => picked(a, "editorial").length, title: L("Editorial — details", "Editorial — detalhes"), fields: [
        { id: "edType", type: "text", label: L("Type of publication", "Tipo de publicação") },
        { id: "edPages", type: "text", label: L("Estimated number of pages or slides", "Quantidade estimada de páginas ou slides") },
        { id: "edSize", type: "text", label: L("Dimensions", "Dimensões") },
        { id: "edFormat", type: "radio", label: L("Format", "Formato"), options: FORMAT },
        { id: "edText", type: "radio", label: L("Is the text ready?", "Os textos estão prontos?"), options: [o("ready", "Ready", "Prontos"), o("progress", "In progress", "Em produção"), o("none", "Not started", "Não começados"), ND] },
        { id: "edPhotos", type: "radio", label: L("Are the photographs ready?", "As fotografias estão prontas?"), options: [o("ready", "Ready", "Prontas"), o("progress", "In progress", "Em produção"), o("none", "Not yet", "Ainda não"), ND] },
        { id: "edCharts", type: "yesno", label: L("Charts, tables or infographics?", "Gráficos, tabelas ou infográficos?") },
        { id: "edLangs", type: "text", label: L("Languages", "Idiomas") },
        { id: "edRecurring", type: "radio", label: L("One-off or recurring?", "Publicação única ou recorrente?"), options: [o("once", "One-off", "Única"), o("recurring", "Recurring", "Recorrente"), ND] },
        { id: "edEditable", type: "yesno", label: L("Do you need an editable file?", "Precisa de arquivo editável?") },
        { id: "edBook", type: "checks", when: a => pickedItem(a, "editorial:book-cover") || pickedItem(a, "editorial:book-layout"),
          label: L("For the book: what’s included?", "Para o livro: o que está incluído?"), options: [o("cover", "Front cover", "Capa"), o("spine", "Spine", "Lombada"), o("back", "Back cover", "Contracapa")] },
        { id: "edBinding", type: "text", when: a => pickedItem(a, "editorial:book-cover") || pickedItem(a, "editorial:book-layout"), label: L("Binding, and publisher or printer specs", "Encadernação e especificações da editora ou gráfica") }
      ] },
      { id: "techPrint", when: a => picked(a, "print").length, title: L("Print — details", "Impressos — detalhes"), fields: [
        { id: "prPurpose", type: "text", label: L("Purpose", "Finalidade") },
        { id: "prPlace", type: "text", label: L("Where will it be distributed or installed?", "Local de distribuição ou instalação") },
        { id: "prSize", type: "text", label: L("Dimensions", "Dimensões") },
        { id: "prLayouts", type: "text", label: L("Number of layouts and versions", "Quantidade de layouts e versões") },
        { id: "prContent", type: "radio", label: L("Content and photos available?", "Conteúdo e fotografias disponíveis?"), options: [o("yes", "Yes", "Sim"), o("partly", "Partly", "Em parte"), o("no", "No", "Não"), ND] },
        { id: "prSupplier", type: "textarea", label: L("Supplier specifications or special finishes", "Especificações do fornecedor ou acabamentos especiais") }
      ] },
      { id: "techPackaging", when: a => picked(a, "packaging").length, title: L("Packaging — details", "Embalagem — detalhes"), fields: [
        { id: "pkNote", type: "note", label: L("Structural engineering and regulatory validation are not part of the standard service.", "Engenharia estrutural e validação regulatória não fazem parte do serviço padrão.") },
        { id: "pkProduct", type: "text", label: L("Type of product", "Tipo de produto") },
        { id: "pkCount", type: "text", label: L("Number of products, SKUs and formats", "Número de produtos, SKUs e formatos") },
        { id: "pkBase", type: "radio", label: L("Do the SKUs share one base layout?", "Os SKUs usam o mesmo layout-base?"), options: [o("same", "Same base layout", "Mesmo layout-base"), o("distinct", "Distinct layouts", "Composições distintas"), ND] },
        { id: "pkNew", type: "radio", label: L("New packaging or a redesign?", "Nova embalagem ou redesign?"), options: [o("new", "New", "Nova"), o("redesign", "Redesign", "Redesign"), ND] },
        { id: "pkPrice", type: "text", label: L("Product price range", "Faixa de preço do produto") },
        { id: "pkChannels", type: "text", label: L("Sales channels", "Canais de comercialização") },
        { id: "pkSize", type: "text", label: L("Dimensions, if known", "Dimensões disponíveis") },
        { id: "pkDieline", type: "yesno", label: L("Is there a dieline available?", "Possui faca técnica?") },
        { id: "pkMaker", type: "text", label: L("Manufacturer or supplier", "Fabricante ou fornecedor") },
        { id: "pkRegs", type: "radio", label: L("Mandatory and regulatory information available?", "Informações obrigatórias e regulatórias disponíveis?"), options: [o("yes", "Yes", "Sim"), o("partly", "Partly", "Em parte"), o("no", "No", "Não"), ND] },
        { id: "pkProduction", type: "yesno", label: L("Do you need production-ready files?", "Precisa de arquivos para produção?") }
      ] },
      { id: "techDigital", when: a => picked(a, "digital").length, title: L("Digital — details", "Digital — detalhes"), fields: [
        { id: "dgPlatforms", type: "text", label: L("Platforms", "Plataformas") },
        { id: "dgGoal", type: "text", label: L("Goal of the communication", "Objetivo da comunicação") },
        { id: "dgPieces", type: "text", label: L("Number of pieces and different layouts", "Número de peças e de layouts diferentes") },
        { id: "dgSizes", type: "text", label: L("Formats and dimensions", "Formatos e dimensões") },
        { id: "dgUse", type: "radio", label: L("A specific campaign or ongoing use?", "Campanha específica ou uso recorrente?"), options: [o("campaign", "Campaign", "Campanha"), o("ongoing", "Ongoing", "Recorrente"), ND] },
        { id: "dgContent", type: "radio", label: L("Content and images available?", "Conteúdo e imagens disponíveis?"), options: [o("yes", "Yes", "Sim"), o("partly", "Partly", "Em parte"), o("no", "No", "Não"), ND] },
        { id: "dgTemplates", type: "yesno", label: L("Do you need editable templates?", "Precisa de templates editáveis?") },
        { id: "dgTool", type: "text", label: L("Preferred tool (Canva, Figma…)", "Ferramenta preferida (Canva, Figma…)") },
        { id: "dgLangs", type: "text", label: L("Languages and adaptations for other platforms", "Idiomas e adaptações para outras plataformas") }
      ] },
      { id: "techMulti", when: a => (a.scope || []).length > 1, title: L("Different specifications", "Especificações diferentes"), fields: [
        { id: "multiSpecs", type: "textarea", label: L("If the materials have different specifications, describe each one here.", "Se os materiais tiverem especificações diferentes, descreva cada um aqui.") }
      ] }
    ]
  },

  /* ---------------- 04 ---------------- */
  {
    id: "practical", title: L("The Practicalities", "Os detalhes"),
    desc: L("Investment, timing and how decisions are made.", "Investimento, prazos e como as decisões são tomadas."),
    modules: [
      { id: "investment", title: L("Investment", "Investimento"), fields: [
        { id: "budget", type: "investment", required: true,
          label: L("What investment range are you considering?", "Qual faixa de investimento você considera para este projeto?"),
          extra: [o("undefined", "I haven’t defined my investment yet", "Ainda não defini meu investimento"), o("talk", "I’d rather talk about it", "Prefiro conversar sobre o investimento")] }
      ] },
      { id: "timeline", title: L("Timeline", "Prazo"), fields: [
        { id: "start", type: "radio", required: true, label: L("When would you like to start?", "Quando gostaria de iniciar o projeto?"), options: [
          o("asap", "As soon as possible", "O quanto antes"), o("1-3", "In 1–3 months", "Em 1 a 3 meses"), o("3-6", "In 3–6 months", "Em 3 a 6 meses"), o("flexible", "I’m flexible", "Sou flexível") ] },
        { id: "hasDeadline", type: "yesno", label: L("Is there a deadline?", "Existe uma data limite?") },
        { id: "deadline", type: "date", when: a => a.hasDeadline === "yes", label: L("What’s the date?", "Qual é a data?") },
        { id: "deadlineWhy", type: "radio", other: true, when: a => a.hasDeadline === "yes", label: L("What sets the deadline?", "O que determina esse prazo?"), options: [
          o("launch", "Launch", "Lançamento"), o("event", "Event", "Evento"), o("campaign", "Campaign", "Campanha"), o("production", "Production", "Produção"), o("reposition", "Repositioning", "Reposicionamento") ] },
        { id: "flex", type: "yesno", when: a => a.hasDeadline === "yes", label: L("Is there any flexibility?", "Existe flexibilidade?") }
      ] },
      { id: "decision", title: L("Decision process", "Processo de decisão"), fields: [
        { id: "decStage", type: "radio", label: L("Where are you in the hiring process?", "Em qual estágio está a contratação?"), options: [
          o("exploring", "Exploring options", "Explorando possibilidades"), o("comparing", "Comparing proposals", "Comparando propostas"), o("ready", "Ready to hire", "Pronto para contratar") ] },
        { id: "approver", type: "text", label: L("Who will approve the project?", "Quem será responsável pela aprovação?") },
        { id: "budgetApproved", type: "yesno", label: L("Is the investment already approved?", "O investimento já está aprovado?") },
        { id: "dependency", type: "textarea", label: L("Any external dependency?", "Existe alguma dependência externa?") },
        { id: "moreInfo", type: "textarea", label: L("Anything else that’s relevant?", "Há informações adicionais relevantes?") }
      ] }
    ]
  },

  /* ---------------- 05 ---------------- */
  {
    id: "review", title: L("Review & Submit", "Revisão e envio"),
    desc: L("Your details, and a last look at everything before it’s sent.", "Seus dados e uma última revisão antes do envio."),
    modules: [
      { id: "contact", title: L("Contact details", "Dados de contato"), fields: [
        { id: "fullName", type: "text", required: true, autocomplete: "name", label: L("Full name", "Nome completo") },
        { id: "email", type: "email", required: true, autocomplete: "email", label: L("Email", "E-mail") },
        { id: "brandLate", type: "text", when: a => !a.brand, label: L("Brand name", "Nome da marca") },
        { id: "role", type: "text", label: L("Your role or relationship to the brand", "Cargo ou relação com a marca") },
        { id: "country", type: "text", required: true, autocomplete: "country-name", label: L("Country", "País") },
        { id: "city", type: "text", autocomplete: "address-level2", label: L("City", "Cidade") },
        { id: "phone", type: "tel", autocomplete: "tel", label: L("Phone or WhatsApp", "Telefone ou WhatsApp") },
        { id: "website", type: "url", label: L("Website", "Website") },
        { id: "instagram", type: "text", label: L("Instagram", "Instagram") },
        { id: "channel", type: "radio", label: L("Preferred way to talk", "Canal de contato preferido"), options: [
          o("email", "Email", "E-mail"), o("whatsapp", "WhatsApp", "WhatsApp"), o("call", "Video call", "Videochamada") ] },
        { id: "heard", type: "text", label: L("How did you hear about Studio Nives?", "Como conheceu o Studio Nives?") }
      ] },
      { id: "summary", fields: [{ id: "summary", type: "review" }] },
      { id: "consent", fields: [{ id: "consent", type: "consent", required: true }] }
    ]
  }
];
