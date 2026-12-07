/* Case 01 · Digital Twin Shop. Fonte: brief (Apêndice B, Apêndice C).
   Sem métricas de adoção: a Caroline saiu antes da medição. EN e ES: tradução a revisar. */
import { L } from "./_text.js";

const SRC = L("Case Digital Twin Shop", "Digital Twin Shop case", "Caso Digital Twin Shop");

export default {
  slug: "digital-twin-shop",
  n: "01",
  name: "Digital Twin Shop",
  sector: L("Marketplace B2B · EUA", "B2B marketplace · USA", "Marketplace B2B · EE. UU."),
  tags: ["Product management", "MVP", L("Marketplace B2B", "B2B marketplace", "Marketplace B2B")],
  meta: {
    title: L("Digital Twin Shop: MVP de marketplace B2B em 2 meses — Caroline Vieira", "Digital Twin Shop: a B2B marketplace MVP in 2 months — Caroline Vieira", "Digital Twin Shop: MVP de marketplace B2B en 2 meses — Caroline Vieira"),
    description: L(
      "Product Management de um marketplace B2B americano de dados técnicos de engenharia: arquitetura modular, fluxo de RFQ e checkout via Stripe, MVP no ar em 2 meses.",
      "Product management for a US B2B marketplace of engineering technical data: modular architecture, RFQ flow and Stripe checkout, MVP live in 2 months.",
      "Product management de un marketplace B2B estadounidense de datos técnicos de ingeniería: arquitectura modular, flujo de RFQ y checkout con Stripe, MVP en línea en 2 meses."),
  },

  summary: {
    problem: L(
      "Engenheiros de P&D precisavam licenciar dados técnicos de alta densidade sem um canal estruturado; fornecedores precisavam de um processo de cotação para transações B2B complexas.",
      "R&D engineers needed to license high-density technical data without a structured channel; suppliers needed a quoting process for complex B2B transactions.",
      "Los ingenieros de I+D necesitaban licenciar datos técnicos de alta densidad sin un canal estructurado; los proveedores necesitaban un proceso de cotización para transacciones B2B complejas."),
    question: L("Como lançar um marketplace B2B de modelos de engenharia automotiva, com cotação técnica complexa (RFQ) e checkout simples, num MVP rápido?", "How do you launch a B2B marketplace for automotive engineering models, with complex technical quoting (RFQ) and simple checkout, as a fast MVP?", "¿Cómo lanzar un marketplace B2B de modelos de ingeniería automotriz, con cotización técnica compleja (RFQ) y checkout simple, en un MVP rápido?"),
    decision: L(
      "Arquitetura modular e protótipo com dados simulados, para validar o fluxo de compra B2B antes de integrar dados reais de fornecedores.",
      "A modular architecture and a prototype with simulated data, to validate the B2B purchase flow before integrating real supplier data.",
      "Arquitectura modular y prototipo con datos simulados, para validar el flujo de compra B2B antes de integrar datos reales de proveedores."),
    result: L("MVP lançado em 2 meses; produto no ar", "MVP launched in 2 months; product live", "MVP lanzado en 2 meses; producto en línea"),
  },

  thread: {
    problem: L("Licenciar dados técnicos sem canal", "Licensing technical data with no channel", "Licenciar datos técnicos sin canal"),
    hypothesis: L("Compra unitária antes da plataforma completa", "Single purchase before the full platform", "Compra unitaria antes de la plataforma completa"),
    decision: L("Modular + dados simulados", "Modular + simulated data", "Modular + datos simulados"),
    result: L("MVP no ar em 2 meses", "MVP live in 2 months", "MVP en línea en 2 meses"),
  },

  diary: {
    context: {
      title: L("Um marketplace para dados técnicos de engenharia.", "A marketplace for engineering technical data.", "Un marketplace para datos técnicos de ingeniería."),
      role: { kind: "led", text: L(
        "o produto como Product Manager, em atuação híbrida com Business Design e Product Design: visão de produto, arquitetura da informação, Design System, definição de MVP, processo de RFQ (cotação) e checkout via Stripe.",
        "the product as Product Manager, in a hybrid role with Business Design and Product Design: product vision, information architecture, Design System, MVP definition, RFQ (quoting) process and Stripe checkout.",
        "el producto como Product Manager, en un rol híbrido con Business Design y Product Design: visión de producto, arquitectura de la información, Design System, definición del MVP, proceso de RFQ (cotización) y checkout con Stripe.") },
      parts: [
        { dt: L("Contexto", "Context", "Contexto"), dd: L(
          "Marketplace B2B americano de dados técnicos de engenharia (“digital twins”) para simulação nos setores automotivo e aeroespacial. Projeto freelance para a DigitalTwinShop LLC (EUA).",
          "A US B2B marketplace of engineering technical data (“digital twins”) for simulation in the automotive and aerospace sectors. Freelance project for DigitalTwinShop LLC (USA).",
          "Marketplace B2B estadounidense de datos técnicos de ingeniería (“digital twins”) para simulación en los sectores automotor y aeroespacial. Proyecto freelance para DigitalTwinShop LLC (EE. UU.).") },
        { dt: L("Período", "Period", "Período"), dd: L("Outubro a dezembro de 2025, com entregas semanais", "October to December 2025, with weekly deliveries", "Octubre a diciembre de 2025, con entregas semanales") },
      ],
    },
    hypothesis: {
      title: L("Achávamos que precisava de uma plataforma completa.", "We thought it needed a full platform.", "Creíamos que necesitaba una plataforma completa."),
      parts: [
        { dt: L("Hipótese", "Hypothesis", "Hipótesis"), dd: L("No começo, a aposta era uma plataforma completa, com catálogo aberto e vários carrinhos ao mesmo tempo. O MVP precisava de menos: compra unitária via Stripe, protótipos separados para comprador e vendedor, e um fórum único de RFQ para não perder o histórico em e-mails.", "At first, the bet was a full platform, with an open catalog and several carts at once. The MVP needed less: single purchase via Stripe, separate prototypes for buyer and seller, and a single RFQ forum so the history wouldn't get lost in email.", "Al principio, la apuesta era una plataforma completa, con catálogo abierto y varios carritos a la vez. El MVP necesitaba menos: compra unitaria vía Stripe, prototipos separados para comprador y vendedor, y un foro único de RFQ para no perder el historial en correos.") },
      ],
    },
    investigation: {
      title: L("Benchmark de marketplaces B2B.", "A benchmark of B2B marketplaces.", "Benchmark de marketplaces B2B."),
      parts: [
        { dt: L("O que fiz", "What I did", "Qué hice"), dd: L(
          "Benchmark de marketplaces B2B para mapear fluxos de RFQ e a arquitetura de informação necessária para catálogos técnicos de alta densidade.",
          "A benchmark of B2B marketplaces to map RFQ flows and the information architecture needed for high-density technical catalogs.",
          "Benchmark de marketplaces B2B para mapear flujos de RFQ y la arquitectura de la información necesaria para catálogos técnicos de alta densidad.") },
      ],
      methods: ["Benchmarking", L("Arquitetura da informação", "Information architecture", "Arquitectura de la información")],
    },
    findings: {
      title: L("O benchmark pediu rigor no cadastro e consistência visual.", "The benchmark called for rigor in sign-up and visual consistency.", "El benchmark pidió rigor en el registro y consistencia visual."),
      parts: [
        { dt: L("O que descobri", "What I found", "Qué descubrí"), dd: L("Validação estrita de domínio corporativo no cadastro, e um Design System em Atomic Design para manter a consistência de uma interface técnica.", "Strict corporate-domain validation at sign-up, and an Atomic Design system to keep a technical interface consistent.", "Validación estricta de dominio corporativo en el registro, y un Design System en Atomic Design para mantener la consistencia de una interfaz técnica.") },
      ],
    },
    decisions: {
      title: L("Validar o fluxo de compra antes dos dados reais.", "Validate the purchase flow before the real data.", "Validar el flujo de compra antes de los datos reales."),
      parts: [
        { dt: L("Decisão", "Decision", "Decisión"), dd: L(
          "Arquitetura modular, com componentes reutilizáveis, para acelerar o MVP e reduzir risco técnico; prototipagem com dados simulados antes de integrar dados reais de fornecedores.",
          "A modular architecture, with reusable components, to speed up the MVP and reduce technical risk; prototyping with simulated data before integrating real supplier data.",
          "Arquitectura modular, con componentes reutilizables, para acelerar el MVP y reducir el riesgo técnico; prototipado con datos simulados antes de integrar datos reales de proveedores.") },
      ],
      tradeoff: L("Com dados simulados, ficaram de fora no início as diferenças entre licenças acadêmicas e comerciais, e os formatos pesados de simulação (Simulink, Adams, CarSim).", "With simulated data, the differences between academic and commercial licenses, and heavy simulation formats (Simulink, Adams, CarSim), were missed at first.", "Con datos simulados, quedaron fuera al principio las diferencias entre licencias académicas y comerciales, y los formatos pesados de simulación (Simulink, Adams, CarSim)."),
      chart: { type: "flowDiagram", spec: {
        kicker: L("Digital Twin Shop · MVP em 2 meses", "Digital Twin Shop · MVP in 2 months", "Digital Twin Shop · MVP en 2 meses"),
        title: L("Do catálogo ao checkout: o fluxo de compra B2B validado no MVP", "From catalog to checkout: the B2B purchase flow validated in the MVP", "Del catálogo al checkout: el flujo de compra B2B validado en el MVP"),
        lanes: [
          { id: "buyer", label: L("Comprador · P&D", "Buyer · R&D", "Comprador · I+D") },
          { id: "supplier", label: L("Fornecedor", "Supplier", "Proveedor") },
        ],
        cols: 4,
        nodes: [
          { id: "cat", col: 1, lane: "buyer", kicker: "01", label: L("Catálogo técnico", "Technical catalog", "Catálogo técnico"), meta: L("digital twins de alta densidade", "high-density digital twins", "digital twins de alta densidad") },
          { id: "rfq", col: 2, lane: "buyer", kicker: "02", label: L("RFQ · pedido de cotação", "RFQ · request for quote", "RFQ · solicitud de cotización") },
          { id: "quote", col: 3, lane: "supplier", kicker: "03", label: L("Cotação", "Quote", "Cotización") },
          { id: "pay", col: 4, lane: "buyer", kicker: "04", type: "system", label: L("Checkout", "Checkout", "Checkout"), meta: "Stripe" },
        ],
        edges: [{ from: "cat", to: "rfq", kind: "focus" }, { from: "rfq", to: "quote", kind: "focus" }, { from: "quote", to: "pay", kind: "focus" }],
        source: SRC, note: L("Protótipo validado com dados simulados", "Prototype validated with simulated data", "Prototipo validado con datos simulados"),
      } },
    },
    result: {
      title: L("MVP no ar em 2 meses.", "MVP live in 2 months.", "MVP en línea en 2 meses."),
      parts: [
        { dt: L("Resultado", "Result", "Resultado"), dd: L(
          "MVP lançado em 2 meses, com processo de RFQ e checkout via Stripe. O produto está no ar.",
          "MVP launched in 2 months, with an RFQ process and Stripe checkout. The product is live.",
          "MVP lanzado en 2 meses, con proceso de RFQ y checkout con Stripe. El producto está en línea.") },
        { dt: L("Métricas de adoção", "Adoption metrics", "Métricas de adopción"), dd: L(
          "Sem métricas de adoção: saí antes da medição.",
          "No adoption metrics: I left before measurement.",
          "Sin métricas de adopción: salí antes de la medición.") },
      ],
    },
    different: { body: L("Teria envolvido mais cedo engenheiros de simulação de clientes reais no teste dos arquivos de telemetria.", "I would have involved simulation engineers from real clients earlier in testing the telemetry files.", "Habría involucrado antes a ingenieros de simulación de clientes reales en la prueba de los archivos de telemetría.") },
  },

  artifacts: [
    {
      type: "link",
      path: L("cases / digital-twin-shop / <b>produto no ar</b>", "cases / digital-twin-shop / <b>live product</b>", "casos / digital-twin-shop / <b>producto en línea</b>"),
      href: "https://digitaltwinshop.io",
      label: "digitaltwinshop.io",
      cta: L("Ver o produto no ar", "See the live product", "Ver el producto en línea"),
      caption: L("O MVP lançado em 2 meses, hoje no ar.", "The MVP launched in 2 months, live today.", "El MVP lanzado en 2 meses, hoy en línea."),
    },
  ],
};
