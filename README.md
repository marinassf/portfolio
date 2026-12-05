# Studio Nives — site

HTML, CSS e JavaScript puros, sem build. Publicado pelo Vercel a partir deste repositório.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | Home: hero, projetos (Grid/Index), serviços, FAQ, contato |
| `project.html` | Página de projeto (`project.html?p=margem`), montada por `project.js` |
| `enquiry/index.html` | Pré-briefing em 5 etapas |
| `privacy/index.html` | Política de privacidade (EN/PT) — revise o texto |
| `style.css` | Sistema visual inteiro: cores, tipos, grid 12/8/4, tempos de animação (`:root`) |
| `enquiry.css` | Estilos só do pré-briefing |
| `data.js` | **Projetos** e as **5 disciplinas** de Graphic Design (usadas na home e no pré-briefing) |
| `translations.js` | Português de todos os textos fixos do site |
| `enquiry-data.js` | **Tudo do pré-briefing**: chave, faixas de investimento, perguntas, opções, regras |
| `script.js` | Idioma, menu, Grid/Index, accordions, copiar e-mail, relógio, footer |
| `motion.js` | Cortina entre páginas e revelação de títulos/imagens |
| `project.js` / `enquiry.js` | Montam a página de projeto e o pré-briefing |

## 1. Conectar o formulário (Web3Forms)

1. Em web3forms.com, crie uma Access Key com o e-mail hello@nives.studio.
2. Em `enquiry-data.js`, troque `YOUR_ACCESS_KEY_HERE` pela chave.
3. Até isso ser feito, o formulário avisa que não está conectado e não finge envio.

## 2. Faixas de investimento

Em `enquiry-data.js` → `ENQ_INVESTMENT.ranges`. Cada serviço tem uma lista por moeda, em pares `[mínimo, máximo]` (`null` = sem limite). Os rótulos ("Under $300", "R$ 3.500 – R$ 7.000") são montados sozinhos. **Os valores atuais são um rascunho.**

## 3. Editar perguntas e opções

Em `enquiry-data.js` → `ENQ_STEPS`. Cada etapa tem módulos; cada módulo, campos:

```js
{ id: "sector", type: "text", label: L("What sector are you in?", "Em qual segmento atua?") }
```

- `type`: text, textarea, email, tel, url, date, number, radio, checks, yesno, links, note
- `required: true` torna obrigatório
- `when: a => a.service === "identity"` mostra só quando a condição vale (o que não aparece não é enviado)
- opções: `o("id", "inglês", "português")`
- os materiais de cada disciplina ficam em `data.js` → `DISCIPLINES`

## 4. Projetos

Em `data.js` → `PROJECTS`. `discipline`, `year` e `role` ficam `null` até serem definidos (o site mostra "—", sem inventar). Para trocar as imagens provisórias do Unsplash pelas suas, salve em `assets/work/` e use o caminho no lugar do `photo-…`.
