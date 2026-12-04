import { h, t, fmt, reduced, onVisible } from "./core.js";

/** Big number com count-up. O valor final já nasce no HTML (leitor de tela e sem JS).
 *  spec: { value, decimals?, prefix?, suffix?, compact?, label, source, href?, animate? }
 *  animate: false mostra o valor final direto (ex.: ao trocar de idioma, para não contar de novo).
 *  Com href, o número inteiro vira link para o case de origem. */
export function bigNumber(container, spec, lang = "pt") {
  const opts = {
    prefix: t(spec.prefix, lang), suffix: "", sign: spec.sign,
    minimumFractionDigits: spec.decimals || 0, maximumFractionDigits: spec.decimals || 0,
    ...(spec.compact ? { notation: "compact", compactDisplay: "short" } : {}),
  };
  const final = fmt(spec.value, lang, opts);
  const suffix = t(spec.suffix, lang);
  const shown = h("span", { "aria-hidden": "true", text: final });
  const value = h("span", { class: "ds-stat__value" }, shown, suffix && h("small", { "aria-hidden": "true", text: suffix }),
    h("span", { class: "ds-sr", text: `${final}${suffix}` }));
  const node = h(spec.href ? "a" : "div", { class: "ds-stat", href: spec.href },
    value,
    h("span", { class: "ds-stat__label", text: t(spec.label, lang) }),
    spec.source && h("span", { class: "ds-stat__source", text: t(spec.source, lang) }));
  container.replaceChildren(node);

  if (!reduced() && spec.animate !== false) {
    shown.textContent = fmt(0, lang, opts);
    onVisible(node, () => {
      const dur = parseFloat(getComputedStyle(node).getPropertyValue("--dur-data")) || 1100;
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        shown.textContent = p < 1 ? fmt(spec.value * e, lang, opts) : final;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  return node;
}
