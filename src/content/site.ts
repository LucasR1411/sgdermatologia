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
  { id: "clinica", label: "Dermatologia clínica" },
  { id: "estetica", label: "Dermatologia estética" },
  { id: "capilar", label: "Dermatologia capilar" },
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

/** Placeholders — preencher somente com informações fornecidas pela clínica. */
export const PROFESSIONALS: Professional[] = [
  {
    id: "profissional-1",
    name: "[NOME DO PROFISSIONAL 1]",
    role: "[TÍTULO PROFISSIONAL]",
    crm: "CRM: [CRM]",
    rqe: "RQE: [RQE]",
    specialty: "[ESPECIALIDADE]",
    bio: "[BIOGRAFIA]",
    areas: ["[ÁREA DE ATUAÇÃO 1]", "[ÁREA DE ATUAÇÃO 2]", "[ÁREA DE ATUAÇÃO 3]"],
  },
  {
    id: "profissional-2",
    name: "[NOME DO PROFISSIONAL 2]",
    role: "[TÍTULO PROFISSIONAL]",
    crm: "CRM: [CRM]",
    rqe: "RQE: [RQE]",
    specialty: "[ESPECIALIDADE]",
    bio: "[BIOGRAFIA]",
    areas: ["[ÁREA DE ATUAÇÃO 1]", "[ÁREA DE ATUAÇÃO 2]", "[ÁREA DE ATUAÇÃO 3]"],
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
  "As informações apresentadas neste site possuem caráter informativo e não substituem consulta, diagnóstico ou avaliação médica individual.";
