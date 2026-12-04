---
tipo: refinamento
phase: 02_discovery
deliverable: Intenção e rationale de design
owner: Caroline Vieira
status: em revisão
fonte: "brief do portfólio v2 (PORTFOLIO-V2-BRIEF.md, fora do repositório), decisões da Caroline nas sessões de construção da v2 (dez/2026) e o DESIGN.md v1.0, arquivado em _archive/site-v1/DESIGN.md"
related_issues:
processo:
  agente: claude-code
  skills: [dojo-framework:design-md-generator]
  fontes_lidas: [PORTFOLIO-V2-BRIEF.md, DESIGN.md v1.0, design-system/README.md, design-system/tokens.css, index.html, cases/*.html, dashboards/*.html, cv.html, assets/js/*.js]
  gerado_em: 2026-12-04
version: 2.0
last_review: 2026-12-04
---
# DESIGN.md — Portfólio de Caroline Vieira (v2)

Este documento registra a intenção, os princípios e o rationale de design do portfólio. Os valores ficam no código: cores, fontes, espaços e movimento em [tokens.css](design-system/tokens.css), e componentes e contratos no [README do Design System](design-system/README.md). Aqui fica o porquê.

A v2 é um portfólio novo, não uma reforma da v1. Do site anterior vieram só o conteúdo e os arquivos, e ele está guardado inteiro em [_archive/site-v1/](_archive/site-v1/), com o DESIGN.md v1.0.

## Contexto e intenção

**Escopo:** a home ([index.html](index.html)), as 4 páginas de case ([cases/](cases/)), os 3 dashboards ([dashboards/](dashboards/)) e o currículo ([cv.html](cv.html) e os PDFs em [cv/](cv/)), de 360 a 1440 px, em português, inglês e espanhol.
**Posicionamento:** Product Manager · AI & Data, com Product Discovery & Strategy como competência central e Business Design, UX Research e Analytics como diferencial. O público são recrutadores e gestores de produto, no Brasil e em vagas remotas de fora.
**Situação de uso:** a pessoa escaneia em segundos e só aprofunda se o raciocínio convencer.
**Experiência desejada:** minimalista e tecnológica, com movimento, gráficos e dashboards, mas sem poluição visual. Quem lê um case quer entender **como o problema foi resolvido**: os números confirmam, mas não são o protagonista.

## Princípios e rationale

### Raciocínio em primeiro plano: o case em 3 camadas

**Escolha:** cada case tem um resumo de 30 segundos (problema, pergunta, decisão-chave, resultado), um diário de decisões de 5 minutos (contexto e papel → hipóteses → investigação → achados → decisões e trade-offs → resultado e fonte → o que eu faria diferente) e os artefatos. O fio do raciocínio (`ds-thread`) acompanha o diário e acende conforme a leitura avança.
**Por quê:** recrutadores de produto avaliam o raciocínio, e o formato deixa cada um parar na camada que precisa. Os motions de 26 s da v1 obrigavam a esperar, não deixavam escanear e não eram lidos por buscador nem por leitor de tela.
**Consequências e limites:** os motions saíram (o `motion.js` está no arquivo da v1). Métodos aparecem como meio, em tags mono, nunca como protagonistas. Cada case diz o que foi liderado, compartilhado, apoiado ou só recomendado.
**Fonte e validação:** brief, seções 1, 6.4 e 9; aprovado pela Caroline no plano da v2.

### Humano no título, técnico no detalhe

**Escolha:** Instrument Serif nos títulos (a voz), Inter Tight no texto e na interface, JetBrains Mono em tags, métodos, datas e números (a camada técnica). O itálico da serifada continua marcando a palavra que carrega a ideia.
**Por quê:** o contraste entre as três vozes espelha o posicionamento: dados e produto com sensibilidade humana. A mono é nova na v2 e dá aos dados uma voz própria.
**Consequências e limites:** a ênfase em itálico é uma por frase. Enquanto as fontes carregam, o texto aparece numa fonte do sistema com métricas ajustadas às finais (`size-adjust`), então a troca não desloca nada.
**Fonte e validação:** brief, seção 5.1; Instrument Serif é o padrão da decisão 6, ainda aberta.

### A cor forte é dos dados

**Escolha:** a interface é contida: papel claro como base, navy para títulos e para o território dos dados, rosé em superfícies suaves e ouro **sólido** como acento. A cor intensa fica nos gráficos e dashboards, numa paleta categórica de 5 cores.
**Por quê:** com a interface quieta, o olho vai para o que importa. A marca evolui sem trocar: o monograma, o navy e o rosé do manual de 2024 ficam, e o ouro deixa de ser degradê.
**Consequências e limites:** o contraste de toda cor é validado por script ([check-contrast.mjs](scripts/check-contrast.mjs)): 4,5:1 no texto, 3:1 em contornos e marcas de gráfico, e as 5 cores de dados se distinguem também em escala de cinza. A cor nunca carrega sozinha um significado: os gráficos usam rótulos diretos. Os temas (`paper`, `navy`, `rose`) são trocáveis por token.
**Fonte e validação:** brief, seções 5.2 e 5.3; papel claro é o padrão da decisão 5, ainda aberta.

### Movimento com função

**Escolha:** todo movimento pertence a uma de 5 famílias (orientação, revelação, dados, narrativa e feedback), e só um elemento é protagonista por vez. A revelação acontece uma vez só. Os gráficos se desenham quando aparecem e os big numbers contam até o valor, que já existe no HTML.
**Por quê:** a Caroline quer muito movimento, sem poluição. A regra que concilia os dois é que cada movimento orienta, revela, explica um dado ou responde a uma ação. Nunca decora.
**Consequências e limites:** nada se move enquanto a pessoa lê. A exceção é o carrossel de logos, que pausa em hover, foco e movimento reduzido. Não há scroll-jacking. Cursor, botões magnéticos e tilt da foto só existem em ponteiro fino. Com `prefers-reduced-motion`, tudo nasce no estado final: gráficos desenhados, números finais, nenhum conteúdo escondido. Isso é testado.
**Fonte e validação:** brief, seção 6. Resolve a decisão que o DESIGN.md v1.0 deixou aberta sobre movimento.

### Nada parece clicável se não for

**Escolha:** só mostra sinal de interação (hover, ícone, cursor ampliado) o que realmente faz algo. Todo elemento interativo tem hover, foco visível e estado pressionado, e funciona só com teclado: menu, abas, etapas, slider e modal.
**Por quê:** é a regra herdada da v1, nascida do feedback em que a Camila tentou fechar um "X" que não fechava. Um sinal sem ação frustra.
**Consequências e limites:** em telas de toque (`pointer: coarse`), todo controle da interface tem pelo menos 44 × 44 px; com mouse, os tamanhos compactos continuam. As exceções são os links dentro de parágrafo e as barras dos gráficos, cuja altura é o próprio dado: o que o toque nelas mostra também está na tabela de dados de cada gráfico. Nada depende de hover para funcionar ou aparecer.
**Fonte e validação:** DESIGN.md v1.0 e brief, seções 5.1 e 7.

### O nome é a marca

**Escolha:** o menu não tem logotipo. A assinatura é "Caroline" em sans e "Vieira" em serifada itálica. O descritor passa a ser "Product Manager · AI & Data" ("IA e Dados" em PT). O monograma fica no favicon.
**Por quê:** a regra da v1 continua valendo. O descritor muda com o reposicionamento. "Business & Service Designer" aparece só como o cargo formal na Performa_IT, no currículo.
**Fonte e validação:** DESIGN.md v1.0 e brief, seções 5.2 e 13.

### Paridade entre os três idiomas

**Escolha:** todo conteúdo existe em PT, EN e ES, inclusive os cases, os dashboards (que na v1 eram só em PT) e os 3 PDFs do currículo. Trocar de idioma não recarrega a página nem perde a posição de leitura.
**Por quê:** o mercado-alvo inclui vagas internacionais, e uma peça "só em português" quebra a experiência de quem lê em EN ou ES.
**Consequências e limites:** o PT é a fonte, e o EN e o ES são traduções que precisam da revisão da Caroline. O ES, mais longo, foi testado contra overflow em todas as larguras.
**Fonte e validação:** DESIGN.md v1.0 e brief, seção 10.

### Números confiáveis

**Escolha:** os números do site são os oficiais e, na dúvida, arredondados para baixo. Os dashboards são ilustrativos e dizem isso num selo sempre visível. Dado que falta aparece como **[PENDENTE: …]**, em destaque, em vez de ser inventado.
**Por quê:** a credibilidade é o principal ativo de um portfólio de produto. Projeção não aparece como resultado medido, e POC concluída não aparece como implantação.
**Consequências e limites:** os números do site, dos cases, dos gráficos e do currículo precisam bater entre si. Os dashboards vieram dos protótipos do Netlify e não batem com os cases; por isso o selo. A lista do que falta está em [PENDENCIAS.md](PENDENCIAS.md). Nomes de pessoas e detalhes confidenciais de clientes ficam de fora, e a Galvani aparece como "indústria nacional de fertilizantes".
**Fonte e validação:** DESIGN.md v1.0 e brief, seção 13.

### O dashboard entra no case

**Escolha:** os 3 dashboards foram refeitos no Design System, com dados nos 3 idiomas. Cada um tem página própria e aparece dentro do case numa moldura navy, com prévia viva e tela cheia em modal. No celular, o case mostra um cartão que leva à página do dashboard, em vez do iframe.
**Por quê:** o dashboard é a prova do trabalho com dados e precisa estar onde o raciocínio é contado, sem tirar a pessoa do site. Um iframe de dashboard numa tela de 360 px não é legível.
**Consequências e limites:** a página aceita `?embed=1`, que mostra só o painel, para o iframe e o modal. Esc fecha o modal mesmo com o foco dentro do dashboard embutido. Os mapas do Novo Nordisk continuam sendo os originais do folium (ver limitações).
**Fonte e validação:** brief, seção 8.4; a Caroline pediu para refazer os dashboards na nova identidade.

### Navegação que respeita o conteúdo

**Escolha:** ao navegar pelo menu, o título da seção para logo abaixo da barra fixa. Abaixo de 768 px, o menu vira hambúrguer com foco preso, Esc para fechar e o seletor de idioma dentro dele. Nos cases, a navegação lateral vira barra de progresso no topo.
**Fonte e validação:** DESIGN.md v1.0 e brief, seção 10.

### Currículo legível por gente e por ATS

**Escolha:** uma página do site, nos 3 idiomas, e um PDF de verdade por idioma, gerado a partir dela. A4, 1 página, texto selecionável e fontes embutidas. A ordem de leitura é cabeçalho → resumo → experiência → formação → competências e ferramentas → idiomas e certificações. Navy e um acento ouro, que funcionam também em preto e branco.
**Por quê:** recrutadores esperam um arquivo, e os sistemas de triagem leem a ordem do texto, não o layout. A coluna lateral existe só no desenho: o DOM segue a ordem do ATS.
**Consequências e limites:** a versão EN sai sem foto, a norma nos processos dos EUA e do Reino Unido; PT e ES saem com foto. Os valores em reais continuam em BRL no EN, com contexto ("BRL 480k in losses"). Sempre que [cv-data.js](assets/js/cv-data.js) mudar, os PDFs são regerados e commitados (ver [README](README.md)).
**Fonte e validação:** brief, seção 11; a foto é a decisão 7.

### Acessível e leve, medido e não presumido

**Escolha:** WCAG 2.2 AA e desempenho no celular são critérios de entrega, verificados por script em todas as páginas, nos 3 idiomas e em 6 larguras.
**Por quê:** a pessoa que avalia o portfólio pode estar no celular, no 4G ou usando teclado ou leitor de tela, e um portfólio de produto que falha nisso se contradiz.
**Consequências e limites:** o site não tem framework, nem build, nem biblioteca de gráficos (são SVGs em JS próprio). Os módulos são pré-carregados (`modulepreload`) e as fontes não bloqueiam a renderização. Enquanto o JS monta a página, o espaço do conteúdo fica reservado, para o rodapé não pular. Os resultados de 2026-12-04 estão abaixo.
**Fonte e validação:** brief, seções 2 e 12.

## Aplicação e restrições

- Escreva primeiro em PT e depois traduza. Nenhum número, nome ou data inventado: use [PENDENTE].
- Valores visuais só em [tokens.css](design-system/tokens.css), e o contraste é validado depois de cada mudança de cor.
- Um protagonista por tela; todo movimento tem uma família e uma função.
- Antes de entregar uma mudança, rode `npm run audit` (WCAG e overflow) e, se mexeu no currículo, `npm run cv:pdf`.

## Verificação (2026-12-04)

| Critério do brief | Resultado |
|---|---|
| Overflow horizontal, de 360 a 1440 px, 9 páginas × 3 idiomas | Nenhum |
| WCAG 2.2 AA (axe-core) em 390 e 1366 px, 9 páginas × 3 idiomas | Nenhuma violação |
| Teclado: menu, abas, slider, modal (Esc e retorno do foco) | Funcionam; corrigidos o slider (pulava dois slides) e o Esc dentro do dashboard embutido |
| Movimento reduzido | Nada animando, números finais, nenhum conteúdo escondido |
| Alvos de toque de 44 px no celular | Todos os controles; exceções: links em parágrafo e barras de gráfico |
| Lighthouse mobile, Acessibilidade | 100 em todas as páginas medidas |
| Lighthouse mobile, Performance (mediana de 3) | 87 a 99; Novo Nordisk em 87, as demais acima de 90 |
| LCP abaixo de 2,5 s em 4G | Home e currículo abaixo de 2 s. Nos cases, o Lighthouse simula cerca de 3,0 s; medido no Chrome com o mesmo estrangulamento (CPU 4×, 1,6 Mbps, 150 ms), fica entre 1,7 e 2,0 s |
| PDFs do currículo | 3 arquivos, 1 página cada, fontes embutidas |

## Referências

| Fonte | O que consultar |
|---|---|
| [design-system/README.md](design-system/README.md) | Componentes, contratos e como usar o DS |
| [tokens.css](design-system/tokens.css) | Valores: cor, tipografia, espaço, forma, movimento |
| [i18n.js](assets/js/i18n.js), [cases/](assets/js/cases/), [dashboards/](assets/js/dashboards/), [cv-data.js](assets/js/cv-data.js) | Textos e dados nos 3 idiomas |
| [PENDENCIAS.md](PENDENCIAS.md) | Dados e decisões que faltam |
| [README.md](README.md) | Estrutura do projeto, como editar e as ferramentas locais |
| [_archive/site-v1/DESIGN.md](_archive/site-v1/DESIGN.md) | Rationale da v1 |

## Limitações e decisões abertas

- **Decisões da seção 14 do brief** (big numbers, base visual, fonte de títulos e as demais) estão implementadas com o padrão indicado e listadas em [PENDENCIAS.md](PENDENCIAS.md). Quem decide: Caroline.
- **Mapas do Novo Nordisk:** são os HTMLs originais do folium e carregam Leaflet, jQuery e Bootstrap de CDNs, a única exceção à regra "só Google Fonts na rede". Refazê-los no DS tiraria a dependência. Quem decide: Caroline.
- **LCP dos cases no Lighthouse:** o maior texto do case é montado por JS, então a simulação do Lighthouse fica perto de 3 s. Pré-renderizar o resumo na casca HTML resolveria, ao custo de uma etapa de geração a mais.
- **Traduções EN e ES** aguardam a revisão da Caroline.

## Histórico

- 2026-12-04 — versão 2.0, para o portfólio v2 (Product Manager · AI & Data), a partir do brief da v2. Substitui a v1.0, que está em [_archive/site-v1/DESIGN.md](_archive/site-v1/DESIGN.md). Em revisão pela Caroline.
- 2026-10-29 — versão 1.0, a partir da sessão de revisão do portfólio v1 e do feedback da Camila Falabella. Validada por Caroline.
