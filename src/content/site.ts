/**
 * Conteúdo do site SG Dermatologia.
 *
 * ATENÇÃO: itens marcados como `provisional` são CONTEÚDO PROVISÓRIO e devem ser
 * validados pela clínica antes da publicação. Nada aqui deve ser inventado.
 * Telefones, WhatsApp, horários e dados institucionais são administráveis
 * (tabela `site_settings`) — os valores abaixo são apenas fallback.
 */

export const CLINIC = {
  name: "SG Dermatologia",
  legalName: "MED CLIN SERVIÇOS MÉDICOS LTDA",
  cnpj: "41.999.823/0001-50",
  cnpjNote: "Dado pendente de confirmação administrativa antes da publicação.",
  address: {
    street: "Av. Jornalista Humberto Calderaro, 455",
    complement: "Sala 909 — Edifício Cristal Office Tower",
    city: "Manaus",
    state: "AM",
    country: "BR",
    full: "Av. Jornalista Humberto Calderaro, nº 455, sala 909, Edifício Cristal Office Tower, Manaus — Amazonas",
  },
} as const;

export const MAPS_QUERY = encodeURIComponent(
  "Edifício Cristal Office Tower, Av. Jornalista Humberto Calderaro 455, Manaus - AM",
);

export type ProcedureCategory = "clinica" | "estetica" | "capilar";

export const CATEGORIES: { id: ProcedureCategory; label: string }[] = [
  { id: "capilar", label: "Dermatologia capilar" },
  { id: "clinica", label: "Dermatologia clínica" },
  { id: "estetica", label: "Dermatologia estética" },
];

export type Procedure = {
  title: string;
  category: ProcedureCategory;
  description: string;
  provisional: boolean;
};

export const PROCEDURES: Procedure[] = [
  {
    title: "Acne",
    category: "clinica",
    description:
      "Avaliação e tratamento individualizado das diferentes formas de acne, com protocolos adequados a cada perfil de pele.",
    provisional: true,
  },
  {
    title: "Melasma",
    category: "clinica",
    description:
      "Acompanhamento especializado para manchas de origem hormonal, com abordagem baseada no histórico de cada paciente.",
    provisional: true,
  },
  {
    title: "Rosácea",
    category: "clinica",
    description:
      "Diagnóstico e manejo clínico da rosácea, com orientações para controle dos fatores desencadeantes.",
    provisional: true,
  },
  {
    title: "Dermatites",
    category: "clinica",
    description:
      "Avaliação e tratamento das diversas formas de dermatite, com enfoque na melhora da qualidade de vida.",
    provisional: true,
  },
  {
    title: "Queda de cabelo",
    category: "clinica",
    description:
      "Investigação das causas da queda capilar e elaboração de plano terapêutico individual.",
    provisional: true,
  },
  {
    title: "Alterações nas unhas",
    category: "clinica",
    description:
      "Diagnóstico e tratamento de alterações ungueais de origem infecciosa, inflamatória ou sistêmica.",
    provisional: true,
  },
  {
    title: "Avaliação de pintas e lesões",
    category: "clinica",
    description:
      "Dermatoscopia e acompanhamento de lesões pigmentadas para rastreamento precoce.",
    provisional: true,
  },
  {
    title: "Doenças do couro cabeludo",
    category: "clinica",
    description:
      "Avaliação e tratamento de condições que afetam o couro cabeludo, como seborreia e psoríase.",
    provisional: true,
  },

  {
    title: "Toxina botulínica",
    category: "estetica",
    description:
      "Avaliação da dinâmica facial para definir conduta adequada a cada caso.",
    provisional: true,
  },
  {
    title: "Preenchimento",
    category: "estetica",
    description:
      "Análise das proporções e do contexto individual antes de qualquer conduta.",
    provisional: true,
  },
  {
    title: "Bioestimuladores de colágeno",
    category: "estetica",
    description:
      "Avaliação da qualidade da pele para discutir possibilidades de protocolo.",
    provisional: true,
  },
  {
    title: "Peelings",
    category: "estetica",
    description:
      "Definição do tipo e da intensidade de acordo com a avaliação da pele.",
    provisional: true,
  },
  {
    title: "Microagulhamento",
    category: "estetica",
    description:
      "Protocolo definido após avaliação das características e necessidades da pele.",
    provisional: true,
  },
  {
    title: "Tratamentos para manchas",
    category: "estetica",
    description:
      "Plano construído a partir da avaliação da origem das manchas e da rotina do paciente.",
    provisional: true,
  },
  {
    title: "Protocolos para qualidade da pele",
    category: "estetica",
    description:
      "Combinações de cuidados definidas de forma individual, com acompanhamento.",
    provisional: true,
  },
  {
    title: "Avaliação da queda capilar",
    category: "capilar",
    description:
      "Consulta dedicada à investigação da queda, com histórico clínico detalhado.",
    provisional: true,
  },
  {
    title: "Avaliação do couro cabeludo",
    category: "capilar",
    description:
      "Exame do couro cabeludo e dos fios para orientar o plano de cuidado.",
    provisional: true,
  },
  {
    title: "Protocolos de fortalecimento",
    category: "capilar",
    description:
      "Condutas definidas conforme a avaliação médica e as necessidades de cada paciente.",
    provisional: true,
  },
  {
    title: "Acompanhamento individualizado",
    category: "capilar",
    description:
      "Retornos programados para acompanhar a evolução do quadro capilar.",
    provisional: true,
  },
];

export type Professional = {
  id: "profissional-1" | "profissional-2";
  name: string;
  role: string;
  crm: string;
  rqe: string;
  specialty: string;
  bio: string;
  areas: string[];
};

/** Dados profissionais fornecidos pela clínica. */
export const PROFESSIONALS: Professional[] = [
  {
    id: "profissional-1",
    name: "Dr. Sidharta Gadelha",
    role: "Dermatologista",
    crm: "CRM-AM 9328",
    rqe: "RQE 5425",
    specialty: "Dermatologia clínica e capilar",
    bio: "Médico formado pela Universidade Médica Estatal de Kursk, na Rússia, revalidado pela Universidade Federal de Brasília (UnB). Residência médica em Dermatologia pela Fundação de Medicina Tropical Doutor Heitor Vieira Dourado (FMT-HVD), fellowship em Tricologia pela Universidade de Miami e fellowship em Transplante Capilar em Istambul. Coordenador do ambulatório de Tricologia da Residência médica de Dermatologia na FMT-HVD.",
    areas: ["Dermatologia clínica", "Tricologia", "Dermatologia capilar", "Transplante capilar"],
  },
  {
    id: "profissional-2",
    name: "Dra. Gabriela Dutra",
    role: "Dermatologista",
    crm: "CRM-AM a confirmar",
    rqe: "RQE 5026",
    specialty: "Dermatologia",
    bio: "Coordenadora de Dermatologia do Hospital Delphina. Preceptora FMT · SBD.",
    areas: ["Dermatologia clínica", "Dermatologia estética", "Dermatoscopia"],
  },
];

export const DIFFERENTIALS = [
  {
    title: "Atendimento individualizado",
    text: "Cada paciente recebe um plano construído especificamente para o seu caso.",
  },
  {
    title: "Avaliação médica criteriosa",
    text: "Procedimentos realizados somente após avaliação e indicação médica.",
  },
  {
    title: "Ambiente reservado",
    text: "Espaço projetado para oferecer privacidade e conforto em cada consulta.",
  },
  {
    title: "Protocolos personalizados",
    text: "Abordagem adaptada ao tipo de pele, histórico e objetivos de cada paciente.",
  },
  {
    title: "Localização privilegiada",
    text: "No Cristal Office Tower, referência em Manaus, com fácil acesso.",
  },
];


export const EXPERIENCE_POINTS = [
  "Atendimento com horário reservado",
  "Ambiente confortável",
  "Escuta individualizada",
  "Orientações claras",
  "Plano de cuidado personalizado",
  "Acompanhamento, quando aplicável",
];

export const STEPS = [
  {
    title: "Entre em contato",
    text: "Preencha seus dados e fale com nossa equipe pelo WhatsApp.",
  },
  {
    title: "Conte o que você procura",
    text: "Nossa equipe fará uma primeira identificação da sua necessidade.",
  },
  { title: "Agende sua avaliação", text: "Escolha o melhor dia e horário disponível." },
  {
    title: "Receba uma orientação individualizada",
    text: "O profissional realizará a avaliação e apresentará as possibilidades adequadas ao seu caso.",
  },
];

/** EXEMPLOS DE LAYOUT — não publicar sem depoimentos reais e autorizados. */
export const TESTIMONIAL_PLACEHOLDERS = [
  { initials: "A. M.", rating: 5, text: "[DEPOIMENTO PENDENTE DE COLETA E AUTORIZAÇÃO]", date: "" },
  { initials: "L. S.", rating: 5, text: "[DEPOIMENTO PENDENTE DE COLETA E AUTORIZAÇÃO]", date: "" },
  { initials: "R. C.", rating: 5, text: "[DEPOIMENTO PENDENTE DE COLETA E AUTORIZAÇÃO]", date: "" },
];

export const FAQ = [
  {
    q: "Preciso passar por avaliação antes do procedimento?",
    a: "Sim. Toda indicação depende de avaliação médica individual, que considera o histórico, as características da pele e as necessidades de cada paciente.",
  },
  {
    q: "Como faço para agendar?",
    a: "Preencha o formulário do site e continue a conversa pelo WhatsApp. Nossa equipe orienta as próximas etapas e os horários disponíveis.",
  },
  {
    q: "A clínica atende por convênio?",
    a: "[INFORMAÇÃO PENDENTE DE CONFIRMAÇÃO DA CLÍNICA]",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "[INFORMAÇÃO PENDENTE DE CONFIRMAÇÃO DA CLÍNICA]",
  },
  {
    q: "Posso realizar o procedimento no mesmo dia da avaliação?",
    a: "Depende da avaliação médica. Em algumas situações é possível; em outras, é necessário preparo prévio ou exames complementares.",
  },
  {
    q: "Onde a clínica está localizada?",
    a: `${CLINIC.address.full}.`,
  },
];

export const PERIODS = ["Manhã", "Tarde", "Qualquer horário"];

export const LEAD_STATUSES = [
  "novo",
  "contatado",
  "agendado",
  "compareceu",
  "nao_respondeu",
  "encerrado",
] as const;

export const STATUS_LABELS: Record<string, string> = {
  novo: "Novo",
  contatado: "Contatado",
  agendado: "Agendado",
  compareceu: "Compareceu",
  nao_respondeu: "Não respondeu",
  encerrado: "Encerrado",
};

export const MEDICAL_DISCLAIMER =
  "As informações disponibilizadas no site possuem caráter informativo e não substituem consulta, diagnóstico ou avaliação dermatológica individual.";

/* ==================== Conteúdo do redesenho (jornada cinematográfica) ==================== */

export const MANIFESTO_LINES = [
  "Cada pele tem uma história.",
  "Cada sintoma pode ter diferentes causas.",
  "Cada paciente precisa ser avaliado individualmente.",
  "Por isso, o cuidado começa pela consulta.",
];

export const MANIFESTO_STEPS = [
  "Avaliação.",
  "Diagnóstico.",
  "Orientação.",
  "Acompanhamento.",
];

export const PILLARS = [
  {
    title: "Avaliação médica individualizada",
    text: "A consulta é o ponto de partida: histórico, exame clínico e escuta antes de qualquer conduta.",
  },
  {
    title: "Atendimento personalizado",
    text: "Tempo dedicado a cada paciente, com espaço para dúvidas e explicações claras.",
  },
  {
    title: "Protocolos personalizados",
    text: "Condutas definidas a partir das características da pele, do histórico e do contexto de vida.",
  },
  {
    title: "Ambiente reservado",
    text: "Estrutura pensada para privacidade e conforto em todas as etapas do atendimento.",
  },
  {
    title: "Orientações claras",
    text: "O paciente entende o que está sendo avaliado, indicado e por quê.",
  },
  {
    title: "Acompanhamento",
    text: "Retornos programados para observar a evolução e ajustar o plano de cuidado.",
  },
];

export const AREA_CONTENT: Record<
  ProcedureCategory,
  { label: string; headline: string; text: string; topics: { title: string; text: string }[] }
> = {
  clinica: {
    label: "Dermatologia clínica",
    headline: "Cuidar da pele também\né cuidar da saúde.",
    text: "Investigação, diagnóstico e acompanhamento de condições que afetam pele, unhas e couro cabeludo.",
    topics: [
      { title: "Acne", text: "Avaliação das diferentes formas de acne e definição de conduta individual." },
      { title: "Melasma", text: "Investigação dos fatores envolvidos e acompanhamento contínuo das manchas." },
      { title: "Rosácea", text: "Diagnóstico clínico e orientação sobre fatores desencadeantes." },
      { title: "Dermatites", text: "Avaliação das causas e manejo das diversas formas de dermatite." },
      { title: "Alterações nas unhas", text: "Exame das unhas para identificar causas infecciosas, inflamatórias ou sistêmicas." },
      { title: "Avaliação de pintas e lesões", text: "Exame dermatológico com dermatoscopia e acompanhamento ao longo do tempo." },
      { title: "Doenças do couro cabeludo", text: "Investigação de condições como seborreia e psoríase do couro cabeludo." },
    ],
  },
  capilar: {
    label: "Dermatologia capilar",
    headline: "Entender a causa\nvem antes do tratamento.",
    text: "Avaliação médica do couro cabeludo e dos fios para investigar as causas da queda e orientar o plano de cuidado.",
    topics: [
      { title: "Queda de cabelo", text: "Investigação clínica das causas antes de qualquer indicação." },
      { title: "Alterações do couro cabeludo", text: "Exame do couro cabeludo com apoio de equipamentos dermatológicos." },
      { title: "Dermatite seborreica", text: "Diagnóstico e manejo clínico, com orientação de rotina." },
      { title: "Psoríase", text: "Avaliação das lesões e acompanhamento individual." },
      { title: "Investigação das causas da queda", text: "Histórico, exame clínico e exames complementares quando indicados." },
      { title: "Avaliação individual", text: "Plano de cuidado construído a partir do quadro de cada paciente." },
    ],
  },
  estetica: {
    label: "Dermatologia estética",
    headline: "Resultados começam\ncom uma boa indicação.",
    text: "Procedimentos dermatológicos são indicados de forma individual, considerando características da pele, histórico, necessidades e expectativas de cada paciente.",
    topics: [
      { title: "Avaliação facial", text: "Análise clínica da pele antes de discutir qualquer procedimento." },
      { title: "Indicação individual", text: "A conduta é definida em consulta, com explicação das possibilidades." },
      { title: "Cuidados com a qualidade da pele", text: "Orientações e protocolos definidos conforme a avaliação médica." },
      { title: "Tratamento de manchas", text: "Plano construído a partir da investigação da origem das manchas." },
      { title: "Acompanhamento", text: "Retornos para observar a resposta da pele ao plano indicado." },
    ],
  },
};

export const JOURNEY = [
  { title: "Entre em contato", text: "Fale com a equipe pelo WhatsApp." },
  { title: "Conte o que você procura", text: "A equipe faz uma primeira identificação da sua necessidade." },
  { title: "Agende sua avaliação", text: "Escolha o melhor dia e horário disponível." },
  { title: "Passe pela avaliação dermatológica", text: "Consulta com exame clínico e escuta individual." },
  { title: "Receba seu plano de cuidado", text: "Orientações, indicações e acompanhamento quando necessário." },
];

/** Placeholders — substituir por casos reais autorizados pela clínica. */
export const CASES = [
  {
    complaint: "[QUEIXA PRINCIPAL]",
    approach: "[ABORDAGEM UTILIZADA]",
    time: "[TEMPO DE ACOMPANHAMENTO]",
    sessions: "[Nº DE SESSÕES, QUANDO APLICÁVEL]",
    notes: "[OBSERVAÇÕES]",
  },
  {
    complaint: "[QUEIXA PRINCIPAL]",
    approach: "[ABORDAGEM UTILIZADA]",
    time: "[TEMPO DE ACOMPANHAMENTO]",
    sessions: "[Nº DE SESSÕES, QUANDO APLICÁVEL]",
    notes: "[OBSERVAÇÕES]",
  },
];

export const RESULTS_DISCLAIMER =
  "Resultados variam de acordo com as características individuais de cada paciente.";
