/* Dashboard · Novo Nordisk. Conteúdo transcrito do dashboard antigo
   (snazzy-druid-5ad5f8.netlify.app), que já era "case ilustrativo · dados mocados".
   Nada foi acrescentado. EN e ES: tradução a revisar. */
import { L } from "../cases/_text.js";

const SRC = L("Dashboard do discovery", "Discovery dashboard", "Dashboard del discovery");
const DONE = L("Realizada", "Done", "Realizada");
const WAIT = L("Aguardando", "Pending", "Pendiente");
const HIGH = L("Alta", "High", "Alta"), MID = L("Média", "Medium", "Media"), LOW = L("Baixa", "Low", "Baja");
const T = {
  dx: L("Diagnóstico", "Diagnosis", "Diagnóstico"),
  tx: L("Tratamento", "Treatment", "Tratamiento"),
  ed: L("Educação", "Education", "Educación"),
  da: L("Dados", "Data", "Datos"),
  pa: L("Parcerias", "Partnerships", "Alianzas"),
};

export default {
  slug: "novo-nordisk",
  case: "novo-nordisk",
  client: "Novo Nordisk",
  title: L("Discovery Hemofilia Adquirida", "Acquired Hemophilia discovery", "Discovery Hemofilia Adquirida"),
  meta: {
    title: L("Dashboard · Novo Nordisk — Caroline Vieira", "Dashboard · Novo Nordisk — Caroline Vieira", "Dashboard · Novo Nordisk — Caroline Vieira"),
    description: L(
      "Dashboard ilustrativo do discovery de Hemofilia Adquirida: pesquisa, diagnóstico, oportunidades e cenários de priorização nacional.",
      "Illustrative dashboard of the Acquired Hemophilia discovery: research, diagnosis, opportunities and national prioritization scenarios.",
      "Dashboard ilustrativo del discovery de Hemofilia Adquirida: investigación, diagnóstico, oportunidades y escenarios de priorización nacional."),
  },
  challenge: L(
    "Como estruturar uma atuação nacional consultiva e segmentada por prioridade, capaz de acelerar o diagnóstico e o tratamento de uma doença ultrarrara no setor privado, por meio da capacitação de profissionais de saúde?",
    "How can we structure a national, consultative approach segmented by priority, able to speed up diagnosis and treatment of an ultra-rare disease in the private sector, by training health professionals?",
    "¿Cómo estructurar una actuación nacional consultiva y segmentada por prioridad, capaz de acelerar el diagnóstico y el tratamiento de una enfermedad ultrarrara en el sector privado, mediante la capacitación de profesionales de la salud?"),
  footnote: L(
    "Case ilustrativo construído a partir da estrutura real do projeto: instituições, casos individuais e valores numéricos foram substituídos por dados mocados para fins de portfólio.",
    "Illustrative case built from the real project structure: institutions, individual cases and numeric values were replaced with mock data for portfolio purposes.",
    "Caso ilustrativo construido a partir de la estructura real del proyecto: instituciones, casos individuales y valores numéricos se reemplazaron por datos simulados con fines de portafolio."),

  tabs: [
    {
      id: "overview", label: L("Visão geral", "Overview", "Visión general"),
      blocks: [
        { type: "timeline", span: 12, title: L("Linha do tempo do projeto", "Project timeline", "Línea de tiempo del proyecto"),
          items: [
            { label: "Kickoff", meta: L("Semana 1", "Week 1", "Semana 1") },
            { label: "Research", meta: L("Semanas 2–5", "Weeks 2–5", "Semanas 2–5") },
            { label: L("Resultados", "Results", "Resultados"), meta: L("Semana 5", "Week 5", "Semana 5") },
            { label: "Workshop", meta: L("Semana 6", "Week 6", "Semana 6") },
            { label: L("Relatório", "Report", "Informe"), meta: L("Semana 7", "Week 7", "Semana 7") },
            { label: L("Entrega final", "Final delivery", "Entrega final"), meta: L("Semana 8", "Week 8", "Semana 8") },
          ] },
        { type: "kpis", title: L("Metodologia de pesquisa", "Research method", "Metodología de investigación"),
          items: [
            { value: "9", label: L("Entrevistas em profundidade com profissionais de saúde", "In-depth interviews with health professionals", "Entrevistas en profundidad con profesionales de la salud") },
            { value: "18+", label: L("Fontes de desk research cruzadas", "Desk research sources cross-checked", "Fuentes de desk research cruzadas") },
          ] },
        { type: "table", span: 12, title: L("Perfis entrevistados", "Interviewed profiles", "Perfiles entrevistados"),
          sub: L("Diversidade de papéis na jornada do paciente, do diagnóstico ao suporte.", "A range of roles along the patient journey, from diagnosis to support.", "Diversidad de roles en la jornada del paciente, del diagnóstico al soporte."),
          head: [L("Papel", "Role", "Rol"), L("Área", "Area", "Área"), "Status"],
          rows: [
            [L("Diretora de Doenças Raras", "Rare Diseases Director", "Directora de Enfermedades Raras"), "Marketing", DONE],
            [L("Hematologista", "Hematologist", "Hematóloga"), L("Hospital público", "Public hospital", "Hospital público"), DONE],
            [L("Representante comercial", "Sales representative", "Representante comercial"), L("Força de vendas", "Sales force", "Fuerza de ventas"), DONE],
            [L("Hematologista e gestor de laboratório", "Hematologist and lab manager", "Hematólogo y gestor de laboratorio"), L("Laboratório privado", "Private lab", "Laboratorio privado"), DONE],
            [L("Comercial: medicamentos especiais", "Sales: specialty drugs", "Comercial: medicamentos especiales"), L("Indústria farmacêutica", "Pharmaceutical industry", "Industria farmacéutica"), DONE],
            [L("Diretora médica / emergência", "Medical director / emergency", "Directora médica / emergencia"), L("Hospital privado", "Private hospital", "Hospital privado"), DONE],
            [L("Suporte ao paciente", "Patient support", "Soporte al paciente"), L("Programa de apoio", "Support program", "Programa de apoyo"), DONE],
            [L("Logística", "Logistics", "Logística"), L("Distribuidor", "Distributor", "Distribuidor"), WAIT],
            [L("Farmacêutica", "Pharmacist", "Farmacéutica"), L("Hospital privado", "Private hospital", "Hospital privado"), WAIT],
          ],
          status: 2 },
      ],
    },
    {
      id: "diagnosis", label: L("Diagnóstico", "Diagnosis", "Diagnóstico"),
      blocks: [
        { type: "kpis", title: L("Panorama geral", "Overview", "Panorama general"),
          items: [
            { value: "180", label: L("Casos históricos analisados", "Historical cases analyzed", "Casos históricos analizados") },
            { value: "74%", label: L("Possível subdiagnóstico estimado", "Estimated possible underdiagnosis", "Posible subdiagnóstico estimado") },
            { value: "29%", label: L("Casos efetivamente tratados", "Cases actually treated", "Casos efectivamente tratados") },
            { value: "22%", label: L("Casos em um único estado", "Cases in a single state", "Casos en un único estado") },
          ] },
        { type: "bars", span: 12, spec: {
          kicker: L("Cobertura e acesso", "Coverage and access", "Cobertura y acceso"),
          title: L("A rede pública absorve 80% dos casos", "The public network handles 80% of cases", "La red pública absorbe el 80% de los casos"),
          items: [
            { label: L("Casos via rede pública", "Cases via the public network", "Casos vía red pública"), value: 80 },
            { label: L("Casos via setor privado", "Cases via the private sector", "Casos vía sector privado"), value: 20 },
          ], format: { suffix: "%" }, max: 100, source: SRC,
          note: L("O setor privado tem papel desproporcional na confirmação diagnóstica.", "The private sector plays an outsized role in confirming diagnosis.", "El sector privado tiene un papel desproporcionado en la confirmación diagnóstica.") } },
        { type: "accordion", span: 12, title: L("Temas de diagnóstico", "Diagnosis themes", "Temas de diagnóstico"),
          sub: L("Seis frentes de problema identificadas na pesquisa. Abra cada uma.", "Six problem fronts identified in the research. Open each one.", "Seis frentes de problema identificadas en la investigación. Abre cada una."),
          items: [
            { title: T.dx, tag: L("5 causas mapeadas", "5 causes mapped", "5 causas mapeadas"),
              bullets: [
                L("Subdiagnóstico por baixa familiaridade médica: doença ultrarrara, pouco vista fora da hematologia.", "Underdiagnosis due to low medical familiarity: an ultra-rare disease, rarely seen outside hematology.", "Subdiagnóstico por baja familiaridad médica: enfermedad ultrarrara, poco vista fuera de la hematología."),
                L("Ausência de protocolos e alertas laboratoriais nacionais padronizados.", "No standardized national lab protocols or alerts.", "Ausencia de protocolos y alertas de laboratorio nacionales estandarizados."),
                L("Falta de reagentes e kits adequados em laboratórios de menor porte.", "Lack of suitable reagents and kits in smaller labs.", "Falta de reactivos y kits adecuados en laboratorios más pequeños."),
                L("Confusão entre exame alterado por outra causa e sinal real de suspeita.", "Confusion between a test altered by another cause and a real sign of suspicion.", "Confusión entre un examen alterado por otra causa y una señal real de sospecha."),
              ],
              quotes: [
                { q: L("O paciente quase nunca chega direto para o hematologista: chega para um cirurgião, uma emergência, uma maternidade.", "The patient almost never comes straight to the hematologist: they come to a surgeon, an emergency room, a maternity ward.", "El paciente casi nunca llega directo al hematólogo: llega a un cirujano, una emergencia, una maternidad."), s: L("Hematologista, hospital público", "Hematologist, public hospital", "Hematóloga, hospital público") },
                { q: L("Muitos médicos não suspeitam da doença porque simplesmente não sabem que ela existe.", "Many doctors don't suspect the disease because they simply don't know it exists.", "Muchos médicos no sospechan la enfermedad porque simplemente no saben que existe."), s: L("Hematologista, hospital privado", "Hematologist, private hospital", "Hematóloga, hospital privado") },
              ] },
            { title: L("Tratamento e acesso", "Treatment and access", "Tratamiento y acceso"), tag: L("3 barreiras principais", "3 main barriers", "3 barreras principales"),
              bullets: [
                L("Custo elevado do tratamento gera receio de aprovação por parte de hospitais e planos.", "The high cost of treatment makes hospitals and health plans wary of approving it.", "El alto costo del tratamiento genera temor de aprobación por parte de hospitales y planes."),
                L("Autorização de plano de saúde pode levar de 2 a 3 semanas sem judicialização.", "Health plan authorization can take 2 to 3 weeks without legal action.", "La autorización del plan de salud puede tardar de 2 a 3 semanas sin judicialización."),
                L("Farmácias hospitalares evitam manter estoque por risco de vencimento.", "Hospital pharmacies avoid keeping stock due to expiry risk.", "Las farmacias hospitalarias evitan mantener stock por riesgo de vencimiento."),
              ],
              quotes: [{ q: L("Em casos urgentes, já vimos o hospital assumir o custo do tratamento sem esperar autorização do plano.", "In urgent cases, we've seen the hospital take on the treatment cost without waiting for plan authorization.", "En casos urgentes, ya vimos al hospital asumir el costo del tratamiento sin esperar la autorización del plan."), s: L("Diretora médica, hospital privado", "Medical director, private hospital", "Directora médica, hospital privado") }] },
            { title: L("Conhecimento e educação", "Knowledge and education", "Conocimiento y educación"), tag: L("4 lacunas identificadas", "4 gaps identified", "4 brechas identificadas"),
              bullets: [
                L("Hemofilia não é tema aprofundado na graduação nem na residência médica.", "Hemophilia isn't covered in depth in medical school or residency.", "La hemofilia no es un tema profundizado en la carrera ni en la residencia médica."),
                L("Especialistas de outras áreas têm baixo interesse em estudar uma condição tão rara.", "Specialists in other areas have little interest in studying such a rare condition.", "Especialistas de otras áreas tienen bajo interés en estudiar una condición tan rara."),
                L("Enfermagem e farmácia frequentemente desconhecem os sinais da doença.", "Nursing and pharmacy staff often don't know the signs of the disease.", "Enfermería y farmacia con frecuencia desconocen los signos de la enfermedad."),
              ],
              quotes: [{ q: L("Quando começo a falar de inibidor adquirido, já percebo que perco o interesse: o médico talvez nunca veja um caso desses.", "When I start talking about acquired inhibitors, I can tell I lose their interest: the doctor may never see such a case.", "Cuando empiezo a hablar de inhibidor adquirido, ya noto que pierdo el interés: el médico quizá nunca vea un caso así."), s: L("Hematologista, laboratório privado", "Hematologist, private lab", "Hematólogo, laboratorio privado") }] },
            { title: L("Dados e mensuração", "Data and measurement", "Datos y medición"), tag: L("Fonte única inexistente", "No single source", "No existe una fuente única"),
              bullets: [
                L("Coleta de dados feita de forma manual pela força de vendas, sem padrão.", "Data collected manually by the sales force, with no standard.", "Recolección de datos hecha manualmente por la fuerza de ventas, sin estándar."),
                L("Sistema público de notificação não inclui o setor privado.", "The public notification system doesn't include the private sector.", "El sistema público de notificación no incluye al sector privado."),
                L("Dificuldade de mensurar o impacto real de ações educativas.", "Hard to measure the real impact of educational actions.", "Dificultad para medir el impacto real de las acciones educativas."),
              ],
              quotes: [{ q: L("A base que recebemos é praticamente artesanal: cada representante registra do seu jeito.", "The database we receive is practically handmade: each rep records it their own way.", "La base que recibimos es prácticamente artesanal: cada representante registra a su manera."), s: L("Área comercial", "Sales area", "Área comercial") }] },
            { title: L("Estratégia e priorização", "Strategy and prioritization", "Estrategia y priorización"), tag: L("Recursos limitados", "Limited resources", "Recursos limitados"),
              bullets: [
                L("Doença ultrarrara dificulta identificar hospitais estrategicamente prioritários.", "An ultra-rare disease makes it hard to identify strategically priority hospitals.", "Una enfermedad ultrarrara dificulta identificar hospitales estratégicamente prioritarios."),
                L("Recursos limitados exigem segmentação por ondas, não atuação nacional simultânea.", "Limited resources call for segmenting in waves, not acting nationwide at once.", "Los recursos limitados exigen segmentación por olas, no una actuación nacional simultánea."),
                L("Dados de volume hospitalar não refletem necessariamente onde estão os casos reais.", "Hospital volume data doesn't necessarily reflect where the real cases are.", "Los datos de volumen hospitalario no reflejan necesariamente dónde están los casos reales."),
              ],
              quotes: [{ q: L("Não adianta querer fazer tudo: não temos recurso de pessoas nem financeiro para isso.", "There's no point trying to do everything: we don't have the people or the budget for it.", "No sirve querer hacer todo: no tenemos recursos de personas ni financieros para eso."), s: L("Área comercial", "Sales area", "Área comercial") }] },
            { title: L("Suporte ao paciente", "Patient support", "Soporte al paciente"), tag: L("Baixa adesão a programas", "Low program adherence", "Baja adherencia a programas"),
              bullets: [
                L("Programas de suporte existentes têm baixa divulgação entre médicos e pacientes.", "Existing support programs are poorly publicized among doctors and patients.", "Los programas de soporte existentes tienen baja difusión entre médicos y pacientes."),
                L("Recursos de suporte são compartilhados com outras doenças, diluindo atenção.", "Support resources are shared with other diseases, diluting attention.", "Los recursos de soporte se comparten con otras enfermedades, diluyendo la atención."),
                L("Canais de comunicação sobre os programas não chegam à ponta.", "Communication about the programs doesn't reach the front line.", "Los canales de comunicación sobre los programas no llegan a la punta."),
              ],
              quotes: [{ q: L("Ninguém sabia da existência do programa: nem paciente, nem médico.", "Nobody knew the program existed: not the patient, not the doctor.", "Nadie sabía de la existencia del programa: ni el paciente ni el médico."), s: L("Suporte ao paciente", "Patient support", "Soporte al paciente") }] },
          ] },
      ],
    },
    {
      id: "opportunities", label: L("Oportunidades", "Opportunities", "Oportunidades"),
      blocks: [
        { type: "heat", span: 12, title: L("Mapa de calor de oportunidades", "Opportunity heatmap", "Mapa de calor de oportunidades"),
          sub: L("Oportunidades levantadas com os entrevistados, priorizadas por impacto. Filtre por tema.", "Opportunities raised with interviewees, prioritized by impact. Filter by theme.", "Oportunidades levantadas con los entrevistados, priorizadas por impacto. Filtra por tema."),
          filterLabel: L("Tema", "Theme", "Tema"),
          levels: { high: HIGH, mid: MID, low: LOW },
          items: [
            { g: T.dx, text: L("Parcerias e vouchers de exame com laboratórios estratégicos", "Test partnerships and vouchers with strategic labs", "Alianzas y vouchers de examen con laboratorios estratégicos"), level: "high" },
            { g: T.dx, text: L("Treinamento de técnicos de laboratório e alertas de exame alterado", "Lab technician training and altered-test alerts", "Capacitación de técnicos de laboratorio y alertas de examen alterado"), level: "high" },
            { g: T.dx, text: L("Fluxo de notificação de exame alterado em hospitais parceiros", "Altered-test notification flow in partner hospitals", "Flujo de notificación de examen alterado en hospitales aliados"), level: "mid" },
            { g: T.tx, text: L("Materiais práticos sobre doses e fluxo de acesso ao tratamento", "Practical materials on doses and the treatment access flow", "Materiales prácticos sobre dosis y flujo de acceso al tratamiento"), level: "high" },
            { g: T.tx, text: L("Garantir estoque estratégico em distribuidores para emergências", "Ensure strategic stock at distributors for emergencies", "Garantizar stock estratégico en distribuidores para emergencias"), level: "high" },
            { g: T.tx, text: L("Educação de gestores hospitalares sobre urgência da doença", "Educate hospital managers on the disease's urgency", "Educación de gestores hospitalarios sobre la urgencia de la enfermedad"), level: "high" },
            { g: T.tx, text: L("Programas de acesso emergencial em hospitais parceiros", "Emergency access programs in partner hospitals", "Programas de acceso de emergencia en hospitales aliados"), level: "mid" },
            { g: T.ed, text: L("Eventos segmentados para hematologistas e emergencistas", "Targeted events for hematologists and emergency physicians", "Eventos segmentados para hematólogos y emergentólogos"), level: "high" },
            { g: T.ed, text: L("Educação continuada para não especialistas com temas atrativos", "Continuing education for non-specialists with attractive topics", "Educación continua para no especialistas con temas atractivos"), level: "high" },
            { g: T.ed, text: L("Kits digitais de treinamento para multiplicadores locais", "Digital training kits for local multipliers", "Kits digitales de capacitación para multiplicadores locales"), level: "mid" },
            { g: T.ed, text: L("Influenciar currículo de residência via sociedades científicas", "Influence the residency curriculum through scientific societies", "Influir en el currículo de residencia vía sociedades científicas"), level: "low" },
            { g: T.da, text: L("Padronizar coleta de dados da força de vendas em dashboard único", "Standardize sales-force data collection in a single dashboard", "Estandarizar la recolección de datos de la fuerza de ventas en un dashboard único"), level: "high" },
            { g: T.da, text: L("KPIs alinhados à jornada do paciente (tempo até diagnóstico)", "KPIs aligned to the patient journey (time to diagnosis)", "KPIs alineados a la jornada del paciente (tiempo hasta el diagnóstico)"), level: "high" },
            { g: T.pa, text: L("Mapear líderes clínicos regionais como embaixadores da causa", "Map regional clinical leaders as ambassadors for the cause", "Mapear líderes clínicos regionales como embajadores de la causa"), level: "high" },
            { g: T.pa, text: L("Descentralizar eventos nacionais para nível estadual", "Decentralize national events to the state level", "Descentralizar eventos nacionales a nivel estatal"), level: "mid" },
            { g: T.pa, text: L("Casos de sucesso regionais como mini white papers", "Regional success stories as mini white papers", "Casos de éxito regionales como mini white papers"), level: "mid" },
          ] },
      ],
    },
    {
      id: "scenarios", label: L("Cenários", "Scenarios", "Escenarios"),
      blocks: [
        { type: "scenarios", span: 12, title: L("Cenários de priorização nacional", "National prioritization scenarios", "Escenarios de priorización nacional"),
          sub: L("Quatro metodologias de priorização de cidades, cada uma otimizando para um objetivo estratégico diferente.", "Four city-prioritization methods, each optimizing for a different strategic goal.", "Cuatro metodologías de priorización de ciudades, cada una optimizando para un objetivo estratégico distinto."),
          filterLabel: L("Cenário", "Scenario", "Escenario"),
          options: [
            { name: L("Ranking direto", "Direct ranking", "Ranking directo"),
              obj: L("Maximizar objetividade através do ranking de score, priorizando capitais e cidades estratégicas identificadas pela metodologia quantitativa.", "Maximize objectivity through the score ranking, prioritizing capitals and strategic cities identified by the quantitative method.", "Maximizar la objetividad mediante el ranking de score, priorizando capitales y ciudades estratégicas identificadas por la metodología cuantitativa."),
              waves: [
                { t: L("Onda 1", "Wave 1", "Ola 1"), c: "São Paulo, Belo Horizonte, Rio de Janeiro, Porto Alegre" },
                { t: L("Onda 2", "Wave 2", "Ola 2"), c: "Campinas, Brasília, Curitiba, Fortaleza" },
                { t: L("Onda 3", "Wave 3", "Ola 3"), c: "Salvador, Recife, Belém, Goiânia" },
              ] },
            { name: L("Híbrido", "Hybrid", "Híbrido"),
              obj: L("Combinar o ranking quantitativo com agrupamento geográfico inteligente, reduzindo custo logístico e maximizando eficiência operacional.", "Combine the quantitative ranking with smart geographic grouping, cutting logistics cost and maximizing operational efficiency.", "Combinar el ranking cuantitativo con agrupamiento geográfico inteligente, reduciendo costo logístico y maximizando la eficiencia operativa."),
              waves: [
                { t: L("Onda 1 (Sudeste)", "Wave 1 (Southeast)", "Ola 1 (Sudeste)"), c: "São Paulo, Belo Horizonte, Rio de Janeiro, Campinas" },
                { t: L("Onda 2 (Sul)", "Wave 2 (South)", "Ola 2 (Sur)"), c: "Porto Alegre, Curitiba, Florianópolis, Caxias do Sul" },
                { t: L("Onda 3 (Nordeste/Norte/CO)", "Wave 3 (Northeast/North/Center-West)", "Ola 3 (Nordeste/Norte/Centro-Oeste)"), c: "Fortaleza, Salvador, Brasília, Belém" },
              ] },
            { name: L("Equilíbrio regional", "Regional balance", "Equilibrio regional"),
              obj: L("Assegurar representatividade nacional equilibrada, priorizando adesão histórica e influência médica sobre volume bruto de casos.", "Ensure balanced national representation, prioritizing historical adherence and medical influence over raw case volume.", "Asegurar una representatividad nacional equilibrada, priorizando la adhesión histórica y la influencia médica sobre el volumen bruto de casos."),
              waves: [
                { t: L("Onda 1 (score ≥ 3,3)", "Wave 1 (score ≥ 3.3)", "Ola 1 (score ≥ 3,3)"), c: "São Paulo, Rio de Janeiro, Belo Horizonte, Porto Alegre, Brasília, Campinas" },
                { t: L("Onda 2 (score 2,7–3,3)", "Wave 2 (score 2.7–3.3)", "Ola 2 (score 2,7–3,3)"), c: "Fortaleza, Curitiba, Salvador, Recife, Belém" },
                { t: L("Onda 3 (score < 2,7)", "Wave 3 (score < 2.7)", "Ola 3 (score < 2,7)"), c: "Goiânia, Florianópolis, Manaus, Natal, Cuiabá, Campo Grande, Teresina, Blumenau" },
              ] },
            { name: L("Hubs + satélites", "Hubs + satellites", "Hubs + satélites"),
              obj: L("Atuar nas capitais como hubs e incluir cidades do interior próximas com casos já registrados, aproveitando conexões acadêmicas e logísticas.", "Act in the capitals as hubs and include nearby inland cities with recorded cases, leveraging academic and logistics connections.", "Actuar en las capitales como hubs e incluir ciudades del interior cercanas con casos ya registrados, aprovechando conexiones académicas y logísticas."),
              waves: [
                { t: L("Cluster SP", "SP cluster", "Clúster SP"), c: "São Paulo, Campinas, Ribeirão Preto, Botucatu, Jaú" },
                { t: L("Cluster MG", "MG cluster", "Clúster MG"), c: "Belo Horizonte, Contagem, Juiz de Fora, Coronel Fabriciano" },
                { t: L("Cluster Sul", "South cluster", "Clúster Sur"), c: "Porto Alegre, Caxias do Sul, Curitiba, Ponta Grossa" },
              ] },
          ] },
        { type: "table", span: 12, title: L("Comparativo de cenários", "Scenario comparison", "Comparativo de escenarios"),
          head: [L("Cenário", "Scenario", "Escenario"), L("Ponto forte", "Strength", "Punto fuerte"), L("Risco", "Risk", "Riesgo")],
          rows: [
            [L("Ranking direto (score puro)", "Direct ranking (pure score)", "Ranking directo (score puro)"), L("Clareza e fácil justificativa interna", "Clarity and easy internal justification", "Claridad y fácil justificación interna"), L("Pode ignorar polos do interior; foco excessivo no Sudeste", "May ignore inland hubs; excessive focus on the Southeast", "Puede ignorar polos del interior; foco excesivo en el Sudeste")],
            [L("Híbrido", "Hybrid", "Híbrido"), L("Menor custo logístico, execução mais prática", "Lower logistics cost, more practical execution", "Menor costo logístico, ejecución más práctica"), L("Pode atrasar cidades de alto score por questão geográfica", "May delay high-score cities for geographic reasons", "Puede retrasar ciudades de alto score por cuestiones geográficas")],
            [L("Equilíbrio regional", "Regional balance", "Equilibrio regional"), L("Evita concentração em poucos estados", "Avoids concentration in a few states", "Evita la concentración en pocos estados"), L("Pode incluir cidades de baixo score só para balancear a região", "May include low-score cities just to balance the region", "Puede incluir ciudades de bajo score solo para equilibrar la región")],
            [L("Hubs + satélites", "Hubs + satellites", "Hubs + satélites"), L("Aumenta chance real de diagnóstico via conexões acadêmicas locais", "Raises the real chance of diagnosis through local academic connections", "Aumenta la chance real de diagnóstico vía conexiones académicas locales"), L("Mais complexo de comunicar e executar", "More complex to communicate and execute", "Más complejo de comunicar y ejecutar")],
          ] },
      ],
    },
  ],
};
