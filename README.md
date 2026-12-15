# Nives Studio — portfolio

Site estático (HTML, CSS e JS puros, sem build). Abra `index.html` ou publique a pasta como está.

## Onde editar

| O quê | Arquivo |
|---|---|
| Todos os textos, em EN e PT (inclusive serviços e FAQ) | `js/i18n.js` |
| Projetos (nome, fotos, ficha, textos das páginas de projeto) | `js/data.js` |
| Links do Instagram/Behance | `LINKS`, no fim de `js/data.js` |
| Cores, fontes e layout | `css/style.css` (variáveis no `:root`) |

## Páginas

- `index.html` — home (estrutura do Studio25): cada seção ocupa uma tela e a rolagem para em cada uma — nome + frase → projetos (só as fotos, clicáveis: uma inteira, duas lado a lado…) → rodapé.
- Em todas as páginas cada seção ocupa uma tela e a rolagem para em cada uma; o menu fica no alto da primeira tela e rola junto com a página.
- `services.html` — o que eu faço (Identidade Visual / Pacote Signature e Design Gráfico) e o FAQ (`services.html#faq`).
- `project.html?p=slug` — página de cada projeto.
- O que é comum às três (menu, rodapé, letras rolando, status) fica em `js/common.js`; o HTML das três é gerado igual, com o mesmo topo e o mesmo rodapé.
- Os botões "Get a proposal ↗" e o e-mail do rodapé abrem um e-mail com o assunto já preenchido.

## Páginas de projeto

- Um único arquivo, `project.html`, monta a página de cada projeto: `project.html?p=margem`, `?p=stoop` etc. (o `slug` em `js/data.js`).
- Ordem da página: nome gigante → descrição, ficha e foto principal → O briefing → 2 fotos lado a lado → painel colorido → A ideia → carrossel de 3 fotos → O sistema → anterior / próximo (só os nomes) → contato.
- Na home, clicar no projeto ativo da lista, na foto ou em "View project →" abre a página dele.
- Os textos dos capítulos ficam em `chapters` de cada projeto; enquanto estiver `null`, aparece um texto-guia do que escrever.

## Tradução

- Cada texto no HTML tem `data-i18n="chave"`; o texto vem de `js/i18n.js`.
- Idioma inicial: `?lang=pt` na URL › escolha salva › idioma do navegador › inglês.
- Para um idioma novo: copie o bloco `en` em `i18n.js`, troque a sigla e crie um botão `data-lang="xx"` no header.

## Efeitos

- `.roll` em qualquer link ou botão → letras rolando no hover.
- Hero: o NIVES gigante (letras sólidas e em giz de cera) se espalha enquanto o livro sobe por cima.
- Projetos: livro xerocado aberto; a lista (esquerda) e a foto (direita) trocam com a rolagem. Clicar num nome leva até ele.
- Menu: a elipse riscada à mão marca a seção atual.
- Quem usa "reduzir movimento" no sistema vê tudo parado e legível.

Fontes: Sofia Sans Condensed (SIL OFL) e nv (Nives Studio), em `assets/fonts`. Textura de xerox: `assets/xerox.jpg`.

## Pré-briefing (prebrief.html)

Um formulário único, em etapas, com três fluxos (Visual Identity, Graphic Design, Not sure yet).
Links: `prebrief.html`, `prebrief.html?s=identity`, `?s=design`, `?s=unsure`.

Tudo fica em `js/prebrief.js`, no topo do arquivo:
- `WEB3FORMS_KEY`: chave de envio.
- `COMMERCIAL`: as duas tabelas de preço, independentes (PT = BRL, EN = USD). Para mudar preços ou faixas, edite só aqui.
- `UI`, `F` (perguntas), `STEPS` e `FLOWS`: textos, perguntas e a ordem das etapas.
- `PRIVACY_URL`: **pendente**. Preencha com o link da política de privacidade quando ela existir; o link aparece sozinho na revisão.

O idioma do site define a moeda. Trocar de idioma mantém as respostas e limpa só a faixa de investimento.
As respostas ficam no sessionStorage da aba (sem nome, e-mail, empresa e cargo) e são apagadas após o envio.
