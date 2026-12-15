/* =========================================================
   NIVES STUDIO — data.js
   Projetos: a mesma fonte alimenta a home (lista + foto) e as
   páginas de projeto (project.html?p=slug).

   CAMPOS
   · slug     → endereço da página: project.html?p=margem
   · cover    → foto do projeto na grade da home (id do Unsplash ou caminho)
   · image    → foto principal no topo da página do projeto
   · fallback → arquivo local usado se o link da foto falhar
   · scope / sector / year → ficha do projeto. Deixe null o que não
     estiver definido: o campo some da página em vez de mostrar algo inventado.
   · intro    → uma ou duas frases sobre o projeto, em {en, pt}
   · chapters → os 3 blocos de texto da página (briefing, ideia, sistema),
                cada um { title: {en, pt}, body: {en, pt} }.
                Enquanto for null, a página mostra os títulos padrão
                e um texto-guia do que escrever ali.
   · panel    → cor de fundo do painel grande (como as fotos coloridas da akicreate)
   · gallery  → 6 fotos, nesta ordem: 2 lado a lado · 1 no painel · 3 no carrossel
   Fotos: um id do Unsplash ("photo-…") ou um caminho, ex.: "assets/work/margem-01.jpg"
   ========================================================= */

const PROJECTS = [
  {
    slug: "margem",
    cover: "photo-1520587393050-c5298e1a8486",          // foto da home (grade de projetos)
    name: "Margem",
    image: "https://images.unsplash.com/photo-1520587393050-c5298e1a8486?w=1400&h=1866&fit=crop&q=80",
    fallback: "assets/work/margem.jpg",
    alt: { en: "Concrete spiral staircase in soft light", pt: "Escada espiral de concreto em luz suave" },
    scope: { en: "Brand identity", pt: "Identidade visual" },
    sector: null,            // ex.: { en: "Architecture", pt: "Arquitetura" }
    year: null,              // ex.: "2026"
    intro: null,
    chapters: null,
    panel: "#cfd4d6",
    gallery: ["photo-1628891439478-c613e85af7d6", "photo-1718670013921-2f144aba173a", "photo-1522743791393-522312deeebf",
              "photo-1579724175242-0204ecac28cb", "photo-1573848855919-9abecc93e456", "photo-1532153975070-2e9ab71f1b14"]
  },
  {
    slug: "stoop",
    cover: "photo-1595434091143-b375ced5fe5c",          // foto da home (grade de projetos)
    name: "STOOP",
    image: "https://images.unsplash.com/photo-1595434091143-b375ced5fe5c?w=1400&h=1866&fit=crop&q=80",
    fallback: "assets/work/stoop.jpg",
    alt: { en: "Coffee cup in warm afternoon light", pt: "Xícara de café na luz quente da tarde" },
    scope: { en: "Brand identity", pt: "Identidade visual" },
    sector: null,
    year: null,
    intro: null,
    chapters: null,
    panel: "#c9cfc6",
    gallery: ["photo-1686431984547-3f46779ba98e", "photo-1574365569389-a10d488ca3fb", "photo-1794406345439-b7df3f5439af",
              "photo-1630381260512-e3fe55c11973", "photo-1663573690125-d326a87a2535", "photo-1544816155-12df9643f363"]
  },
  {
    slug: "ladeira",
    cover: "photo-1669060699449-3d6ff88006a8",          // foto da home (grade de projetos)
    name: "Ladeira",
    image: "https://images.unsplash.com/photo-1669060699449-3d6ff88006a8?w=1400&h=1866&fit=crop&q=80",
    fallback: "assets/work/ladeira.jpg",
    alt: { en: "Ceramic vessels in amber and green glaze", pt: "Vasos de cerâmica em esmalte âmbar e verde" },
    scope: { en: "Brand identity", pt: "Identidade visual" },
    sector: null,
    year: null,
    intro: null,
    chapters: null,
    panel: "#d3cfca",
    gallery: ["photo-1739949154765-f2a23bdfa3f4", "photo-1592361557503-6bce04ec1375", "photo-1565626424178-c699f6601afd",
              "photo-1763451161341-e7df123c2d7f", "photo-1778567148288-233997494476", "photo-1630734277837-ebe62757b6e0"]
  },
  {
    slug: "media-tarde",
    cover: "photo-1610458034932-dc165f29499e",          // foto da home (grade de projetos)
    name: "Media Tarde",
    image: "https://images.unsplash.com/photo-1610458034932-dc165f29499e?w=1400&h=1866&fit=crop&q=80",
    fallback: "assets/work/media-tarde.jpg",
    alt: { en: "A glass of red wine against a linen curtain", pt: "Taça de vinho tinto diante de uma cortina de linho" },
    scope: { en: "Brand identity", pt: "Identidade visual" },
    sector: null,
    year: null,
    intro: null,
    chapters: null,
    panel: "#c6cdd8",
    gallery: ["photo-1735190093420-4ecee383badb", "photo-1504198322253-cfa87a0ff25f", "photo-1623305465231-d884ce752d59",
              "photo-1631270314738-e6f6827f8d9f", "photo-1519764340700-3db40311f21e", "photo-1686575131650-e02f84970212"]
  }
];

/* foto: id do Unsplash → link no tamanho certo; caminho local fica como está */
function photo(src, w = 1600, h) {
  if (!src || !src.startsWith("photo-")) return src;
  return `https://images.unsplash.com/${src}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;
}

const LINKS = {
  instagram: "https://www.instagram.com/",   // troque pelo perfil do estúdio
  behance: "https://www.behance.net/"        // troque ou apague no HTML
};
