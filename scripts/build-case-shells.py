"""Gera as cascas HTML das páginas de case (cases/<slug>.html) e de dashboard
(dashboards/<slug>.html). Cada casca traz o <head> em PT (título, descrição,
hreflang, Open Graph), o menu e o rodapé; o conteúdo é montado por
assets/js/case.js ou assets/js/dashboard.js.
Uso: python scripts/build-case-shells.py  (rode de novo se mudar o modelo)."""
import posixpath
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://carolvieiraa.github.io/carolinevieira"

CASES = [
    ("digital-twin-shop", "Digital Twin Shop",
     "Digital Twin Shop: MVP de marketplace B2B em 2 meses — Caroline Vieira",
     "Product Management de um marketplace B2B americano de dados técnicos de engenharia: arquitetura modular, fluxo de RFQ e checkout via Stripe, MVP no ar em 2 meses."),
    ("pague-menos", "Pague Menos",
     "Pague Menos: estabilizar antes de redesenhar — Caroline Vieira",
     "Discovery do app de uma das maiores redes de farmácia do Brasil: 14 mil avaliações, 32 entrevistas e a decisão de estabilizar antes de lançar."),
    ("ai-sprint-sop", "AI Sprint · S&amp;OP",
     "AI Sprint de S&amp;OP: automatizar o motor de decisão — Caroline Vieira",
     "AI Design Sprint para uma indústria nacional de fertilizantes: discovery com 7 áreas e uma POC concluída com 17 de 53 user stories totalmente atendidas."),
    ("novo-nordisk", "Novo Nordisk",
     "Novo Nordisk: encontrar quem ainda não foi diagnosticado — Caroline Vieira",
     "Pesquisa e priorização geográfica para encontrar casos não diagnosticados de Hemofilia Adquirida: 5 diagnósticos confirmados contra uma meta de 3."),
]

DASHBOARDS = [
    ("pague-menos", "Pague Menos",
     "Dashboard · Pague Menos — Caroline Vieira",
     "Dashboard ilustrativo do discovery do app da Pague Menos: avaliações, temas, dores por área, oportunidades e roadmap."),
    ("novo-nordisk", "Novo Nordisk",
     "Dashboard · Novo Nordisk — Caroline Vieira",
     "Dashboard ilustrativo do discovery de Hemofilia Adquirida: pesquisa, diagnóstico, oportunidades e cenários de priorização nacional."),
    ("jll", "JLL",
     "JLL: Business Agility Transformation — Caroline Vieira",
     "Discovery de Business Agility em equipes da América Latina: framework de cinco perspectivas, metodologia, estudo de caso e priorização. Dashboard com dados ilustrativos."),
]

CASE_NAV = """          <li><a href="#resumo" data-ui="nav.summary">Resumo</a></li>
          <li><a href="#diario" data-ui="nav.diary">Diário</a></li>
          <li><a href="#artefatos" data-ui="nav.artifacts">Artefatos</a></li>"""
DASH_NAV = """          <li><a href="#dashboard" data-ui="nav.dash">Dashboard</a></li>
          <li><a data-link="case" href="#" data-ui="nav.case">Case</a></li>"""

TEMPLATE = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#F6F4F0">
  <link rel="alternate" hreflang="pt-BR" href="{base}/{folder}/{slug}.html?lang=pt">
  <link rel="alternate" hreflang="en" href="{base}/{folder}/{slug}.html?lang=en">
  <link rel="alternate" hreflang="es" href="{base}/{folder}/{slug}.html?lang=es">
  <link rel="alternate" hreflang="x-default" href="{base}/{folder}/{slug}.html">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:image" content="{base}/assets/img/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="../assets/img/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <!-- fontes sem bloquear a renderização: o texto nasce na reserva com métricas ajustadas (tokens.css) e troca sem pular -->
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"></noscript>
  <link rel="stylesheet" href="../design-system/tokens.css">
  <link rel="stylesheet" href="../design-system/components.css">
  <link rel="stylesheet" href="../design-system/motion.css">
  <link rel="stylesheet" href="../design-system/charts.css">
  <link rel="stylesheet" href="../design-system/diagrams.css">
  <link rel="stylesheet" href="../assets/css/site.css">
  <link rel="stylesheet" href="../assets/css/case.css">{css}
{preload}
  <script type="module">import {{ {mount} }} from "../assets/js/{module}.js"; {mount}("{slug}");</script>
</head>
<body class="ds" data-theme="paper">
  <a class="ds-skip" href="#conteudo" data-home="skip">Pular para o conteúdo</a>
  <div class="ds-progress" aria-hidden="true"></div>
  <div class="ds-cursor" aria-hidden="true"></div>

  <header class="ds-nav">
    <div class="ds-container ds-nav__inner">
      <a class="ds-nav__brand" data-link="home" href="../index.html" data-home-aria="nav.home" aria-label="Caroline Vieira, início">Caroline <em>Vieira</em></a>
      <div class="ds-nav__menu" id="menu">
        <ul class="ds-nav__links">
{nav}
          <li><a data-link="home" data-hash="#cases" href="../index.html#cases" data-ui="nav.cases">Cases</a></li>
          <li aria-hidden="true" class="nav-ind"><span class="ds-nav__indicator"></span></li>
        </ul>
        <div class="ds-nav__actions">
          <div class="ds-segmented" role="group" aria-label="Idioma" data-home-aria="nav.lang" data-lang-switch>
            <button type="button" value="pt" aria-pressed="true" lang="pt-BR">PT</button>
            <button type="button" value="en" aria-pressed="false" lang="en">EN</button>
            <button type="button" value="es" aria-pressed="false" lang="es">ES</button>
          </div>
          <a class="ds-btn ds-btn--sm" data-link="cv" href="../cv.html?lang=pt"><span data-home="nav.cv">CV</span> <span class="ds-btn__icon ds-btn__icon--down" aria-hidden="true">↓</span></a>
        </div>
      </div>
      <button class="ds-btn ds-btn--ghost ds-nav__toggle" type="button" aria-expanded="false" aria-controls="menu">
        <span class="ds-burger" aria-hidden="true"></span><span data-home="nav.menu">Menu</span>
      </button>
    </div>
  </header>

  <main id="conteudo">
    <section class="case-hero"><div class="ds-container"><h1 class="case-title">{name}</h1><noscript><p>{noscript} para mostrar o conteúdo. <a href="../index.html">Voltar ao início</a>.</p></noscript></div></section>
  </main>

  <footer class="ds-footer">
    <div class="ds-container">
      <div class="ds-footer__grid">
        <div class="ds-stack">
          <svg class="ds-monogram" viewBox="0 0 32 32" aria-hidden="true"><text x="2" y="24" font-family="Instrument Serif, serif" font-size="26" fill="currentColor">c</text><text x="13" y="24" font-family="Instrument Serif, serif" font-style="italic" font-size="26" fill="currentColor">V</text></svg>
          <p class="ds-footer__sign" data-home="about.sign" data-home-html>Entender antes de <em>transformar</em>.</p>
        </div>
        <div class="ds-stack footer-col">
          <span class="ds-mono" data-home="footer.contact">Contato</span>
          <a class="ds-link" href="https://www.linkedin.com/in/carolineevieiraaa/" target="_blank" rel="noopener">LinkedIn</a>
          <a class="ds-link" href="mailto:ana-vieira@live.com">E-mail</a>
          <a class="ds-link" data-link="cv" href="../cv.html?lang=pt" data-home="nav.cv">CV</a>
        </div>
        <div class="ds-stack footer-col">
          <span class="ds-mono" data-home="footer.langs">Idiomas</span>
          <div class="footer-langs" data-lang-switch>
            <button type="button" class="ds-link" value="pt" lang="pt-BR" aria-pressed="true">Português</button>
            <button type="button" class="ds-link" value="en" lang="en" aria-pressed="false">English</button>
            <button type="button" class="ds-link" value="es" lang="es" aria-pressed="false">Español</button>
          </div>
        </div>
      </div>
      <div class="ds-footer__line">
        <span class="ds-mono" data-home="footer.line">Product Manager · Discovery · Dados · IA aplicada a produto</span>
        <a class="ds-mono footer-top" href="#topo"><span data-home="footer.top">Voltar ao topo</span> ↑</a>
      </div>
    </div>
  </footer>

  <dialog class="ds-modal" id="modal" aria-labelledby="modal-title" data-theme="navy">
    <div class="ds-modal__bar">
      <span class="ds-artifact__path" id="modal-title" data-modal-title>artefato</span>
      <div class="ds-row"><button class="ds-btn ds-btn--secondary ds-btn--sm" type="button" data-modal-close><span data-ui="close">Fechar</span> <span aria-hidden="true">✕</span></button></div>
    </div>
    <div class="ds-modal__body"><iframe title="Artefato em tela cheia"></iframe></div>
  </dialog>
</body>
</html>
"""

IMPORT = re.compile(r"""(?:import|export)[^"';]*?from\s*["'](\.[^"']+)["']""")

def graph(entry, seen=None):
    """Módulos que `entry` importa estaticamente (recursivo), em ordem de descoberta."""
    seen = seen if seen is not None else []
    if entry in seen:
        return seen
    seen.append(entry)
    for rel in IMPORT.findall((ROOT / entry).read_text(encoding="utf-8")):
        graph(posixpath.normpath(posixpath.join(posixpath.dirname(entry), rel)), seen)
    return seen

def preload(module, data):
    """modulepreload do grafo inteiro (inclusive os dados do case, que entram por import dinâmico):
    o navegador busca tudo em paralelo em vez de descobrir nível a nível."""
    mods = graph(f"assets/js/{module}.js") + graph(data)
    return "\n".join(f'  <link rel="modulepreload" href="../{m}">' for m in dict.fromkeys(mods))

def write(folder, slug, name, title, desc, **kw):
    kw["preload"] = preload(kw["module"], f"assets/js/{folder}/{slug}.js")
    out = ROOT / folder / f"{slug}.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(TEMPLATE.format(folder=folder, slug=slug, name=name, title=title, desc=desc, base=BASE, **kw), encoding="utf-8")
    print("ok", out.relative_to(ROOT))

for slug, name, title, desc in CASES:
    write("cases", slug, name, title, desc, css="", mount="mountCase", module="case", nav=CASE_NAV,
          noscript="Este case precisa de JavaScript")

DASH_CSS = """
  <link rel="stylesheet" href="../design-system/dashboard.css">
  <link rel="stylesheet" href="../assets/css/dashboard-page.css">"""
for slug, name, title, desc in DASHBOARDS:
    write("dashboards", slug, name, title, desc, css=DASH_CSS, mount="mountDashboard", module="dashboard", nav=DASH_NAV,
          noscript="Este dashboard precisa de JavaScript")
