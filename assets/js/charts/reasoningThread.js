import { h, t, reduced, onVisible } from "./core.js";

/** Fio do raciocínio: problema → hipótese → decisão → resultado.
 *  spec: { steps: [{ key, label, text, target? }], orientation?: "v" | "h", mode?: "scroll" | "entry", label? }
 *  - mode "scroll": cada passo acende quando a seção `target` (#id) cruza o meio da tela.
 *    Ligado ao scroll, nunca sequestra o scroll.
 *  - mode "entry": acende passo a passo uma única vez, quando aparece (resumo do case).
 *  O passo ativo leva aria-current="step". Com movimento reduzido, nasce no estado final. */
export function reasoningThread(container, spec, lang = "pt") {
  const items = spec.steps.map((st, i) => {
    const body = [h("span", { class: "ds-thread__label", text: t(st.label, lang) }), h("span", { class: "ds-thread__text", text: t(st.text, lang) })];
    return h("li", { class: "ds-thread__step", style: { "--i": i } },
      h("span", { class: "ds-thread__dot", "aria-hidden": "true" }),
      st.target ? h("a", { href: st.target }, body) : h("div", {}, body));
  });
  const list = h("ol", { class: `ds-thread${spec.orientation === "h" ? " ds-thread--h" : ""}`, "aria-label": t(spec.label, lang) || undefined }, items);
  container.replaceChildren(list);

  const set = idx => items.forEach((li, i) => {
    li.classList.toggle("is-past", i < idx);
    li.classList.toggle("is-active", i === idx);
    if (i === idx) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
  });

  if ((spec.mode || "scroll") === "entry" || !spec.steps.some(st => st.target)) {
    const last = items.length - 1;
    if (reduced()) { set(last); return list; }
    set(-1);
    onVisible(list, () => {
      let i = 0;
      const tick = () => { set(i); if (i++ < last) setTimeout(tick, 420); };
      tick();
    });
    return list;
  }

  // passo ativo = a última seção cujo topo já passou de 45% da tela.
  // Calculado pela posição (e não por cruzamento), funciona também com saltos de âncora.
  const targets = spec.steps.map(st => st.target && document.querySelector(st.target));
  let raf = 0;
  const update = () => {
    raf = 0;
    if (!list.isConnected) return removeEventListener("scroll", onScroll);   // conteúdo remontado
    const line = innerHeight * 0.45;
    let idx = 0;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top < line) idx = i; });
    set(idx);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", onScroll, { passive: true });
  // estado inicial sem medir (topo da página = 1º passo), para não pintar a barra e mudá-la depois (CLS);
  // a medição real vai para o próximo quadro: medir logo após montar a página forçaria um layout síncrono
  set(0);
  onScroll();
  return list;
}
