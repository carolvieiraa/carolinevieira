# Caroline Vieira — Portfólio

Site pessoal de Caroline Vieira, Product Manager · AI & Data, em **português, inglês e espanhol**.

Site estático (HTML, CSS e JavaScript puros, com ES modules), sem etapa de build: funciona direto no GitHub Pages. Tudo é construído sobre o [Design System v1.0](design-system/README.md). A única dependência de rede do site é o Google Fonts, e não há analytics.

## Estrutura

```
index.html                 home (big numbers, índice de cases, processo, sobre, depoimentos, contato)
cases/<slug>.html          páginas de case em 3 camadas: resumo, diário de decisões, artefatos
dashboards/<slug>.html     dashboards dos cases, refeitos no DS (?embed=1 = só o painel, para iframe e modal)
cv.html                    currículo na tela (3 idiomas, imprimir, baixar PDF)
cv/                        os 3 PDFs do currículo, gerados por script e commitados
mapa_cenario1-4.html       mapas do Novo Nordisk (originais do folium, usados como artefato do case)
proposta/                  protótipo da proposta de reposicionamento (anterior à v2)

assets/js/i18n.js          textos da home, nos 3 idiomas, e links (e-mail, LinkedIn, CV, cases, dashboards)
assets/js/home.js          monta a home a partir de i18n.js
assets/js/case.js          monta as páginas de case;      dados em assets/js/cases/<slug>.js
assets/js/dashboard.js     monta as páginas de dashboard; dados em assets/js/dashboards/<slug>.js
assets/js/cv.js            monta cv.html;                 dados em assets/js/cv-data.js
assets/js/lang.js          escolha e troca de idioma, mantendo a posição de leitura
assets/js/charts/          biblioteca de gráficos e diagramas em SVG (JS próprio, sem dependências)
assets/css/                estilos das páginas (site, case, dashboard, currículo) sobre o DS
assets/img/                foto, logos dos clientes, favicon e imagem de compartilhamento

design-system/             DS v1.0: tokens, componentes, movimento, gráficos, diagramas, dashboard, documento
scripts/                   ferramentas locais (não fazem parte do site publicado), ver abaixo
_archive/site-v1/          o site anterior (v1), guardado inteiro
DESIGN.md                  intenção e rationale de design (por que o site é assim)
PENDENCIAS.md              dados e decisões que faltam, marcados no site como [PENDENTE: …]
```

## Como editar

- **Textos da home:** `assets/js/i18n.js`, mesma chave em `pt`, `en` e `es`.
- **Cases:** `assets/js/cases/<slug>.js`. Cada texto é `L(pt, en, es)`; dado que falta é `P(pt, en, es)` e aparece como [PENDENTE: …].
- **Dashboards:** `assets/js/dashboards/<slug>.js` (dados ilustrativos, sempre sinalizados).
- **Currículo:** `assets/js/cv-data.js`. Depois, **regenere os PDFs** (abaixo).
- **Cores, fontes, espaços e movimento:** só em `design-system/tokens.css`. Depois de mudar uma cor, rode `node scripts/check-contrast.mjs`.
- **Novo case ou dashboard:** acrescente em `CASES` ou `DASHBOARDS` de `scripts/build-case-shells.py` e rode `python scripts/build-case-shells.py`. O script gera a casca HTML (head em PT, hreflang, Open Graph, menu, rodapé e `modulepreload` dos módulos).

Regras de conteúdo: escreva primeiro em PT e traduza; não invente números, nomes nem datas (use [PENDENTE]); os números do site são os oficiais e os dashboards são ilustrativos. Detalhes em [DESIGN.md](DESIGN.md).

## Idiomas

O idioma é escolhido nesta ordem: parâmetro na URL (`?lang=en`), última escolha do visitante, idioma do navegador e, por fim, português. Links diretos: `?lang=pt`, `?lang=en`, `?lang=es`. Trocar de idioma não recarrega a página nem perde a posição de leitura.

## Rodar localmente

```bash
python -m http.server 5173
```

Depois acesse http://localhost:5173. Os módulos JS não carregam via `file://`.

## Ferramentas locais (Node)

Precisam de Node 18+ e do Chrome (ou do Edge) instalado. Nenhum navegador é baixado. Uma vez só:

```bash
npm install
```

| Comando | O que faz |
|---|---|
| `npm run cv:pdf` | Gera `cv/Caroline-Vieira-CV-PT.pdf`, `-EN.pdf` e `-ES.pdf` a partir de `cv.html`. Falha se algum passar de 2 páginas. |
| `npm run audit` | WCAG 2.2 AA (axe-core) e overflow horizontal: todas as páginas × 3 idiomas × 360–1440 px. Relatório em `audit-report.json`. |
| `npm run lighthouse` | Lighthouse mobile nas páginas principais (mediana de 3 rodadas). Relatórios em `lighthouse/`. |
| `npm run shells` | Regera as cascas de `cases/` e `dashboards/`. |

### Regenerar os PDFs do currículo

Sempre que `assets/js/cv-data.js` (ou o layout do currículo) mudar:

```bash
npm run cv:pdf
```

Confira a saída (páginas e marcadores [PENDENTE] por idioma) e **commite os 3 PDFs** junto com a mudança. O botão "Baixar PDF" e o "Baixar CV" da home apontam para o arquivo do idioma atual. Precisa de internet só para o Google Fonts, que fica embutido no PDF.

## Publicar no GitHub Pages

A v2 está na branch `v2`. Publicar exige a confirmação da Caroline.

1. Leve a `v2` para a branch publicada (`portfolio`).
2. No repositório, vá em **Settings → Pages** e confira: **Deploy from a branch**, branch `portfolio`, pasta `/ (root)`.
3. Em 1–2 minutos o site fica em `https://carolvieiraa.github.io/carolinevieira/`.
