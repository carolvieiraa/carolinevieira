# Proposta de novo portfólio (protótipo)

Protótipo em HTML/CSS construído só com o [Design System](../design-system/README.md). **Não altera o site atual**: fica nesta pasta, tem `noindex` e mostra uma faixa “Protótipo” no topo.

Abra `proposta/index.html` por um servidor local (veja o README da raiz), ou em `/proposta/` depois de publicado. Funciona em `?lang=pt`, `en` e `es`.

## O que muda em relação ao site atual

| Seção | Site atual | Proposta | Por quê |
|---|---|---|---|
| Hero | O nome gigante abre a página | Abre com a proposta de valor (“Transformo problemas complexos em *decisões de negócio*”), seguida de 3 números | Quem recruta decide em segundos: primeiro o que você resolve, depois a prova. O nome continua sendo a marca, no menu |
| Em 30 segundos | — | Cartão em areia: experiência, setores, idiomas, base e o botão para o currículo | Leitura rápida para recrutador e cliente internacional |
| Marcas | Carrossel animado | Grade estática | Coerente com “nada parece clicável se não for” |
| Cases | Três cases empilhados, longos | Seletor de cases (abas) com motion + “A pergunta → O que mudou” + números + como | Um case por vez, comparável e mais curto de rolar |
| Processo | Etapas interativas | Igual, com os componentes do DS | Já funcionava |
| Capacidades | Cards que revelavam conteúdo | Todo o conteúdo visível | Feedback da Camila (já aplicado no site atual) |
| Depoimentos | Carrossel horizontal | Mural com os 5 depoimentos visíveis | Prova social de uma vez, sem esconder ninguém atrás de setas |
| Contato | Botões e links | Formulário (abre o app de e-mail com a mensagem pronta) + links diretos | Diminui o atrito de começar uma conversa. Não precisa de servidor no GitHub Pages |

## Conteúdo

- **Reaproveitado** de [i18n.js](../assets/js/i18n.js), a mesma fonte do site atual: cases, motions, processo, capacidades, depoimentos e textos de contato.
- **Novo**, em [content.js](content.js) nos 3 idiomas: título e subtítulo do hero, “Em 30 segundos”, rótulos dos cases e o formulário. **A validar por Caroline.**
- Os fatos do “Em 30 segundos” vêm do currículo ([cv-data.js](../assets/js/cv-data.js)).

## Candidatos a entrar no Design System

Foram resolvidos localmente em [proposta.css](proposta.css) e só entram no DS se aprovados:
- **navegação mobile** (botão Menu/Fechar, painel em tela cheia, Esc fecha);
- **rodapé**;
- **mural de depoimentos** (colunas).

O CSS do motion ([motion.css](motion.css)) é uma cópia do bloco de `assets/css/style.css`, para não mexer no site atual. Se a proposta for adotada, ele passa a ser um arquivo compartilhado.

## Verificado em 2026-10-29

- Os 3 idiomas renderizam sem texto vazio e sem erros no console.
- A 390px não há rolagem horizontal, e o menu mobile abre e fecha (inclusive com Esc).
- A troca de case funciona pelo teclado (← →) e o motion troca junto.
- O formulário valida: com campos vazios, aparece o erro e o foco vai para o primeiro campo; com e-mail inválido, aparece a mensagem específica (`aria-invalid` + `aria-describedby`).

**Não verificado:** a animação dos motions rodando em tempo real (o painel do navegador estava oculto), leitor de tela, Safari e Firefox.
