/* Atalhos para escrever o conteúdo dos cases nos 3 idiomas.
   L(pt, en, es): texto traduzido (PT é a fonte; EN e ES a revisar).
   P(pt, en, es): dado que falta. Aparece na página como [PENDENTE: ...]. */
export const L = (pt, en, es) => ({ pt, en, es });
export const P = (pt, en, es) => ({ pending: { pt, en, es } });

export const SRC_PENDING = P("fonte e contexto da medição", "measurement source and context", "fuente y contexto de la medición");
export const DIFF_PENDING = P("o que eu faria diferente", "what I would do differently", "qué haría diferente");
