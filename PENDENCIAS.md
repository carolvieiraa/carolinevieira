# Pendências do portfólio v2

Dados e decisões que só a Caroline pode dar. No site, cada item aparece como **[PENDENTE: …]** (EN: [PENDING: …], ES: [PENDIENTE: …]), em destaque, para não passar despercebido. Nada foi inventado para preencher essas lacunas.

Lista levantada nas páginas renderizadas em PT em 2026-12-04. Para conferir de novo, procure por `ds-pending` na página ou por `PENDENTE` em `assets/js/`.

## Decisões (seção 14 do brief)

| # | Decisão | O que está no ar até ela decidir |
|---|---|---|
| 1 | Big number do Novo Nordisk: "+60% acima da meta nacional de **vendas**", mas o case fala em 5 diagnósticos contra meta de 3. A meta era de vendas ou de diagnósticos? | Rótulo atual com [PENDENTE] |
| 2 | Big number de R$ 480 mil: "riscos financeiros identificados" (site antigo) ou "perdas com causa raiz identificada" (case)? | Rótulo do case, com [PENDENTE] |
| 3 | Os +18% de conversão e +27% de retenção do Pague Menos entram nos big numbers? Ale e "R$ 33 mil" continuam? | Os 5 números atuais; o componente aceita de 4 a 6 |
| 4 | Galvani aparece pelo nome? | Anonimizado: "indústria nacional de fertilizantes", URL `ai-sprint-sop` |
| 5 | Base visual: papel claro ou o preto do site antigo? | Papel claro (temas trocáveis por tokens) |
| 6 | Fonte dos títulos | Instrument Serif |
| 7 | Foto no currículo EN | Sem foto no EN; com foto no PT e no ES |
| 8 | Página `artefatos.html` | Não criada |
| 9 | Furacão Distribuidora em outros projetos | Fora |
| 10 | Design Thinking (Alura) no currículo: o brief pede para avaliar | Mantido |

## Dados que faltam

### Home (`index.html`, textos em `assets/js/i18n.js`)
- Logo do Digital Twin Shop (arquivo a enviar).
- Rótulos dos big numbers de R$ 480 mil e +60% (decisões 1 e 2).
- Pergunta-chave do Digital Twin Shop e do AI Sprint S&OP no índice de cases.
- Descrição do projeto da Ale (outros projetos).

### Case Digital Twin Shop (`assets/js/cases/digital-twin-shop.js`)
- Pergunta-chave (resumo).
- Período do projeto.
- Hipótese inicial e hipótese que orientou o MVP.
- O que o benchmark revelou (principais achados).
- Do que se abriu mão ao validar com dados simulados.
- O que eu faria diferente.

### Case Pague Menos (`assets/js/cases/pague-menos.js`)
- Fonte e contexto da medição de +18% de conversão e +27% de retenção.
- Do que se abriu mão ao estabilizar primeiro.
- O que eu faria diferente.

### Case AI Sprint S&OP (`assets/js/cases/ai-sprint-sop.js`)
- Pergunta-chave (resumo).
- O que o discovery revelou (achados que puderem ser publicados).
- Resultado medido contra o critério de "2–3 dias para minutos".
- O que eu faria diferente.
- Artefatos do discovery que puderem ser publicados, sem dados confidenciais.

### Case Novo Nordisk (`assets/js/cases/novo-nordisk.js`)
- Cenário de priorização geográfica escolhido (aparece no resumo e no diário).
- O que ficou para as ondas seguintes.
- O que eu faria diferente.

### Currículo (`assets/js/cv-data.js`) — depois de preencher, rode `npm run cv:pdf`
- Número de AI Design Sprints / clientes na Performa_IT (`[PENDENTE: N]`).
- Período do Digital Twin Shop.

## Para revisar

- **Traduções EN e ES** de todo o site, dos cases, dos dashboards e do currículo: foram traduzidas do PT e precisam da sua leitura.
- **Dashboards:** os números são ilustrativos (vieram dos dashboards do Netlify) e não batem com os números dos cases. Cada dashboard diz isso no selo "dados ilustrativos" e aponta os números oficiais.
- **Itens do currículo antigo que saíram** (Apêndice C do brief): o workshop com C-level, o Furacão, "ALE >60%", "dashboard adotado", as linhas de projeto com 66% e R$ 33 mil, e "Aberta a oportunidades internacionais". O "R$ 33 mil" continua nos big numbers da home (decisão 3).
- **Mapas do Novo Nordisk** (`mapa_cenario1-4.html`): são os arquivos originais do folium e carregam Leaflet, jQuery e Bootstrap de CDNs. É a única exceção à regra "só Google Fonts na rede", e a origem do único aviso no console do case. Refazer os mapas no Design System tiraria essa dependência.
