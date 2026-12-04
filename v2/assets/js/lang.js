/* Idioma compartilhado por home e cases: ?lang= → última escolha → navegador → PT.
   A troca acontece sem recarregar, mantém a posição de leitura e atualiza a URL. */
export const LANGS = ["pt", "en", "es"];
export const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
export const OG_LOCALE = { pt: "pt_BR", en: "en_US", es: "es_ES" };

const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem storage */ } },
};

export function initialLang() {
  const p = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(p)) return p;
  const saved = store.get("lang");
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : "pt";
}

export function persistLang(lang) {
  store.set("lang", lang);
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
}

/** Troca o idioma mantendo a leitura no mesmo ponto: guarda o bloco mais interno
 *  que está logo abaixo do menu fixo (pelo id, porque o conteúdo pode ser remontado)
 *  e a distância dele até o topo; remonta; devolve o scroll. */
export function keepReading(selector, rerender) {
  const LINE = 140;
  const cands = [...document.querySelectorAll(selector)].filter(el => el.id && el.getBoundingClientRect().bottom > LINE);
  const anchor = cands.filter(el => el.getBoundingClientRect().top <= LINE).pop() || cands[0];
  const id = anchor?.id, offset = anchor ? anchor.getBoundingClientRect().top : 0;
  rerender();
  const again = id && document.getElementById(id);
  if (again) scrollTo({ top: scrollY + again.getBoundingClientRect().top - offset, behavior: "instant" });
}

/** Liga todos os seletores [data-lang-switch] (delegação: sobrevive a remontagens). */
export function onLangSwitch(handler) {
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang-switch] button");
    if (b && LANGS.includes(b.value)) handler(b.value);
  });
}
