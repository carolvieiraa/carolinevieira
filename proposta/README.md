# Proposta de novo portfólio (protótipo)

Protótipo em HTML/CSS construído só com o [Design System](../design-system/README.md). **Não altera o site atual**: fica nesta pasta, tem `noindex` e mostra uma faixa “Protótipo” no topo.

Abra `proposta/index.html` por um servidor local, ou em `/proposta/` depois de publicado. Funciona em `?lang=pt`, `en` e `es`.

## Posicionamento: Business, Data & Digital Products

A proposta foi reorientada para **dados e produto**, com menos peso em discovery e execução. A pergunta que a primeira tela precisa responder é: *“Por que essa profissional tem capacidade para trabalhar com produtos de dados?”*

| Seção | O que mudou | Por quê |
|---|---|---|
| Hero | Título “Transformo desafios de negócio em oportunidades digitais orientadas por *dados*”, subtítulo sobre estratégia, discovery, dados e tecnologia, 4 chips (Data Product Strategy, Product Discovery, Business Transformation, **SQL & Power BI**) e 3 números: R$ 480 mil, +60% e +270 mil pedidos | O valor aparece antes da lista de métodos |
| Sobre minha atuação | Parágrafo de posicionamento (“mais de 8 anos…”) e os fatos rápidos | Explica a trajetória e a proposta de valor |
| Projetos | Ordem: **Novo Nordisk → Pague Menos → JLL**. Cada case ganha uma linha de posicionamento (ex.: *Data Analytics & Business Intelligence*), os rótulos “A pergunta de negócio” e “Decisões e resultados”, e a linha “Dados e ferramentas” | Mostrar raciocínio de produto, dados e negócio, e não só entregáveis de design |
| Habilidades e ferramentas | 5 grupos (Gestão de Produto, Dados e Analytics, Estratégia de Negócio, Pesquisa, Entrega e Colaboração) e as ferramentas por categoria, com **SQL** e **Power BI** em destaque. Sem níveis (avançado/intermediário), porque não foram avaliados | Menos lista de métodos, mais grupos estratégicos |
| Experiência (nova) | As duas vagas com os trechos do currículo mais ligados a dados e produto, e a formação (MBA em Big Data, Data Analytics, Produtos Digitais) | Recrutadores esperam ver a trajetória |
| ~~Como penso~~ | **Removida** (o processo de imersão → métricas) | Era a seção mais ligada a discovery. Continua no site atual e em `i18n.js`, então dá para trazer de volta |
| Marcas, depoimentos, contato | Sem mudança | |

O texto da experiência vem de [cv-data.js](../assets/js/cv-data.js), a mesma fonte do currículo.

## O que PRECISA da sua confirmação antes de publicar

Estes pontos vieram do texto de posicionamento colado e **não estão comprovados no que já existia no site**. Não os publique sem conferir:

1. **SQL e Power BI em Novo Nordisk e Pague Menos.** Aparecem nos chips do hero, na linha “Dados e ferramentas” dos dois cases e na seção de ferramentas. O site e o currículo só falavam em “dashboards” e “analytics”.
2. **Lista de ferramentas** (RapidMiner, Jira, Mural, Microsoft Forms, Trello, Vtex, NMarket, Excel): veio do texto colado. Confirme cada uma e se quer mantê-las.
3. **“Mais de 8 anos de experiência”:** o currículo começa em março de 2017, então o cálculo fecha, mas confirme o texto.
4. **Competências de Roadmapping e Priorização:** estão sustentadas pelos cases (roadmap de ondas de priorização, roadmap estratégico no Pague Menos). **Requirements Definition** ficou de fora porque não há exemplo concreto.
5. **ALE: o 60% é crescimento ou participação?** O texto colado fala em “crescimento de 60% nos pedidos via canais digitais”. O currículo diz que os canais digitais respondem por “mais de 60% dos pedidos”. São afirmações diferentes. Por isso o 60% da ALE não aparece em lugar nenhum da proposta. Só a ALE de +270 mil pedidos entra, no hero.
6. **Títulos e textos novos** (“Onde negócio, dados e produto se encontram”, “Produto, dados e tecnologia”, “Trajetória profissional”, as linhas de posicionamento dos cases): são proposta de narrativa, a validar.

## Cases que ficaram de fora (faltam informações suas)

- **ALE Combustíveis** e **TCC (Big Data aplicado ao Marketing)**: o texto sugere esses dois cases, mas eu não tenho o seu papel, as decisões que você ajudou a orientar, nem os dados e as ferramentas de cada um. Sem isso o case seria inventado. Para cada um, preciso de: a pergunta de negócio, o seu papel, o que você fez com dados (e com quais ferramentas) e o resultado comprovado.
- **JLL** continua como o 3º case (Business Transformation). Se preferir, ele pode sair para reforçar só dados e produto.

## Conteúdo e arquivos

- **Reaproveitado:** [i18n.js](../assets/js/i18n.js) (cases, motions, depoimentos, contato) e [cv-data.js](../assets/js/cv-data.js) (experiência e formação).
- **Novo**, em [content.js](content.js), nos 3 idiomas: posicionamento, hero, sobre, habilidades, ferramentas e rótulos dos cases.
- A ordem dos cases está em `CASE_ORDER` no [app.js](app.js).

## Candidatos a entrar no Design System

Resolvidos localmente em [proposta.css](proposta.css) e só entram no DS se aprovados: navegação mobile, rodapé, mural de depoimentos e linha do tempo da experiência. O CSS do motion ([motion.css](motion.css)) é uma cópia do bloco de `assets/css/style.css`, para não mexer no site atual.

## Verificado em 2026-11-30

- Os 3 idiomas renderizam sem texto vazio e sem erros no console, com 6 itens no menu, 3 cases na ordem nova, 6 cards de habilidades, 2 vagas e 4 formações.
- A 390px não há rolagem horizontal.
- Conferido visualmente no desktop (PT) e no celular (EN).

**Não verificado:** a animação dos motions em tempo real, leitor de tela, Safari e Firefox.
