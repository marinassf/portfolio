/* =========================================================
   STUDIO NIVES — data.js
   Fonte única dos dados usados em mais de uma página:
   · PROJECTS     → grid/index da home + páginas de projeto
   · DISCIPLINES  → accordions de Graphic Design (home) + etapa 03 do pré-briefing

   COMO EDITAR UM PROJETO
   - discipline / year / role: deixe null enquanto não estiver definido.
     O site não mostra nada inventado — aparece "—".
   - thumb: imagem da home (grid e preview do index). fallback: arquivo local.
   - blocks: a página do projeto é montada nesta ordem. Tipos:
       { type: "text",   title: {en, pt}, body: {en, pt}, credit?: {en, pt} }
       { type: "image",  src, caption?: {en, pt}, size: "full" | "inset", ratio?: "16/9" }
       { type: "pair",   src: [a, b], caption?: {en, pt}, ratio?: "4/5" }
       { type: "panel",  src, bg: "#cfd4d6", caption?: {en, pt} }
       { type: "slider", src: [a, b, c], bg: "#c3cad0" }
       { type: "video",  src: "assets/work/x.mp4", poster?, caption?: {en, pt} }
       { type: "credits", items: [{ label: {en, pt}, value }] }
   - src: "photo-…" = foto provisória do Unsplash; ou um caminho, ex.: "assets/work/margem-01.jpg"
   ========================================================= */

const UNSPLASH = (id, w = 1800) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
const imgSrc = (v, w) => (v && v.startsWith("photo-") ? UNSPLASH(v, w) : v);

/* textos provisórios das páginas de projeto (substitua por projeto, em blocks) */
const PH = {
  desc: { en: "Placeholder — one line on what this project is.", pt: "Placeholder — uma linha sobre o que é este projeto." },
  brief: { en: "Placeholder — two or three sentences on the client, the moment of the business and what they needed. Who the audience is and what the identity had to do.",
           pt: "Placeholder — duas ou três frases sobre o cliente, o momento do negócio e o que ele precisava. Quem é o público e o que a identidade precisava fazer." },
  idea:  { en: "Placeholder — the idea behind the identity. Where it came from, what it means, and why it fits this brand and no other.",
           pt: "Placeholder — a ideia por trás da identidade. De onde ela veio, o que significa e por que serve para esta marca e não para outra." },
  system:{ en: "Placeholder — how the idea became a system: logo, typography, colour, graphic elements and the main applications.",
           pt: "Placeholder — como a ideia virou um sistema: logo, tipografia, cor, elementos gráficos e as principais aplicações." }
};
const T = {
  brief: { en: "The brief", pt: "O briefing" },
  idea: { en: "The idea", pt: "A ideia" },
  system: { en: "The system", pt: "O sistema" },
  provisional: { en: "Provisional images — Unsplash", pt: "Imagens provisórias — Unsplash" }
};

/* monta a sequência padrão de blocos a partir de 9 imagens (enquanto não há conteúdo final) */
const defaultBlocks = (img, panel, slider) => [
  { type: "text", title: T.brief, body: PH.brief, credit: T.provisional },
  { type: "pair", src: [img[1], img[2]] },
  { type: "panel", src: img[3], bg: panel },
  { type: "text", title: T.idea, body: PH.idea },
  { type: "slider", src: [img[4], img[5], img[6]], bg: slider },
  { type: "text", title: T.system, body: PH.system },
  { type: "pair", src: [img[7], img[8]] }
];

const PROJECTS = [
  {
    slug: "margem", name: "Margem",
    discipline: null, year: null, role: null,
    desc: PH.desc,
    thumb: "photo-1669060699449-3d6ff88006a8", fallback: "assets/work/margem.jpg",
    cover: "photo-1573848855919-9abecc93e456",
    blocks: defaultBlocks(["photo-1573848855919-9abecc93e456","photo-1519764340700-3db40311f21e","photo-1630734277837-ebe62757b6e0","photo-1532153975070-2e9ab71f1b14","photo-1623305465231-d884ce752d59","photo-1778567148288-233997494476","photo-1504198322253-cfa87a0ff25f","photo-1631270314738-e6f6827f8d9f","photo-1603189778854-74e82b487041"], "#cfd4d6", "#c3cad0")
  },
  {
    slug: "stoop", name: "STOOP",
    discipline: null, year: null, role: null,
    desc: PH.desc,
    thumb: "photo-1610458034932-dc165f29499e", fallback: "assets/work/stoop.jpg",
    cover: "photo-1686575131650-e02f84970212",
    blocks: defaultBlocks(["photo-1686575131650-e02f84970212","photo-1574365569389-a10d488ca3fb","photo-1544816155-12df9643f363","photo-1794406345439-b7df3f5439af","photo-1630381260512-e3fe55c11973","photo-1663573690125-d326a87a2535","photo-1739949154765-f2a23bdfa3f4","photo-1592361557503-6bce04ec1375","photo-1735190093420-4ecee383badb"], "#c9cfc6", "#d3d6cf")
  },
  {
    slug: "ladeira", name: "Ladeira",
    discipline: null, year: null, role: null,
    desc: PH.desc,
    thumb: "photo-1595434091143-b375ced5fe5c", fallback: "assets/work/ladeira.jpg",
    cover: "photo-1624567881801-a5a85867d990",
    blocks: defaultBlocks(["photo-1624567881801-a5a85867d990","photo-1628891439478-c613e85af7d6","photo-1718670013921-2f144aba173a","photo-1520587393050-c5298e1a8486","photo-1579724175242-0204ecac28cb","photo-1522743791393-522312deeebf","photo-1763451161341-e7df123c2d7f","photo-1565626424178-c699f6601afd","photo-1787228770216-669baf984e87"], "#d3cfca", "#c8cbd1")
  },
  {
    slug: "media-tarde", name: "Media Tarde",
    discipline: null, year: null, role: null,
    desc: PH.desc,
    thumb: "photo-1686431984547-3f46779ba98e", fallback: "assets/work/media-tarde.jpg",
    cover: "photo-1595434091143-b375ced5fe5c",
    blocks: defaultBlocks(["photo-1595434091143-b375ced5fe5c","photo-1610458034932-dc165f29499e","photo-1686431984547-3f46779ba98e","photo-1603189778854-74e82b487041","photo-1669060699449-3d6ff88006a8","photo-1778567148288-233997494476","photo-1579724175242-0204ecac28cb","photo-1735190093420-4ecee383badb","photo-1763451161341-e7df123c2d7f"], "#c6cdd8", "#d6d2cb")
  }
];

/* As cinco disciplinas de Graphic Design e os materiais de cada uma.
   Usadas nos accordions da home e na etapa 03 do pré-briefing. */
const DISCIPLINES = [
  { id: "stationery", name: { en: "Stationery & Brand Collateral", pt: "Papelaria & Materiais da Marca" },
    items: [
      ["business-cards", "Business cards", "Cartão de visitas"], ["letterhead", "Letterhead", "Papel timbrado"],
      ["envelope", "Envelope", "Envelope"], ["thank-you", "Thank-you card", "Cartão de agradecimento"],
      ["loyalty", "Loyalty card", "Cartão fidelidade"], ["gift-card", "Gift card", "Cartão-presente"],
      ["voucher", "Voucher", "Voucher"], ["folder", "Presentation folder", "Pasta institucional"],
      ["email-signature", "Email signature", "Assinatura de e-mail"], ["notepad", "Notepad", "Bloco de notas"],
      ["other", "Other", "Outros"] ] },
  { id: "editorial", name: { en: "Editorial Design", pt: "Design Editorial" },
    items: [
      ["book-cover", "Book cover", "Capa de livro"], ["book-layout", "Book layout", "Diagramação de livro"],
      ["magazine", "Magazine", "Revista"], ["catalogue", "Catalogue", "Catálogo"], ["lookbook", "Lookbook", "Lookbook"],
      ["ebook", "E-book", "E-book"], ["portfolio", "Portfolio", "Portfólio"],
      ["sales-deck", "Sales presentation", "Apresentação comercial"], ["company-deck", "Company presentation", "Apresentação institucional"],
      ["reports", "Reports", "Relatórios"], ["guides", "Manuals & guides", "Manuais e guias"], ["other", "Other", "Outros"] ] },
  { id: "print", name: { en: "Print Design", pt: "Design para Impressos" },
    items: [
      ["poster", "Poster", "Cartaz"], ["flyer", "Flyer", "Flyer"], ["leaflet", "Leaflet", "Folder"], ["menu", "Menu", "Cardápio"],
      ["invitation", "Invitation", "Convite"], ["banner", "Banner", "Banner"], ["signage", "Signage", "Sinalização"],
      ["shopfront", "Shopfront", "Fachada"], ["promo", "Promotional material", "Material promocional"],
      ["merch", "Branded merchandise", "Brindes personalizados"], ["other", "Other", "Outros"] ] },
  { id: "packaging", name: { en: "Packaging Design", pt: "Design de Embalagem" },
    items: [
      ["product-pack", "Product packaging", "Embalagem de produto"], ["label", "Label", "Rótulo"], ["box", "Box", "Caixa"],
      ["bag", "Bag", "Sacola"], ["tag", "Tag", "Tag"], ["sticker", "Sticker", "Adesivo"], ["seal", "Seal", "Selo"],
      ["tissue", "Tissue paper", "Papel de seda"], ["mailer", "Shipping box", "Embalagem de envio"],
      ["tape", "Branded tape", "Fita personalizada"], ["unboxing", "Unboxing materials", "Materiais para unboxing"], ["other", "Other", "Outros"] ] },
  { id: "digital", name: { en: "Digital Design", pt: "Design Digital" },
    items: [
      ["feed", "Feed templates", "Templates para feed"], ["stories", "Stories templates", "Templates para stories"],
      ["carousels", "Carousels", "Carrosséis"], ["covers", "Social media covers", "Capas para redes sociais"],
      ["highlights", "Highlight icons", "Ícones de destaques"], ["web-banners", "Digital banners", "Banners digitais"],
      ["newsletters", "Newsletters", "Newsletters"], ["campaign", "Campaign creatives", "Criativos para campanhas"],
      ["launch", "Launch materials", "Materiais de lançamento"], ["other", "Other", "Outros"] ] }
];
