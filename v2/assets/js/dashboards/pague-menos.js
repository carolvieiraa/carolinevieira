/* Dashboard · Pague Menos. Conteúdo transcrito do dashboard antigo
   (admirable-manatee-677cab.netlify.app), que já era "case ilustrativo · dados mocados".
   Nada foi acrescentado. EN e ES: tradução a revisar. */
import { L } from "../cases/_text.js";

const SRC = L("Dashboard do discovery", "Discovery dashboard", "Dashboard del discovery");

export default {
  slug: "pague-menos",
  case: "pague-menos",
  client: "Pague Menos",
  title: L("Jornada do app: discovery", "App journey: discovery", "Jornada de la app: discovery"),
  meta: {
    title: L("Dashboard · Pague Menos — Caroline Vieira", "Dashboard · Pague Menos — Caroline Vieira", "Dashboard · Pague Menos — Caroline Vieira"),
    description: L(
      "Dashboard ilustrativo do discovery do app da Pague Menos: avaliações, temas, dores por área, oportunidades e roadmap.",
      "Illustrative dashboard of the Pague Menos app discovery: reviews, themes, pain points by area, opportunities and roadmap.",
      "Dashboard ilustrativo del discovery de la app de Pague Menos: reseñas, temas, dolores por área, oportunidades y roadmap."),
  },
  challenge: L(
    "Como melhorar a jornada do cliente no app através de uma experiência fluida e eficiente, unindo a jornada transacional à jornada de saúde, para impulsionar vendas e conversão?",
    "How can we improve the customer journey in the app through a smooth, efficient experience, joining the transactional journey to the health journey, to drive sales and conversion?",
    "¿Cómo mejorar la jornada del cliente en la app con una experiencia fluida y eficiente, uniendo la jornada transaccional con la jornada de salud, para impulsar ventas y conversión?"),
  footnote: L(
    "Case ilustrativo construído a partir da estrutura real do projeto: nomes de colaboradores, valores financeiros e métricas específicas foram substituídos por dados mocados para fins de portfólio.",
    "Illustrative case built from the real project structure: employee names, financial values and specific metrics were replaced with mock data for portfolio purposes.",
    "Caso ilustrativo construido a partir de la estructura real del proyecto: nombres de colaboradores, valores financieros y métricas específicas se reemplazaron por datos simulados con fines de portafolio."),

  tabs: [
    {
      id: "overview", label: L("Visão geral", "Overview", "Visión general"),
      blocks: [
        { type: "kpis", title: L("O app hoje", "The app today", "La app hoy"),
          sub: L("Ponto de partida da imersão: como o app era percebido antes do discovery.", "Starting point of the immersion: how the app was perceived before the discovery.", "Punto de partida de la inmersión: cómo se percibía la app antes del discovery."),
          items: [
            { value: "4,6", valueEn: "4.6", label: L("Média geral das avaliações", "Overall average rating", "Promedio general de las reseñas") },
            { value: "11,8 mil", valueEn: "11.8K", label: L("Avaliações recebidas no período", "Reviews received in the period", "Reseñas recibidas en el período") },
            { value: "960", label: L("Comentários válidos para análise", "Valid comments for analysis", "Comentarios válidos para análisis") },
            { value: "Android", label: L("SO predominante entre os dispositivos", "Predominant OS across devices", "SO predominante entre los dispositivos") },
          ] },
        { type: "kpis", title: L("O processo de pesquisa em números", "The research process in numbers", "El proceso de investigación en números"),
          sub: L("Discovery estruturado em três frentes: review mining, pesquisa qualitativa e benchmarking.", "Discovery structured in three fronts: review mining, qualitative research and benchmarking.", "Discovery estructurado en tres frentes: review mining, investigación cualitativa y benchmarking."),
          items: [
            { value: "12,4 mil", valueEn: "12.4K", label: L("Avaliações analisadas (review mining)", "Reviews analyzed (review mining)", "Reseñas analizadas (review mining)") },
            { value: "28", label: L("Entrevistas em profundidade", "In-depth interviews", "Entrevistas en profundidad") },
            { value: "20", label: L("Marcas mapeadas em benchmarking", "Brands mapped in benchmarking", "Marcas mapeadas en benchmarking") },
          ] },
        { type: "zones", span: 12, title: L("Onde estamos hoje: zonas da jornada", "Where we are today: journey zones", "Dónde estamos hoy: zonas de la jornada"),
          sub: L("Pontos da jornada classificados por criticidade, cruzando volume de reclamação com impacto em conversão e retenção.", "Journey points ranked by criticality, crossing complaint volume with impact on conversion and retention.", "Puntos de la jornada clasificados por criticidad, cruzando volumen de reclamos con impacto en conversión y retención."),
          groups: [
            { tone: "danger", label: L("Risco", "Risk", "Riesgo"), items: [L("Login e cadastro", "Login and sign-up", "Login y registro"), L("Estabilidade do app", "App stability", "Estabilidad de la app"), L("Programa de fidelidade", "Loyalty program", "Programa de fidelidad"), L("Rastreamento e entrega", "Tracking and delivery", "Seguimiento y entrega")] },
            { tone: "warning", label: L("Atenção", "Attention", "Atención"), items: [L("Pagamento", "Payment", "Pago"), L("Retirada em loja física", "In-store pickup", "Retiro en tienda física"), L("Disponibilidade de produto", "Product availability", "Disponibilidad de producto")] },
            { tone: "neutral", label: L("Neutro", "Neutral", "Neutro"), items: [L("Busca de produtos", "Product search", "Búsqueda de productos"), L("Navegação e interface", "Navigation and interface", "Navegación e interfaz"), L("Suporte e atendimento", "Support and service", "Soporte y atención")] },
          ] },
      ],
    },
    {
      id: "diagnosis", label: L("Diagnóstico", "Diagnosis", "Diagnóstico"),
      blocks: [
        { type: "bars", span: 12, spec: {
          kicker: L("Avaliações do app", "App reviews", "Reseñas de la app"),
          title: L("Usabilidade e problemas técnicos lideram as menções", "Usability and technical issues lead the mentions", "Usabilidad y problemas técnicos encabezan las menciones"),
          items: [
            { label: L("Usabilidade", "Usability", "Usabilidad"), value: 118 },
            { label: L("Problemas técnicos", "Technical issues", "Problemas técnicos"), value: 95 },
            { label: L("Ofertas / preço", "Offers / price", "Ofertas / precio"), value: 70 },
            { label: L("Entrega / rastreio", "Delivery / tracking", "Entrega / seguimiento"), value: 52 },
            { label: L("Navegação e interface", "Navigation and interface", "Navegación e interfaz"), value: 19 },
          ], rank: true, source: SRC, note: L("menções por tema", "mentions per theme", "menciones por tema") } },
        { type: "bars", span: 6, spec: {
          kicker: L("Sentimento · positivo", "Sentiment · positive", "Sentimiento · positivo"),
          title: L("Satisfeito domina os comentários positivos", "Satisfied dominates the positive comments", "Satisfecho domina los comentarios positivos"),
          items: [
            { label: L("Satisfeito", "Satisfied", "Satisfecho"), value: 540 },
            { label: L("Conectado", "Connected", "Conectado"), value: 9 },
            { label: L("Agradecido", "Grateful", "Agradecido"), value: 8 },
          ], rank: true, source: SRC } },
        { type: "bars", span: 6, spec: {
          kicker: L("Sentimento · negativo", "Sentiment · negative", "Sentimiento · negativo"),
          title: L("Frustração é o sentimento negativo mais citado", "Frustration is the most cited negative sentiment", "La frustración es el sentimiento negativo más citado"),
          items: [
            { label: L("Frustrado", "Frustrated", "Frustrado"), value: 170 },
            { label: L("Com raiva", "Angry", "Con enojo"), value: 46 },
            { label: L("Chateado", "Upset", "Molesto"), value: 24 },
            { label: L("Ansioso", "Anxious", "Ansioso"), value: 11 },
            { label: L("Confuso", "Confused", "Confundido"), value: 7 },
            { label: L("Desapontado", "Disappointed", "Decepcionado"), value: 5 },
          ], rank: true, source: SRC } },
        { type: "accordion", span: 12, title: L("Pontos de dor por área de negócio", "Pain points by business area", "Puntos de dolor por área de negocio"),
          sub: L("Entrevistas internas cruzadas por área. Abra cada frente.", "Internal interviews crossed by area. Open each front.", "Entrevistas internas cruzadas por área. Abre cada frente."),
          items: [
            { title: L("CRM e fidelidade", "CRM and loyalty", "CRM y fidelidad"), tag: L("2 frentes principais", "2 main fronts", "2 frentes principales"), points: [
              { h: L("Falta de personalização e integração entre canais", "Lack of personalization and channel integration", "Falta de personalización e integración entre canales"), p: L("Ausência de um identificador único de cliente dificulta jornadas personalizadas e comunicação omnichannel.", "The lack of a unique customer identifier makes personalized journeys and omnichannel communication hard.", "La ausencia de un identificador único de cliente dificulta jornadas personalizadas y comunicación omnicanal."), q: L("Não consigo acionar uma comunicação com base no comportamento do cliente.", "I can't trigger a communication based on customer behavior.", "No puedo activar una comunicación basada en el comportamiento del cliente."), s: "CRM" },
              { h: L("Experiência fragmentada entre canais", "Fragmented experience across channels", "Experiencia fragmentada entre canales"), p: L("Inconsistência de preço e informação entre app e loja física quebra a confiança do cliente.", "Inconsistent prices and information between the app and the physical store break customer trust.", "La inconsistencia de precio e información entre la app y la tienda física rompe la confianza del cliente."), q: L("O cliente usa o app, vai à loja, e encontra outro preço. Isso quebra a experiência.", "The customer uses the app, goes to the store, and finds a different price. That breaks the experience.", "El cliente usa la app, va a la tienda y encuentra otro precio. Eso rompe la experiencia."), s: "CRM" },
            ] },
            { title: L("Digital: time técnico e UX", "Digital: tech team and UX", "Digital: equipo técnico y UX"), tag: L("3 frentes principais", "3 main fronts", "3 frentes principales"), points: [
              { h: L("Débito técnico e arquitetura monolítica", "Technical debt and monolithic architecture", "Deuda técnica y arquitectura monolítica"), p: L("Decisões de arquitetura acumuladas ao longo do tempo dificultam a evolução segura do app.", "Architecture decisions piled up over time make it hard to evolve the app safely.", "Decisiones de arquitectura acumuladas con el tiempo dificultan la evolución segura de la app."), q: L("Se eu quiser colocar uma função nova, tenho que dar um passo atrás antes.", "If I want to add a new feature, I have to take a step back first.", "Si quiero agregar una función nueva, primero tengo que dar un paso atrás."), s: L("Time técnico", "Tech team", "Equipo técnico") },
              { h: L("Falta de instrumentação e testes automatizados", "Lack of instrumentation and automated tests", "Falta de instrumentación y pruebas automatizadas"), p: L("Ausência de ferramentas analíticas limita a capacidade de evoluir com previsibilidade.", "The absence of analytics tools limits the ability to evolve predictably.", "La ausencia de herramientas analíticas limita la capacidad de evolucionar con previsibilidad."), q: L("Hoje a gente não tem gravação de tela, nem mapa de calor.", "Today we have no session recording, no heatmap.", "Hoy no tenemos grabación de pantalla ni mapa de calor."), s: "UX" },
            ] },
            { title: L("Operações", "Operations", "Operaciones"), tag: L("2 frentes principais", "2 main fronts", "2 frentes principales"), points: [
              { h: L("Checkout com erros e abandono", "Checkout errors and abandonment", "Checkout con errores y abandono"), p: L("Finalização de pedidos instável no app e no site, gerando desistência.", "Unstable order completion in the app and on the site, causing drop-off.", "Finalización de pedidos inestable en la app y en el sitio, generando abandono."), q: L("Com frequência o cliente desiste de comprar porque o clique-retire trava.", "Customers often give up buying because click-and-collect freezes.", "Con frecuencia el cliente desiste de comprar porque el click-and-collect se traba."), s: L("Operações", "Operations", "Operaciones") },
              { h: L("Geolocalização e estoque inconsistentes", "Inconsistent geolocation and stock", "Geolocalización y stock inconsistentes"), p: L("O app não identifica corretamente lojas próximas nem reflete o estoque real.", "The app doesn't correctly identify nearby stores or reflect real stock.", "La app no identifica correctamente las tiendas cercanas ni refleja el stock real."), q: L("A localização não encontra a loja certa: às vezes aponta para outra cidade.", "Location doesn't find the right store: sometimes it points to another city.", "La ubicación no encuentra la tienda correcta: a veces apunta a otra ciudad."), s: L("Operações", "Operations", "Operaciones") },
            ] },
            { title: L("Produto e super apps", "Product and super apps", "Producto y super apps"), tag: L("2 frentes principais", "2 main fronts", "2 frentes principales"), points: [
              { h: L("Falta de telemetria e sustentação dedicada", "Lack of telemetry and dedicated support", "Falta de telemetría y soporte dedicado"), p: L("Sem monitoramento de erros nem time dedicado, falhas demoram a ser detectadas.", "Without error monitoring or a dedicated team, failures take long to detect.", "Sin monitoreo de errores ni equipo dedicado, las fallas tardan en detectarse."), q: L("Como eu sei o que está sendo apresentado para o meu cliente agora?", "How do I know what my customer is being shown right now?", "¿Cómo sé lo que se le está mostrando a mi cliente ahora?"), s: L("Produto", "Product", "Producto") },
              { h: L("Concorrência agressiva de super apps", "Aggressive competition from super apps", "Competencia agresiva de super apps"), p: L("Velocidade de entrega e preço de concorrentes fora do setor pressionam o app próprio.", "Delivery speed and prices from competitors outside the sector pressure the own app.", "La velocidad de entrega y el precio de competidores fuera del sector presionan la app propia."), q: L("O app cresce internamente, mas não sei o que o cliente está vendo lá fora.", "The app grows internally, but I don't know what the customer is seeing out there.", "La app crece internamente, pero no sé lo que el cliente está viendo afuera."), s: L("Produto", "Product", "Producto") },
            ] },
            { title: L("Varejo, mídia e CX", "Retail, media and CX", "Retail, medios y CX"), tag: L("2 frentes principais", "2 main fronts", "2 frentes principales"), points: [
              { h: L("Ausência de omnicanalidade real", "No real omnichannel", "Ausencia de omnicanalidad real"), p: L("Canais operam isolados, gerando fricção e informação desencontrada para o cliente.", "Channels operate in isolation, creating friction and mismatched information for the customer.", "Los canales operan aislados, generando fricción e información desencontrada para el cliente."), q: L("A gente não é omnichannel, a gente é multicanal.", "We're not omnichannel, we're multichannel.", "No somos omnicanal, somos multicanal."), s: "CX" },
              { h: L("Baixa personalização de oferta", "Low offer personalization", "Baja personalización de la oferta"), p: L("O app não adapta a experiência ao perfil e comportamento de cada cliente.", "The app doesn't adapt the experience to each customer's profile and behavior.", "La app no adapta la experiencia al perfil y comportamiento de cada cliente."), q: L("Não consigo personalizar para toda a base hoje.", "I can't personalize for the whole base today.", "Hoy no puedo personalizar para toda la base."), s: "CX" },
            ] },
          ] },
      ],
    },
    {
      id: "opportunities", label: L("Oportunidades", "Opportunities", "Oportunidades"),
      blocks: [
        { type: "accordion", span: 12, numbered: true, title: L("Cinco temas de inovação", "Five innovation themes", "Cinco temas de innovación"),
          sub: L("Estrutura usada para organizar as oportunidades: cada tema liga uma tendência de mercado a um objetivo de negócio.", "Structure used to organize the opportunities: each theme links a market trend to a business goal.", "Estructura usada para organizar las oportunidades: cada tema une una tendencia de mercado con un objetivo de negocio."),
          items: [
            { title: L("Experiência e base inteligente", "Experience and smart foundation", "Experiencia y base inteligente"), tag: L("Tendência: automação adaptativa", "Trend: adaptive automation", "Tendencia: automatización adaptativa"),
              text: L("Corrigir instabilidades técnicas e preparar os fundamentos de dados para os próximos temas.", "Fix technical instability and prepare the data foundations for the next themes.", "Corregir inestabilidades técnicas y preparar los fundamentos de datos para los próximos temas."),
              chips: [L("Mapa de serviços", "Service map", "Mapa de servicios"), L("Status de pedido", "Order status", "Estado del pedido"), L("Rastreio de pedidos", "Order tracking", "Seguimiento de pedidos"), L("SAC integrado", "Integrated customer service", "Atención al cliente integrada")],
              result: L("Redução estimada de 18% na taxa de churn e aumento de 7% na satisfação do cliente.", "Estimated 18% reduction in churn rate and 7% increase in customer satisfaction.", "Reducción estimada del 18% en la tasa de churn y aumento del 7% en la satisfacción del cliente."),
              sources: L("Reviews do app · Entrevistas internas · Estudos de mercado", "App reviews · Internal interviews · Market studies", "Reseñas de la app · Entrevistas internas · Estudios de mercado") },
            { title: L("Companheiro de saúde pessoal", "Personal health companion", "Compañero de salud personal"), tag: L("Tendência: Large Action Models (LAMs)", "Trend: Large Action Models (LAMs)", "Tendencia: Large Action Models (LAMs)"),
              text: L("Implementar assistentes que ajudam o paciente em ações práticas de adesão ao tratamento.", "Implement assistants that help patients with practical treatment-adherence actions.", "Implementar asistentes que ayudan al paciente en acciones prácticas de adherencia al tratamiento."),
              chips: [L("Agendamentos", "Scheduling", "Agendamientos"), L("Pushs personalizados", "Personalized pushes", "Pushes personalizados"), L("Qualificação cadastral", "Profile enrichment", "Calificación de registro"), L("Economia e benefícios", "Savings and benefits", "Ahorro y beneficios")],
              result: L("Estimativa de 11% de aumento na recompra e 9% na base de clientes fidelizados.", "Estimated 11% increase in repurchase and 9% in the loyal customer base.", "Estimación de 11% de aumento en la recompra y 9% en la base de clientes fidelizados."),
              sources: L("Reviews do app · Entrevistas internas · Benchmarking", "App reviews · Internal interviews · Benchmarking", "Reseñas de la app · Entrevistas internas · Benchmarking") },
            { title: L("Aplicativo sensorial e responsivo", "Sensory, responsive app", "Aplicación sensorial y receptiva"), tag: L("Tendência: Living Intelligence (IoT)", "Trend: Living Intelligence (IoT)", "Tendencia: Living Intelligence (IoT)"),
              text: L("Integrar sensores de saúde ao app, permitindo perceber mudanças nos parâmetros do paciente.", "Integrate health sensors into the app, so it can notice changes in the patient's parameters.", "Integrar sensores de salud a la app, permitiendo percibir cambios en los parámetros del paciente."),
              chips: [L("Busca inteligente", "Smart search", "Búsqueda inteligente"), L("Visão 360º do cliente", "360º customer view", "Visión 360º del cliente"), L("Recomendações personalizadas", "Personalized recommendations", "Recomendaciones personalizadas"), L("Relatório de saúde", "Health report", "Informe de salud")],
              result: L("Projeção de 14% de redução no abandono de tratamento e 8% de aumento na frequência de compra.", "Projected 14% reduction in treatment abandonment and 8% increase in purchase frequency.", "Proyección de 14% de reducción en el abandono del tratamiento y 8% de aumento en la frecuencia de compra."),
              sources: L("Entrevistas internas · Benchmarking · Desk research", "Internal interviews · Benchmarking · Desk research", "Entrevistas internas · Benchmarking · Desk research") },
            { title: L("Assistente estratégico de cuidado", "Strategic care assistant", "Asistente estratégico de cuidado"), tag: L("Tendência: Agentic AI", "Trend: Agentic AI", "Tendencia: Agentic AI"),
              text: L("Desenvolver agentes de IA que observam o comportamento do paciente e sugerem ações de cuidado.", "Develop AI agents that observe patient behavior and suggest care actions.", "Desarrollar agentes de IA que observan el comportamiento del paciente y sugieren acciones de cuidado."),
              chips: [L("Agentes preditivos", "Predictive agents", "Agentes predictivos"), L("Gamificação do tratamento", "Treatment gamification", "Gamificación del tratamiento"), L("Histórico de exames", "Test history", "Historial de exámenes"), L("Sugestões de autocuidado", "Self-care suggestions", "Sugerencias de autocuidado")],
              result: L("Estimativa de 13% de aumento na adesão a programas de saúde.", "Estimated 13% increase in health program adherence.", "Estimación de 13% de aumento en la adherencia a programas de salud."),
              sources: L("Desk research · Entrevistas internas · Benchmarking", "Desk research · Internal interviews · Benchmarking", "Desk research · Entrevistas internas · Benchmarking") },
            { title: L("Jornada de saúde conectada", "Connected health journey", "Jornada de salud conectada"), tag: L("Tendência: saúde preventiva digital", "Trend: digital preventive health", "Tendencia: salud preventiva digital"),
              text: L("Transformar o aplicativo em uma plataforma que promove saúde preventiva, não só transação.", "Turn the app into a platform that promotes preventive health, not just transactions.", "Transformar la aplicación en una plataforma que promueve salud preventiva, no solo transacción."),
              chips: [L("Conteúdos de saúde", "Health content", "Contenidos de salud"), L("Experiência personalizada", "Personalized experience", "Experiencia personalizada"), L("Regionalização de ofertas", "Regional offers", "Regionalización de ofertas"), L("Dashboard familiar", "Family dashboard", "Dashboard familiar")],
              result: L("Projeção de 10% de aumento no ticket médio e 7% na base de clientes ativos.", "Projected 10% increase in average ticket and 7% in the active customer base.", "Proyección de 10% de aumento en el ticket promedio y 7% en la base de clientes activos."),
              sources: L("Entrevistas internas · Benchmarking · Desk research", "Internal interviews · Benchmarking · Desk research", "Entrevistas internas · Benchmarking · Desk research") },
          ] },
      ],
    },
    {
      id: "roadmap", label: "Roadmap",
      blocks: [
        { type: "cards", span: 12, numbered: true, title: L("Jornada TO BE: três grandes estágios", "TO BE journey: three big stages", "Jornada TO BE: tres grandes etapas"),
          sub: L("Visão consolidada no workshop, unindo jornada transacional e jornada de saúde.", "Vision consolidated in the workshop, joining the transactional and health journeys.", "Visión consolidada en el workshop, uniendo la jornada transaccional y la jornada de salud."),
          items: [
            { title: L("Estabilizar", "Stabilize", "Estabilizar"), text: L("Resolver instabilidades técnicas e fricções estruturais da jornada transacional atual.", "Fix technical instability and structural friction in the current transactional journey.", "Resolver inestabilidades técnicas y fricciones estructurales de la jornada transaccional actual.") },
            { title: L("Conectar", "Connect", "Conectar"), text: L("Unir dados de compra e de saúde para permitir personalização real da experiência.", "Join purchase and health data to enable real personalization of the experience.", "Unir datos de compra y de salud para permitir una personalización real de la experiencia.") },
            { title: L("Antecipar", "Anticipate", "Anticipar"), text: L("Transformar o app em um agente ativo de cuidado contínuo, não apenas transacional.", "Turn the app into an active agent of continuous care, not just transactional.", "Transformar la app en un agente activo de cuidado continuo, no solo transaccional.") },
          ] },
        { type: "accordion", span: 12, title: L("Horizonte 1: ondas de execução", "Horizon 1: execution waves", "Horizonte 1: olas de ejecución"),
          sub: L("Backlog priorizado por trimestre, equilibrando valor entregue e redução de risco técnico.", "Backlog prioritized by quarter, balancing delivered value and technical risk reduction.", "Backlog priorizado por trimestre, equilibrando valor entregado y reducción de riesgo técnico."),
          items: [
            { title: L("Onda 1 · Fundamentos", "Wave 1 · Foundations", "Ola 1 · Fundamentos"), tag: L("4 itens", "4 items", "4 ítems"), list: [
              { h: L("Estabilização de login e cadastro", "Login and sign-up stabilization", "Estabilización de login y registro"), p: L("Resolver a principal causa de abandono no primeiro contato com o app.", "Fix the main cause of drop-off at the first contact with the app.", "Resolver la principal causa de abandono en el primer contacto con la app.") },
              { h: L("Correção de geolocalização", "Geolocation fix", "Corrección de geolocalización"), p: L("Garantir que a loja correta seja identificada, evitando frustração e erro de estoque.", "Make sure the right store is identified, avoiding frustration and stock errors.", "Garantizar que se identifique la tienda correcta, evitando frustración y errores de stock.") },
              { h: L("Status de pedido transparente", "Transparent order status", "Estado de pedido transparente"), p: L("Reduzir volume de chamados de suporte relacionados a rastreio.", "Reduce the volume of tracking-related support tickets.", "Reducir el volumen de tickets de soporte relacionados con el seguimiento.") },
              { h: L("Cache e performance de API", "API cache and performance", "Caché y rendimiento de API"), p: L("Eliminar timeouts que causavam instabilidade percebida como “app travando”.", "Eliminate timeouts that caused instability perceived as “the app freezing”.", "Eliminar timeouts que causaban inestabilidad percibida como “la app se traba”.") },
            ] },
            { title: L("Onda 2 · Checkout e confiança", "Wave 2 · Checkout and trust", "Ola 2 · Checkout y confianza"), tag: L("3 itens", "3 items", "3 ítems"), list: [
              { h: L("Edição de cesta no resumo do pedido", "Basket editing in the order summary", "Edición de la canasta en el resumen del pedido"), p: L("Permitir ajuste sem reiniciar o fluxo de compra.", "Allow adjustments without restarting the purchase flow.", "Permitir ajustes sin reiniciar el flujo de compra.") },
              { h: L("Emissão de nota fiscal pelo app", "Invoice issuing in the app", "Emisión de factura en la app"), p: L("Reduzir chamados de suporte para reembolso e comprovação.", "Reduce support tickets for refunds and proof of purchase.", "Reducir tickets de soporte para reembolsos y comprobantes.") },
              { h: L("Disponibilidade de produto em tempo real", "Real-time product availability", "Disponibilidad de producto en tiempo real"), p: L("Evitar frustração de compra de item indisponível na loja.", "Avoid the frustration of buying an item unavailable in the store.", "Evitar la frustración de comprar un ítem no disponible en la tienda.") },
            ] },
            { title: L("Onda 3 · Personalização inicial", "Wave 3 · Initial personalization", "Ola 3 · Personalización inicial"), tag: L("3 itens", "3 items", "3 ítems"), list: [
              { h: L("Ofertas personalizadas por histórico", "History-based personalized offers", "Ofertas personalizadas por historial"), p: L("Base para o tema de Companheiro de Saúde Pessoal.", "Foundation for the Personal Health Companion theme.", "Base para el tema Compañero de Salud Personal.") },
              { h: L("Integração PBM e melhor preço", "PBM integration and best price", "Integración PBM y mejor precio"), p: L("Garantir visibilidade do menor preço disponível ao cliente.", "Ensure the customer sees the lowest available price.", "Garantizar la visibilidad del menor precio disponible para el cliente.") },
              { h: L("Programa de fidelidade: piloto", "Loyalty program: pilot", "Programa de fidelidad: piloto"), p: L("Base de pontos e resgates para aumentar recorrência.", "Points and redemption base to increase recurrence.", "Base de puntos y canjes para aumentar la recurrencia.") },
            ] },
          ] },
        { type: "callout", span: 12, title: L("Premissa técnica obrigatória", "Mandatory technical premise", "Premisa técnica obligatoria"),
          text: L("No período analisado, o app enfrentou aproximadamente 5 horas de instabilidade por falhas na API de produto, com impacto estimado em R$ 310 mil em receita. Isso elevou a estabilização técnica a pré-requisito do H1, antes de qualquer nova funcionalidade.",
            "In the period analyzed, the app faced about 5 hours of instability due to product API failures, with an estimated revenue impact of R$ 310K. That made technical stabilization a prerequisite for H1, before any new feature.",
            "En el período analizado, la app enfrentó aproximadamente 5 horas de inestabilidad por fallas en la API de producto, con un impacto estimado de R$ 310 mil en ingresos. Eso elevó la estabilización técnica a prerrequisito del H1, antes de cualquier nueva funcionalidad.") },
      ],
    },
    {
      id: "method", label: L("Metodologia", "Methodology", "Metodología"),
      blocks: [
        { type: "cards", span: 12, title: L("O que buscamos compreender", "What we set out to understand", "Lo que buscamos comprender"),
          sub: L("Discovery estruturado nos três eixos clássicos de viabilidade de produto.", "Discovery structured on the three classic axes of product viability.", "Discovery estructurado en los tres ejes clásicos de viabilidad de producto."),
          items: [
            { title: L("Desejabilidade", "Desirability", "Deseabilidad"), text: L("Essa ideia é atraente para os usuários?", "Is this idea attractive to users?", "¿Esta idea es atractiva para los usuarios?") },
            { title: L("Viabilidade", "Viability", "Viabilidad"), text: L("A solução é sustentável para o negócio?", "Is the solution sustainable for the business?", "¿La solución es sostenible para el negocio?") },
            { title: L("Factibilidade", "Feasibility", "Factibilidad"), text: L("É possível implementar tecnicamente?", "Can it be implemented technically?", "¿Es posible implementarla técnicamente?") },
          ] },
        { type: "cards", span: 12, cols: 4, title: L("Frameworks que guiaram o projeto", "Frameworks that guided the project", "Frameworks que guiaron el proyecto"),
          items: [
            { title: "Design Thinking", text: L("Exploração do problema e empatia com os usuários antes de qualquer solução.", "Exploring the problem and empathizing with users before any solution.", "Exploración del problema y empatía con los usuarios antes de cualquier solución.") },
            { title: "Value Proposition Design", text: L("Entendimento estruturado de dores, ganhos e tarefas dos usuários.", "Structured understanding of users' pains, gains and jobs.", "Comprensión estructurada de dolores, ganancias y tareas de los usuarios.") },
            { title: "Lean Inception", text: L("Alinhamento rápido entre visão de negócio e visão de produto.", "Fast alignment between business vision and product vision.", "Alineación rápida entre visión de negocio y visión de producto.") },
            { title: "Lean Startup", text: L("Validação de hipóteses com dados reais antes de escalar investimento.", "Validating hypotheses with real data before scaling investment.", "Validación de hipótesis con datos reales antes de escalar la inversión.") },
          ] },
        { type: "cards", span: 12, cols: 2, title: L("Pesquisa quantitativa x qualitativa", "Quantitative vs. qualitative research", "Investigación cuantitativa vs. cualitativa"),
          items: [
            { title: L("Pesquisa quantitativa", "Quantitative research", "Investigación cuantitativa"), text: L("Questionários e análise estatística para responder “quantos?”: usada para medir satisfação e padrões de comportamento em escala.", "Surveys and statistical analysis to answer “how many?”: used to measure satisfaction and behavior patterns at scale.", "Cuestionarios y análisis estadístico para responder “¿cuántos?”: usada para medir satisfacción y patrones de comportamiento a escala.") },
            { title: L("Pesquisa qualitativa", "Qualitative research", "Investigación cualitativa"), text: L("Entrevistas em profundidade para responder “por quê?”: usada para entender motivação e comportamento.", "In-depth interviews to answer “why?”: used to understand motivation and behavior.", "Entrevistas en profundidad para responder “¿por qué?”: usada para entender motivación y comportamiento.") },
          ] },
      ],
    },
  ],
};
