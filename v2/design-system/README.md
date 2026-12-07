# Design System v1.0 · Caroline Vieira

Base do portfólio v2 (Product Manager · AI & Data). Escrito do zero: não deriva do site atual. A v0.1.0 está em [`_archive/v0.1.0/`](_archive/v0.1.0/).

**Versão:** 1.0.0 · **Status:** proposta para revisão da Caroline (Fase 1 do brief) · **Data:** 2026-12-03

Abra a vitrine por um servidor local: `http://localhost:5173/design-system/` (os módulos JS não carregam via `file://`).

| Arquivo | O que tem |
|---|---|
| [tokens.css](tokens.css) | **Fonte da verdade dos valores:** primitivos, papéis semânticos por tema (`paper`, `navy`, `rose`), paleta de dados, tipografia, espaço, forma, movimento |
| [components.css](components.css) | Interface e componentes de case (`ds-*`) |
| [motion.css](motion.css) | As 5 famílias de movimento e o comportamento com movimento reduzido |
| [charts.css](charts.css) | Moldura, marcas, rótulos, tooltip e cada tipo de gráfico |
| [diagrams.css](diagrams.css) | Fluxos de processo e diagramas de banco (ER) |
| [dashboard.css](dashboard.css) | KPI, painel, grade de 12 colunas, filtros |
| [document.css](document.css) | Currículo (tela + impressão A4, legível por ATS) |
| [ds.js](ds.js) | Comportamentos: revelação, menu, abas/etapas, slider, modal, toast, copiar, segmentado, artefato sob demanda, ponteiro fino |
| [../assets/js/charts/](../assets/js/charts/) | Biblioteca de gráficos e diagramas em SVG, JS próprio, sem dependências |
| [../scripts/check-contrast.mjs](../scripts/check-contrast.mjs) | Valida o contraste de todas as cores lendo `tokens.css` |
| [index.html](index.html) + [showcase.js](showcase.js) | Vitrine (não faz parte do DS) |

## Como usar numa página

```html
<link rel="stylesheet" href="/design-system/tokens.css">
<link rel="stylesheet" href="/design-system/components.css">
<link rel="stylesheet" href="/design-system/motion.css">
<link rel="stylesheet" href="/design-system/charts.css">   <!-- se tiver gráfico -->
<link rel="stylesheet" href="/design-system/diagrams.css"> <!-- se tiver diagrama -->
<body class="ds" data-theme="paper">
  <section data-theme="navy">…território dos dados…</section>
<script type="module">
  import { init } from "/design-system/ds.js";
  import { goalBullet } from "/assets/js/charts/index.js";
  init();
  goalBullet(document.querySelector("#meta"), spec, "pt");
</script>
```

Fontes (Google Fonts): Instrument Serif (normal e itálico), Inter Tight (400–600) e JetBrains Mono (400–600). Veja o `<head>` da vitrine.

**Regras para quem prototipa, inclusive agentes:**
- use só os papéis semânticos (`--color-*`, `--data-*`, `--chart-*`), nunca os primitivos (`--navy-900`, `--dp-blue`…) direto num componente;
- não crie cor, tamanho ou raio novo. Se faltar algo, registre como pendência;
- todo texto nasce em PT, EN e ES. Nos gráficos, todo rótulo aceita `{ pt, en, es }`;
- dado que falta aparece como `<span class="ds-pending">[PENDENTE: …]</span>`, nunca inventado;
- depois de mudar qualquer cor: `node scripts/check-contrast.mjs`.

## Decisões

| Decisão | Origem | Status |
|---|---|---|
| Portfólio novo, do zero (só conteúdo e ativos do site atual) | Caroline, 2026-12-03 | CONFIRMADO |
| Marca "evoluir": monograma, navy e rosé ficam; ouro vira acento sólido; entra a mono | Brief §5.2, dossiê (caminho B) | CONFIRMADO |
| Base em papel claro, navy como território dos dados | Brief §14 #5 (padrão) | PADRÃO, trocável só por tokens |
| Instrument Serif nos títulos | Brief §14 #6 (padrão) | PADRÃO |
| Paleta de dados com 5 cores geradas por cálculo (matiz OKLCH + luminosidade alvo) | Este DS | PROPOSTA, a validar |
| Cor de dados por tema: mesma família de matiz, luminosidade invertida no navy | Este DS | PROPOSTA |
| Ouro mais escuro (`--gold-800`) e cinza `--muted-650` no tema rosé | Contraste: `--gold-700` e `--muted-600` ficam abaixo de 4,5:1 sobre o rosé | PROPOSTA |
| Diagramas com nós em HTML e ligações em SVG | Texto traduzível e quebrável; layout responsivo sem biblioteca | PROPOSTA |
| Diagrama de banco (ER) com notação pé-de-galinha | Pedido da Caroline (não estava no brief) | PROPOSTA |

## Tokens

Gramática: `--<categoria>-<papel>[-<variante>]`. Componentes consomem:

| Papel | Uso |
|---|---|
| `--color-bg` / `--color-bg-raised` | Fundo / cards e painéis |
| `--color-surface` / `--color-surface-hover` | Preenchimento translúcido (hover, trilha) |
| `--color-heading` / `--color-text` / `--color-text-muted` | Título / texto corrido / secundário |
| `--color-accent` | Ênfase em serif itálico, números de seção, selos |
| `--color-border` / `--color-border-strong` | Divisória decorativa / contorno de controle (≥ 3:1) |
| `--color-action-bg` / `-fg` / `-bg-hover` | Botão primário, item selecionado |
| `--color-focus`, `--color-success`, `--color-danger` | Foco, status (sempre com texto junto) |
| `--data-1…5` | Séries categóricas: azul, ouro, verde-água, terracota, ameixa (ordem fixa) |
| `--data-focus` / `--data-context` | A série protagonista / o resto, em cinza |
| `--seq-1…5` | Escala sequencial (1 = menor). Os passos claros não têm 3:1: use com borda ou rótulo |
| `--chart-grid` / `--chart-axis` / `--chart-label` / `--chart-goal` | Grade, eixo, rótulo e linha de meta |

Tipografia: `--text-2xs` 11 · `xs` 12 · `sm` 14 · `base` 16–17 · `lead` 19–22 · `h3` 22–28 · `h2` 32–48 · `display` 44–72 · `hero` 56–104. Espaço em múltiplos de 4. Raios 4, 8 e 12 px. Alvo de toque `--tap` 44 px. Movimento: `--dur-instant` 120 · `fast` 200 · `base` 360 · `slow` 640 · `data` 1100 ms; `--ease-standard`, `--ease-emphasized`, `--ease-exit`; `--stagger` 70 ms.

## Contratos dos componentes

### Interface

| Componente | Propósito e limites | Estados | Acessibilidade |
|---|---|---|---|
| **Botão** `.ds-btn` (`--secondary`, `--ghost`, `--sm`, `--block`, `--block-mobile`) | Uma ação primária por seção. `<a>` para navegar, `<button>` para agir | default, hover, focus, active (98%), disabled, loading (`aria-busy`), overflow (quebra a linha em ES) | Disabled: `disabled` ou `aria-disabled`. Ícones `aria-hidden` |
| **Link** `.ds-link` | Link no texto; externo ganha ↗ | default, hover, focus | Sempre sublinhado |
| **Tag** `.ds-tags` / `.ds-tag` (`--dot`) | Rótulo mono **estático** (método, domínio) | default, overflow (quebra) | Lista `<ul>` |
| **Chip** `.ds-chip` | Formação, certificação. Estático | default | — |
| **Selo** `.ds-seal` | "Dados ilustrativos", "POC concluída" | default | Texto, não ícone |
| **Pendência** `.ds-pending` | `[PENDENTE: …]` visível | default | Texto |
| **Badge** `.ds-badge` | Status curto | default | O ponto é `aria-hidden` |
| **Segmentado** `.ds-segmented` | Idioma, tema, variante. Para trocar conteúdo, use Abas | default, hover, pressionado, disabled, focus; 44 px no toque | `role="group"` + `aria-label`; `aria-pressed`; evento `ds:change` |
| **Abas** `.ds-tabs` / `.ds-tab` | Alternar conteúdo no lugar | default, hover, selecionada, focus | `tablist`/`tab`/`tabpanel`; ← → Home End; foco itinerante |
| **Etapas** `.ds-steps` / `.ds-step` | Como trabalho (`--n` etapas) | default, hover, selecionada, concluída (✓), focus | Mesmo teclado das abas; abaixo de 640 px vira lista |
| **Lista** `.ds-list` | Itens com seta | — | Lista semântica |
| **Card** `.ds-card` (`--link`) | Estático por padrão; `--link` só se o card inteiro for `<a>` | default, hover/focus só no `--link` | — |
| **Big number** `.ds-stat` + `bigNumber()` | Número com origem; link para o case | default, hover (com link), count-up | Valor final no DOM (`.ds-sr`); count-up é `aria-hidden` |
| **Depoimento** `.ds-quote` + `.ds-slider` | Citação com autoria; swipe, botões, posição | default, botões disabled nas pontas | `<figure>`/`<blockquote>`; ← → no viewport; slides fora da vista com `aria-hidden` |
| **Vazio** `.ds-empty` | Diz o porquê e dá um próximo passo | — | Sempre com texto |
| **Campo** `.ds-field` / `.ds-input` (experimental) | Formulário, se houver | default, hover, focus, erro | `<label for>`; erro com `aria-invalid` + `aria-describedby` + ícone |
| **Toast** `toast()` | Feedback curto (e-mail copiado, PDF gerado) | entra e sai | Região `role="status"` `aria-live="polite"` |
| **Navegação** `.ds-nav` | Menu fixo, seção ativa com indicador | default, scrolled, atual, mobile aberto | Abaixo de 768 px: hambúrguer com `aria-expanded`, foco preso, Esc fecha e devolve o foco |
| **Pular** `.ds-skip` | "Pular para o conteúdo" | oculto até receber foco | Primeiro elemento focável |
| **Retrato** `.ds-portrait` (`[data-tilt]`) | Foto com moldura editorial deslocada; selo de localização | tilt só com mouse | `alt="Caroline Vieira"` |
| **Marquee** `.ds-marquee` | Logos; único loop permitido | pausa em hover e foco; estático com movimento reduzido | Cópia duplicada com `aria-hidden` |
| **Rodapé** `.ds-footer` | Assinatura, contato, idiomas, monograma | — | — |

### Case

| Componente | Propósito e limites | Estados | Acessibilidade |
|---|---|---|---|
| **`ds-case-row`** | Linha do índice: número, nome, tags, pergunta-chave, seta. A linha inteira é um `<a>` | hover (fundo + prévia do artefato, só com mouse; a pergunta esmaece para a prévia ser protagonista), focus | A prévia é `aria-hidden`; no toque nada fica atrás de hover |
| **`ds-case-summary`** | Camada 1 (30 s), sempre no tema navy: problema, pergunta, decisão, resultado | — | `<dl>` |
| **`ds-case-opener`** | Abertura do case no topo escuro: pergunta, **impacto** em número grande e 3 fatos curtos (problema, meu papel, decisão e de-risking). Vem antes de qualquer texto longo; no celular o impacto sobe para o primeiro lugar | — | `<dl>`; a pergunta tem rótulo para leitor de tela |
| **`ds-disclosure`** | Seção que abre e fecha (`<details>`): rótulo + título + ícone sempre visíveis, corpo só ao abrir. Um link `#id` abre a seção onde o destino está; `data-disclosure-all="<seletor>"` cria o botão "abrir/fechar todas" | fechada, aberta (ícone gira 45°), hover | Teclado e leitor de tela nativos; o botão usa `aria-expanded`; sem animação com movimento reduzido |
| **`ds-decision`** | Passo do diário: pergunta, investigação, decisão, trade-off. Mostra o papel com `.ds-role` (liderei, compartilhei, apoiei, recomendei) | — | Título por passo; `scroll-margin-top` para não ficar sob o menu |
| **`ds-thread`** + `reasoningThread()` | Fio do raciocínio. `mode: "scroll"` acende conforme a seção cruza o meio da tela (nunca sequestra o scroll); `mode: "entry"` acende uma vez na entrada | passado, ativo, futuro | `aria-current="step"`; vertical no desktop, horizontal no topo do mobile |
| **`ds-case-layout` / `ds-case-nav`** | Navegação lateral fixa (≥ 1024 px) ou barra no topo. É a **única** navegação do diário: o fio do raciocínio (4 passos clicáveis) | ativo por seção | `<nav aria-label>` |
| **`ds-compare`** | "Hipótese inicial vs. O que descobri" | — | Tabela real; abaixo de 640 px vira cartões com `data-label` |
| **`ds-artifact`** (`--live`) | Moldura de arquivo: caminho, selo "dados ilustrativos", legenda "o que este artefato prova", tela cheia | carregando, carregado; no mobile, imagem estática | O iframe só carrega ao chegar perto (`data-src`); `title` no iframe |
| **`ds-modal`** | Tela cheia com `<dialog>` | aberto, fechado | Foco preso nativo, Esc fecha, foco volta ao botão de origem |

### Gráficos (`assets/js/charts/`)

Regras comuns: o título diz a conclusão; toda figura tem fonte e, quando couber, o selo "dados ilustrativos"; rótulo direto no lugar de legenda; `role="img"` + `aria-label` com o achado + tabela oculta com os dados; tooltip em hover, foco e toque (toque fora e Esc fecham), nunca o único lugar do dado; desenho na largura real, redesenhado quando ela muda; desenha uma vez, quando 40% aparece; com movimento reduzido nasce desenhado. Números por `Intl.NumberFormat` no idioma.

| Função | Uso | Spec (resumo) | Variante estreita |
|---|---|---|---|
| `bigNumber` | Número com count-up e link | `value, prefix, suffix, decimals, compact, label, source, href` | grade de 2 colunas, 1 abaixo de 360 px |
| `goalBullet` | Resultado contra meta | `value, goal, max, unit, valueLabel` (o % acima da meta arredonda para baixo) | igual |
| `stackedProgress` | Parte de um total | `total, segments[{label, value, kind: focus\|partial\|out}]` | rótulos viram lista se não couberem ou abaixo de 480 px |
| `compareBars` / `rankedBars` | Medidas lado a lado, antes e depois, ranking | `items[{label, value, before?}], format, focus?` | rótulo sempre acima da barra |
| `evidenceStrip` | Unidades diferentes, sem eixo comum (nunca funil) | `items[{value, label, method, suffix, decimals, compact}]` | 2 colunas |
| `horizonRoadmap` | Agora / Próximo / Depois; a borda codifica a certeza | `horizons[{key, label, items}]` | 1 coluna |
| `sparkline` | Minigráfico do KPI | `values, area` | — (decorativo, `aria-hidden`) |
| `flowDiagram` | Fluxo de processo com raias opcionais | `lanes?, cols, nodes[{id, col, lane\|row, type, kicker, label, meta, focus}], edges[{from, to, label, kind: focus\|alt}]` | uma coluna; a raia entra no rótulo do nó; rótulos de seta giram se não couberem |
| `erDiagram` | Modelo de dados, pé-de-galinha | `cols, entities[{id, name, kind, desc, col, row, fields[{name, type, key}]}], relations[{from, to, card}]` | 2 colunas até 768 px, 1 abaixo de 640 px; ligações pela direita |
| `reasoningThread` | Fio do raciocínio | ver tabela de case | horizontal, só rótulos |
| `mountAll(root, lang, specs)` | Monta todo `[data-chart]` declarativo | spec num `<script type="application/json">` | — |

Tipos de nó do fluxo: `start`/`end` (pílula), `step`, `decision` (borda ouro + ◇), `system` (tracejado, sistema externo), `milestone` (preenchido). Cardinalidades do ER: `1` exatamente um, `01` zero ou um, `N` um ou muitos, `0N` zero ou muitos (ex.: `card: "0N:1"`). No ER, passar o mouse ou focar uma tabela destaca as relações dela.

### Dashboard e documento

| Componente | Propósito | Notas |
|---|---|---|
| `.ds-dash`, `.ds-dash__grid`, `.ds-panel` (`--span`) | Dashboard no tema navy, grade de 12 colunas | Selo obrigatório; título-conclusão; painéis viram 1 coluna abaixo de 640 px; tabela larga rola dentro do painel (`.ds-panel__scroll`) |
| `.ds-kpi` | Valor, variação (▲▼ + texto), minigráfico | A variação não depende só da cor |
| `.ds-filters` / `.ds-filter` | Filtros que funcionam de verdade | `aria-pressed`; 44 px no toque |
| `.ds-datatable` | Tabela de dados | Números à direita, em mono tabular |
| `.ds-cv` e peças `.ds-cv-*` | Currículo | Ordem do DOM = ordem de leitura do PDF; lateral só na tela; `--nophoto` para o EN; impressão A4 em uma coluna, margens 16–17 mm |

## Qualidade

**Validado em 2026-12-03:**
- **Contraste** (`node scripts/check-contrast.mjs`): 29 pares por tema nos 3 temas, todos passando (texto 4,5:1; contorno, foco, eixo, meta e as 5 cores de dados 3:1 sobre fundo e card). Separação em cinza: menor diferença de L* entre cores de dados = 7,2 (papel e rosé) e 7,9 (navy). A vitrine também mede o contraste ao vivo no tema escolhido.
- **Sem rolagem horizontal** a 1024, 800 e 375 px, inclusive com os gráficos em espanhol.
- **Teclado:** abas e etapas (← → Home End), modal (Esc e retorno do foco), realce do ER por foco.
- **Responsivo:** fluxo e ER viram uma coluna; rótulos de barra viram lista; tabela do dashboard rola no painel; cabeçalho do currículo empilha.

**Não verificado:** `prefers-reduced-motion` emulado no navegador (o código troca para o estado final, mas não foi visto ligado), leitor de tela real (NVDA/VoiceOver), Safari e Firefox, zoom de 200%, 360/1366/1440 px, Lighthouse, e a impressão do currículo em PDF.

## Pendências

- Revisar a paleta de dados e os tokens na vitrine (Fase 1 do brief).
- Prévia estática dos dashboards para o mobile (imagem) e reconstrução dos dashboards no DS (Fase 4).
- Ícones: só setas e símbolos tipográficos (→ ↗ ↓ ⤢ ✓ ◇). Se faltar, escolher um conjunto.
- Diagrama de banco real de algum case, se houver um que possa ser publicado.
- Atualizar `DESIGN.md` e `README.md` da raiz ao fim da v2 (Fase 6).

## Changelog

- **1.0.0 · 2026-12-03:** novo DS, escrito do zero para o portfólio v2: 3 temas por papéis semânticos, paleta de dados validada por script, tipografia com camada mono, 5 famílias de movimento, componentes de case, biblioteca própria de gráficos e diagramas (fluxo e ER), peças de dashboard e de currículo.

### Topo escuro

`data-hero-dark` numa seção com `data-theme="navy"` faz o menu fixo assumir o tema navy enquanto o topo está sob ele, e voltar ao tema da página depois (`ds.js`, `nav()`). Usado na home (com os 4 números de impacto dentro do topo), nos cases e nos dashboards. `--scrim` é o fundo atrás do modal.
