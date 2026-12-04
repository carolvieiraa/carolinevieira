/* Dashboard · JLL (outros projetos: sem página de case). Conteúdo transcrito do
   dashboard antigo (heartfelt-sherbet-262976.netlify.app), que já era
   "case ilustrativo · dados mocados". Nada foi acrescentado. EN e ES: tradução a revisar.
   A apresentação do projeto (título, números reais, resultados) vem do card da home. */
import { L } from "../cases/_text.js";

const SRC = L("Questionário de Business Agility", "Business Agility survey", "Cuestionario de Business Agility");

/* perspectiva: nome, nota JLL, benchmark, subperspectivas [nome, jll, bench, achado, fala] */
const P = (name, score, bench, sub) => ({ name, score, bench, sub: sub.map(([n, s, b, p, q]) => ({ n, s, b, p, q })) });
const PERSPECTIVES = [
  P(L("Centricidade no cliente responsiva", "Responsive customer centricity", "Centricidad en el cliente receptiva"), 3.4, 3.6, [
    [L("Defender o cliente", "Championing the customer", "Defender al cliente"), 3.1, 3.9, L("Oportunidade de melhorar o processo de captação e gestão de feedback do cliente. Consistência nas métricas de satisfação ainda pode evoluir.", "Room to improve how customer feedback is captured and managed. Consistency in satisfaction metrics can still evolve.", "Oportunidad de mejorar el proceso de captación y gestión del feedback del cliente. La consistencia en las métricas de satisfacción aún puede evolucionar."), L("O maior desafio é a qualidade dos leads: nosso resultado depende muito da presença em diferentes canais.", "The biggest challenge is lead quality: our results depend a lot on being present in different channels.", "El mayor desafío es la calidad de los leads: nuestro resultado depende mucho de la presencia en distintos canales.")],
    [L("Integrar ideias diversas", "Integrating diverse ideas", "Integrar ideas diversas"), 2.6, 3.4, L("Colaboração entre áreas verticais tem espaço para crescer. Adaptação a necessidades locais ainda é lenta.", "Collaboration across verticals has room to grow. Adapting to local needs is still slow.", "La colaboración entre áreas verticales tiene espacio para crecer. La adaptación a necesidades locales aún es lenta."), L("Ainda não nos tornamos uma região totalmente independente: isso trava decisões rápidas.", "We haven't become a fully independent region yet: that blocks fast decisions.", "Aún no nos convertimos en una región totalmente independiente: eso traba decisiones rápidas.")],
    [L("Perceber e responder", "Sensing and responding", "Percibir y responder"), 3.1, 3.6, L("Resposta a mudanças de expectativa do cliente pode ser mais ágil.", "Responses to changing customer expectations could be more agile.", "La respuesta a cambios en las expectativas del cliente puede ser más ágil."), L("Precisamos de mais colaboração entre as verticais para responder ao mercado com velocidade.", "We need more collaboration across verticals to respond to the market quickly.", "Necesitamos más colaboración entre las verticales para responder al mercado con velocidad.")],
  ]),
  P(L("Liderança centrada em pessoas", "People-centered leadership", "Liderazgo centrado en las personas"), 2.2, 2.9, [
    [L("Confiança e autonomia", "Trust and autonomy", "Confianza y autonomía"), 2.0, 3.0, L("Tomada de decisão ainda concentrada nos níveis mais altos.", "Decision-making still concentrated at the top levels.", "Toma de decisiones aún concentrada en los niveles más altos."), L("Sinto que preciso validar decisões pequenas com múltiplos níveis antes de agir.", "I feel I need to validate small decisions with several levels before acting.", "Siento que necesito validar decisiones pequeñas con varios niveles antes de actuar.")],
    [L("Liderança servidora", "Servant leadership", "Liderazgo de servicio"), 2.4, 2.8, L("Lideranças reconhecem a importância do modelo, mas a prática ainda varia por país.", "Leaders recognize the model's importance, but practice still varies by country.", "Los líderes reconocen la importancia del modelo, pero la práctica aún varía por país."), L("Depende muito de quem lidera o time: não é um padrão consistente ainda.", "It depends a lot on who leads the team: it's not a consistent standard yet.", "Depende mucho de quién lidera el equipo: aún no es un estándar consistente.")],
  ]),
  P(L("Cultura engajada", "Engaged culture", "Cultura comprometida"), 3.0, 3.3, [
    [L("Agir como um só time", "Acting as one team", "Actuar como un solo equipo"), 2.7, 3.6, L("Coesão entre departamentos pode ser fortalecida. Comunicação sobre metas e desafios pode ser mais aberta.", "Cohesion between departments can be strengthened. Communication about goals and challenges can be more open.", "La cohesión entre departamentos puede fortalecerse. La comunicación sobre metas y desafíos puede ser más abierta."), L("Cada área ainda trabalha muito no seu próprio ritmo.", "Each area still works very much at its own pace.", "Cada área todavía trabaja mucho a su propio ritmo.")],
    [L("Segurança psicológica", "Psychological safety", "Seguridad psicológica"), 3.6, 3.9, L("Ponto forte: colaboradores relatam conforto para compartilhar ideias e preocupações.", "A strength: employees report feeling comfortable sharing ideas and concerns.", "Punto fuerte: los colaboradores relatan comodidad para compartir ideas y preocupaciones."), L("Aqui eu consigo levantar um problema sem medo de retaliação.", "Here I can raise a problem without fear of retaliation.", "Aquí puedo plantear un problema sin miedo a represalias.")],
    [L("Cultura de aprendizado", "Learning culture", "Cultura de aprendizaje"), 2.8, 3.3, L("Compartilhamento de lições aprendidas ainda em estágio inicial.", "Sharing lessons learned is still at an early stage.", "Compartir lecciones aprendidas aún está en etapa inicial."), L("Aprendemos muito, mas não documentamos nem replicamos o suficiente.", "We learn a lot, but we don't document or replicate enough.", "Aprendemos mucho, pero no documentamos ni replicamos lo suficiente.")],
  ]),
  P(L("Operações flexíveis", "Flexible operations", "Operaciones flexibles"), 2.9, 3.3, [
    [L("Adaptação rápida", "Fast adaptation", "Adaptación rápida"), 2.6, 3.2, L("Processos ainda dependem de aprovações sequenciais.", "Processes still depend on sequential approvals.", "Los procesos aún dependen de aprobaciones secuenciales."), L("Quando o mercado muda, levamos tempo para reagir de verdade.", "When the market changes, it takes us time to really react.", "Cuando el mercado cambia, tardamos en reaccionar de verdad.")],
    [L("Autonomia operacional", "Operational autonomy", "Autonomía operativa"), 3.1, 3.4, L("Times de ponta têm alguma liberdade, mas dentro de limites rígidos.", "Front-line teams have some freedom, but within rigid limits.", "Los equipos de punta tienen cierta libertad, pero dentro de límites rígidos."), L("Temos liberdade para pequenos ajustes, não para redesenhar o processo.", "We're free to make small adjustments, not to redesign the process.", "Tenemos libertad para pequeños ajustes, no para rediseñar el proceso.")],
  ]),
  P(L("Entrega baseada em valor", "Value-based delivery", "Entrega basada en valor"), 2.1, 3.0, [
    [L("Foco em outcomes", "Focus on outcomes", "Foco en outcomes"), 1.9, 2.9, L("Entregas ainda medidas mais por output do que por impacto real.", "Deliveries still measured more by output than by real impact.", "Las entregas aún se miden más por output que por impacto real."), L("Entregamos o que foi pedido, mas nem sempre medimos se resolveu o problema.", "We deliver what was asked, but we don't always measure whether it solved the problem.", "Entregamos lo que se pidió, pero no siempre medimos si resolvió el problema.")],
    [L("Governança de OKRs", "OKR governance", "Gobernanza de OKRs"), 2.3, 3.1, L("Conexão entre metas individuais e objetivos estratégicos pode ser mais clara.", "The link between individual goals and strategic objectives could be clearer.", "La conexión entre metas individuales y objetivos estratégicos puede ser más clara."), L("Nem sempre está claro como meu trabalho conecta com o resultado da empresa.", "It's not always clear how my work connects to the company's results.", "No siempre está claro cómo mi trabajo se conecta con el resultado de la empresa.")],
  ]),
];

export default {
  slug: "jll",
  home: "outros",          // sem página de case: volta para "Outros projetos" na home
  intro: "jll",            // título, números reais e resultados vêm do card da home (i18n.js)
  client: "JLL",
  title: "Business Agility Transformation",
  meta: {
    title: L("JLL: Business Agility Transformation — Caroline Vieira", "JLL: Business Agility Transformation — Caroline Vieira", "JLL: Business Agility Transformation — Caroline Vieira"),
    description: L(
      "Discovery de Business Agility em equipes da América Latina: framework de cinco perspectivas, metodologia, estudo de caso e priorização. Dashboard com dados ilustrativos.",
      "Business Agility discovery across Latin American teams: five-perspective framework, methodology, case study and prioritization. Dashboard with illustrative data.",
      "Discovery de Business Agility en equipos de América Latina: framework de cinco perspectivas, metodología, estudio de caso y priorización. Dashboard con datos ilustrativos."),
  },
  challenge: L(
    "Como engajar equipes em múltiplos países, conectando a experiência do time (EX) e do cliente (CX), para criar um ecossistema de inovação e agilidade que sustente o crescimento da companhia?",
    "How can we engage teams across multiple countries, connecting employee experience (EX) and customer experience (CX), to build an innovation and agility ecosystem that sustains the company's growth?",
    "¿Cómo involucrar a equipos en múltiples países, conectando la experiencia del equipo (EX) y del cliente (CX), para crear un ecosistema de innovación y agilidad que sostenga el crecimiento de la compañía?"),
  footnote: L(
    "Case ilustrativo construído a partir da estrutura real do projeto: nomes de colaboradores, países específicos e valores numéricos foram substituídos por dados mocados para fins de portfólio.",
    "Illustrative case built from the real project structure: employee names, specific countries and numeric values were replaced with mock data for portfolio purposes.",
    "Caso ilustrativo construido a partir de la estructura real del proyecto: nombres de colaboradores, países específicos y valores numéricos se reemplazaron por datos simulados con fines de portafolio."),

  tabs: [
    {
      id: "overview", label: L("Visão geral", "Overview", "Visión general"),
      blocks: [
        { type: "kpis", title: L("Discovery em números", "Discovery in numbers", "Discovery en números"),
          sub: L("Pesquisa mista, qualitativa e quantitativa, conduzida em múltiplos países da América Latina.", "Mixed research, qualitative and quantitative, carried out in several Latin American countries.", "Investigación mixta, cualitativa y cuantitativa, realizada en múltiples países de América Latina."),
          items: [
            { value: "22", label: L("Entrevistas qualitativas conduzidas", "Qualitative interviews conducted", "Entrevistas cualitativas realizadas") },
            { value: "24", label: L("Participantes na pesquisa de Business Agility", "Business Agility survey participants", "Participantes en la encuesta de Business Agility") },
            { value: "70+", label: L("Perguntas no questionário quantitativo", "Questions in the quantitative survey", "Preguntas en el cuestionario cuantitativo") },
          ] },
        { type: "cards", span: 12, cols: 2, title: L("Papéis envolvidos", "Roles involved", "Roles involucrados"),
          sub: L("Estrutura de equipe do projeto: funções, não indivíduos.", "Project team structure: roles, not individuals.", "Estructura del equipo del proyecto: funciones, no individuos."),
          items: [
            { title: L("Time facilitador", "Facilitation team", "Equipo facilitador"), text: L("Business & Service Design, Head de Design, Agile Coaches e Agile Masters conduzindo entrevistas, workshops e mapeamento de jornadas.", "Business & Service Design, Head of Design, Agile Coaches and Agile Masters running interviews, workshops and journey mapping.", "Business & Service Design, Head de Design, Agile Coaches y Agile Masters conduciendo entrevistas, workshops y mapeo de jornadas.") },
            { title: "Stakeholders", text: L("Liderança executiva, coordenação de operações e times de ponta em diferentes países, com papel ativo na validação de achados.", "Executive leadership, operations coordination and front-line teams in different countries, actively validating findings.", "Liderazgo ejecutivo, coordinación de operaciones y equipos de punta en distintos países, con papel activo en la validación de hallazgos.") },
          ] },
      ],
    },
    {
      id: "framework", label: "Business Agility",
      blocks: [
        { type: "bars", span: 12, spec: {
          kicker: L("Business Agility Framework · escala de 1 a 5", "Business Agility Framework · 1 to 5 scale", "Business Agility Framework · escala de 1 a 5"),
          title: L("As cinco perspectivas ficam abaixo do benchmark; liderança e entrega de valor, mais longe", "All five perspectives sit below the benchmark; leadership and value delivery, furthest", "Las cinco perspectivas quedan por debajo del benchmark; liderazgo y entrega de valor, más lejos"),
          items: PERSPECTIVES.map(p => ({ label: p.name, value: p.score, before: p.bench })),
          beforeLabel: "Benchmark", afterLabel: "JLL", format: { decimals: 1, fixed: true }, max: 5,
          source: SRC, note: L("barra fina: benchmark de mercado · barra grossa: JLL (índice ajustado)", "thin bar: market benchmark · thick bar: JLL (adjusted index)", "barra fina: benchmark de mercado · barra gruesa: JLL (índice ajustado)") } },
        { type: "accordion", span: 12, title: L("Drill-down por subperspectiva", "Drill-down by sub-perspective", "Drill-down por subperspectiva"),
          sub: L("Abra cada perspectiva para ver as notas, os achados e falas ilustrativas.", "Open each perspective to see scores, findings and illustrative quotes.", "Abre cada perspectiva para ver las notas, los hallazgos y frases ilustrativas."),
          items: PERSPECTIVES.map(p => ({
            title: p.name, tag: { pt: `JLL ${p.score.toFixed(1).replace(".", ",")} · benchmark ${p.bench.toFixed(1).replace(".", ",")}`, en: `JLL ${p.score.toFixed(1)} · benchmark ${p.bench.toFixed(1)}`, es: `JLL ${p.score.toFixed(1).replace(".", ",")} · benchmark ${p.bench.toFixed(1).replace(".", ",")}` },
            points: p.sub.map(x => ({ h: x.n, meta: { pt: `JLL ${x.s.toFixed(1).replace(".", ",")} vs. benchmark ${x.b.toFixed(1).replace(".", ",")}`, en: `JLL ${x.s.toFixed(1)} vs. benchmark ${x.b.toFixed(1)}`, es: `JLL ${x.s.toFixed(1).replace(".", ",")} vs. benchmark ${x.b.toFixed(1).replace(".", ",")}` }, p: x.p, q: x.q })),
          })) },
      ],
    },
    {
      id: "method", label: L("Metodologia", "Methodology", "Metodología"),
      blocks: [
        { type: "cards", span: 12, cols: 2, title: L("Pesquisa quantitativa x qualitativa", "Quantitative vs. qualitative research", "Investigación cuantitativa vs. cualitativa"),
          items: [
            { title: L("Pesquisa quantitativa", "Quantitative research", "Investigación cuantitativa"), text: L("Questionário estruturado de Business Agility aplicado a múltiplos países, gerando um índice comparável a benchmark de mercado.", "A structured Business Agility survey applied across several countries, producing an index comparable to a market benchmark.", "Cuestionario estructurado de Business Agility aplicado en múltiples países, generando un índice comparable con un benchmark de mercado.") },
            { title: L("Pesquisa qualitativa", "Qualitative research", "Investigación cualitativa"), text: L("Entrevistas em profundidade para entender o “porquê” por trás dos números: motivação, cultura e barreiras percebidas.", "In-depth interviews to understand the “why” behind the numbers: motivation, culture and perceived barriers.", "Entrevistas en profundidad para entender el “porqué” detrás de los números: motivación, cultura y barreras percibidas.") },
          ] },
        { type: "cards", span: 12, cols: 4, numbered: true, title: "The Steppingstones for Startup Way",
          sub: L("Canvas usado para estruturar cada iniciativa priorizada: adaptação do Lean Startup para planos de transformação.", "Canvas used to structure each prioritized initiative: an adaptation of Lean Startup for transformation plans.", "Canvas usado para estructurar cada iniciativa priorizada: adaptación del Lean Startup para planes de transformación."),
          items: [
            { title: L("Estado futuro", "Future state", "Estado futuro"), text: L("Definir a métrica de sucesso da iniciativa antes de começar.", "Define the initiative's success metric before starting.", "Definir la métrica de éxito de la iniciativa antes de empezar.") },
            { title: L("Estado atual", "Current state", "Estado actual"), text: L("Confirmar onde estamos hoje e qual problema estamos resolvendo.", "Confirm where we are today and which problem we're solving.", "Confirmar dónde estamos hoy y qué problema estamos resolviendo.") },
            { title: "Stakeholders", text: L("Mapear quem precisa ser informado e quem pode ajudar a remover obstáculos.", "Map who needs to be informed and who can help remove obstacles.", "Mapear quién necesita ser informado y quién puede ayudar a remover obstáculos.") },
            { title: L("Métricas de progresso", "Progress metrics", "Métricas de progreso"), text: L("Definir o que será acompanhado para confirmar melhoria desde o início.", "Define what will be tracked to confirm improvement from the start.", "Definir qué se seguirá para confirmar la mejora desde el inicio.") },
            { title: L("Dedicação de pessoas", "People's time", "Dedicación de personas"), text: L("Quem vai dedicar tempo à iniciativa, e quanto: horas por semana ou % do mês.", "Who will dedicate time to the initiative, and how much: hours per week or % of the month.", "Quién dedicará tiempo a la iniciativa, y cuánto: horas por semana o % del mes.") },
            { title: L("Aprendizados necessários", "Needed learning", "Aprendizajes necesarios"), text: L("O que precisamos aprender: não é preciso saber tudo antes de começar.", "What we need to learn: you don't need to know everything before starting.", "Lo que necesitamos aprender: no hace falta saber todo antes de empezar.") },
            { title: L("Riscos e bloqueios", "Risks and blockers", "Riesgos y bloqueos"), text: L("Quais riscos podem impedir a execução da iniciativa.", "Which risks could prevent the initiative from being carried out.", "Qué riesgos pueden impedir la ejecución de la iniciativa.") },
            { title: L("Passos e prazos", "Steps and deadlines", "Pasos y plazos"), text: L("Cada etapa com prazo fixo: “Pense grande, comece pequeno, aprenda rápido”.", "Each step with a fixed deadline: “Think big, start small, learn fast”.", "Cada etapa con plazo fijo: “Piensa en grande, empieza pequeño, aprende rápido”.") },
          ] },
        { type: "cards", span: 12, cols: 2, title: L("Outros frameworks aplicados", "Other frameworks applied", "Otros frameworks aplicados"),
          items: [
            { title: "COM-B Model", text: L("Capability, Opportunity, Motivation, Behavior: usado para diagnosticar o que trava a mudança de comportamento em cada time.", "Capability, Opportunity, Motivation, Behavior: used to diagnose what blocks behavior change in each team.", "Capability, Opportunity, Motivation, Behavior: usado para diagnosticar qué traba el cambio de comportamiento en cada equipo.") },
            { title: "Flight Levels", text: L("Framework para conectar estratégia, coordenação entre times e execução operacional em diferentes “níveis de voo”.", "A framework to connect strategy, cross-team coordination and operational execution at different “flight levels”.", "Framework para conectar estrategia, coordinación entre equipos y ejecución operativa en distintos “niveles de vuelo”.") },
          ] },
      ],
    },
    {
      id: "case", label: L("Estudo de caso", "Case study", "Estudio de caso"),
      blocks: [
        { type: "cards", span: 12, cols: 4, numbered: true, title: "Think Big, Start Small, Learn Fast",
          sub: L("Exemplo pedagógico usado no workshop para ensinar o ciclo Build-Measure-Learn aplicado a uma iniciativa operacional simples.", "A teaching example used in the workshop to show the Build-Measure-Learn cycle applied to a simple operational initiative.", "Ejemplo pedagógico usado en el workshop para enseñar el ciclo Build-Measure-Learn aplicado a una iniciativa operativa simple."),
          items: [
            { title: L("O problema", "The problem", "El problema"), text: L("Um time operacional recebia queixas recorrentes sobre a qualidade de manutenção de um serviço básico: item aparentemente pequeno, mas de alto volume de reclamação.", "An operations team kept getting complaints about the maintenance quality of a basic service: a seemingly small item, but with a high volume of complaints.", "Un equipo operativo recibía quejas recurrentes sobre la calidad de mantenimiento de un servicio básico: un ítem aparentemente pequeño, pero con alto volumen de reclamos.") },
            { title: L("A ideia", "The idea", "La idea"), text: L("A própria equipe de ponta propôs um novo formato de execução, testado por um dia, medindo tempo gasto no modelo atual x no modelo proposto.", "The front-line team itself proposed a new way of working, tested for one day, measuring time spent in the current vs. the proposed model.", "El propio equipo de punta propuso un nuevo formato de ejecución, probado durante un día, midiendo el tiempo en el modelo actual vs. el propuesto.") },
            { title: L("O experimento", "The experiment", "El experimento"), text: L("O piloto de um dia indicou ganho relevante de produtividade e economia de insumos: dado suficiente para propor uma extensão controlada.", "The one-day pilot showed a relevant gain in productivity and savings in supplies: enough data to propose a controlled extension.", "El piloto de un día indicó una ganancia relevante de productividad y ahorro de insumos: dato suficiente para proponer una extensión controlada.") },
            { title: L("A escala", "Scaling", "La escala"), text: L("Após confirmação em unidade piloto, o modelo foi estendido a todas as unidades do cliente, com resultados consistentes.", "After confirmation at a pilot site, the model was extended to all of the client's sites, with consistent results.", "Tras la confirmación en una unidad piloto, el modelo se extendió a todas las unidades del cliente, con resultados consistentes.") },
          ] },
        { type: "kpis", items: [
          { value: "−38%", label: L("Redução de esforço (FTE) projetada", "Projected effort reduction (FTE)", "Reducción de esfuerzo (FTE) proyectada") },
          { value: "−41%", label: L("Redução no uso de insumos", "Reduction in supply use", "Reducción en el uso de insumos") },
          { value: "100%", label: L("Unidades do cliente que adotaram o modelo", "Client sites that adopted the model", "Unidades del cliente que adoptaron el modelo") },
        ] },
      ],
    },
    {
      id: "priority", label: L("Priorização", "Prioritization", "Priorización"),
      blocks: [
        { type: "matrix", span: 7, title: L("Matriz de priorização: benefício x complexidade", "Prioritization matrix: benefit vs. complexity", "Matriz de priorización: beneficio vs. complejidad"),
          sub: L("Iniciativas mapeadas no workshop, cruzando benefício percebido com complexidade real de execução.", "Initiatives mapped in the workshop, crossing perceived benefit with real execution complexity.", "Iniciativas mapeadas en el workshop, cruzando beneficio percibido con complejidad real de ejecución."),
          x: L("complexidade", "complexity", "complejidad"), y: L("benefício", "benefit", "beneficio"),
          quick: L("Quick wins", "Quick wins", "Quick wins"),
          /* posição do dashboard antigo, em % (x = complexidade, y = benefício) */
          points: [[16, 82], [24, 74], [34, 86], [12, 68], [68, 40], [80, 30], [58, 50]] },
        { type: "callout", span: 5, title: L("Leitura da matriz", "Reading the matrix", "Lectura de la matriz"),
          text: L("A maioria das iniciativas priorizadas caiu no quadrante de alto benefício e baixa complexidade: quick wins que a organização conseguiria sustentar sem depender de uma transformação completa primeiro.", "Most prioritized initiatives fell in the high-benefit, low-complexity quadrant: quick wins the organization could sustain without first depending on a full transformation.", "La mayoría de las iniciativas priorizadas cayó en el cuadrante de alto beneficio y baja complejidad: quick wins que la organización podría sostener sin depender primero de una transformación completa.") },
        { type: "cards", span: 12, title: L("Direção definida", "Direction set", "Dirección definida"),
          items: [
            { title: L("Liderança", "Leadership", "Liderazgo"), text: L("Alinhamento entre presidência e vice-presidências sobre o programa transformacional.", "Alignment between the presidency and vice-presidencies on the transformation program.", "Alineación entre la presidencia y las vicepresidencias sobre el programa de transformación.") },
            { title: "Quick wins", text: L("Iniciativas de baixo esforço priorizadas para gerar confiança nas primeiras semanas.", "Low-effort initiatives prioritized to build confidence in the first weeks.", "Iniciativas de bajo esfuerzo priorizadas para generar confianza en las primeras semanas.") },
            { title: L("Próxima etapa", "Next phase", "Próxima etapa"), text: L("Continuidade estruturada para aprofundar a transformação nos países de maior complexidade.", "Structured continuation to deepen the transformation in the most complex countries.", "Continuidad estructurada para profundizar la transformación en los países de mayor complejidad.") },
          ] },
      ],
    },
  ],
};
