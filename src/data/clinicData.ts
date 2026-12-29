export type AccentTone = 'navy' | 'terracotta' | 'amber' | 'neutral';

export type ContactTopicId =
  | 'psicoterapia'
  | 'avaliacao'
  | 'grupos'
  | 'escolas-empresas'
  | 'supervisao'
  | 'sublocacao'
  | 'visita';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: AccentTone;
  icon: 'brain' | 'clipboard' | 'users' | 'school';
  topicId: ContactTopicId;
  anchorId?: string;
}

export interface RoomItem {
  id: 'sala-vermelha' | 'sala-azul' | 'sala-amarela';
  name: string;
  shortCaption: string;
  description: string;
  accent: Exclude<AccentTone, 'neutral'>;
  image: string;
  imageAlt: string;
  idealFor: string[];
  sensoryDetails: string[];
  capacity: string;
  availabilityNote: string;
}

export interface StructureVideoConfig {
  videoUrl: string;
  heading: string;
  subtitle: string;
  comingSoonTitle: string;
  comingSoonDescription: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactTopic {
  id: ContactTopicId;
  label: string;
  defaultGreeting: string;
  showRoomSelect?: boolean;
}

export const CLINIC_INFO = {
  name: 'Clínica Cores',
  tagline: 'Psicologia e Neurodivergência',
  fullTagline: 'Psicologia, Neurodivergência e Convivência',
  locationShort: 'Av. Paraná, 1634 · Bacacheri, Curitiba',
  addressOfficial: 'Av. Paraná, 1634 · Sala 10 · Bacacheri, Curitiba — PR · CEP 82510-000',
  locationReference:
    'Fácil acesso no Bacacheri, em ambiente tranquilo preparado para conforto sensorial e privacidade.',
  hours: 'Segunda a sexta, das 08h às 20h · Sábados das 08h às 17h (mediante agendamento)',
  hoursShort: 'Seg a sex, 08h–20h · Sábados 08h–17h (sob agendamento)',
  crp: 'Clínica Cores · Resp. Técnico: Diesley Patrick Moraes — CRP 08/30225 · CNPJ 45.160.147/0001-87',
  ethicsNote:
    'Atuação em conformidade com o Código de Ética Profissional do Psicólogo (sem promessas de cura ou garantia de resultados), Resoluções CFP nº 31/2022 e nº 06/2019 e proteção de dados conforme a LGPD.',
  whatsappNumber: '5541998147938',
  whatsappDisplay: '(41) 99814-7938',
  whatsappDirectUrl: 'https://wa.me/5541998147938',
  instagramUrl: 'https://www.instagram.com/clinica_cores/',
  instagramHandle: '@clinica_cores',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Cores+Interven%C3%A7%C3%A3o+Comportamental,+Av.+Paran%C3%A1,+1634,+Bacacheri,+Curitiba+-+PR,+82510-000',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Cl%C3%ADnica+Cores+Interven%C3%A7%C3%A3o+Comportamental,+Av.+Paran%C3%A1,+1634,+Bacacheri,+Curitiba+-+PR,+82510-000',
  logoHeaderImage: './images/logo-clinica-cores-cabecalho.png',
  logoCompleteImage: './images/logo-clinica-cores-completa.png',
  logoAlt: 'Clínica Cores — Psicologia e Habilidades Sociais',
  logoSubtitle: 'Psicologia e Habilidades Sociais',
  heroImage: './images/hero-clinica-cores.jpg',
  heroImageAlt:
    'Espaço real de convivência e acolhimento da Clínica Cores no Bacacheri, com mural colorido nas cores da marca, rede sobre tatame, sofá confortável, plantas, livros e portas das salas Azul e Amarela.',
  hallwayImage: './images/corredor-salas-clinica-cores.jpg',
  hallwayImageAlt:
    'Foto real da área central da Clínica Cores no Bacacheri mostrando os batentes coloridos de acesso às Salas Vermelha, Azul e Amarela.',
};

export const STRUCTURE_VIDEO: StructureVideoConfig = {
  videoUrl: '',
  heading: 'Conheça toda a estrutura da Clínica Cores em vídeo',
  subtitle:
    'Um tour pelos corredores, recepção e salas sensoriais para que você saiba exatamente o que encontrar antes da sua primeira visita.',
  comingSoonTitle: 'Tour em vídeo em produção',
  comingSoonDescription:
    'Estamos finalizando a gravação do tour completo pelo espaço na Av. Paraná, 1634. Enquanto o vídeo não vai ao ar, você pode agendar uma visita presencial tranquila para conhecer as salas sem compromisso.',
  ctaLabel: 'Agendar visita presencial pelo WhatsApp',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'psicoterapia-individual',
    title: 'Psicoterapia Individual',
    subtitle: 'Crianças, adolescentes e adultos (18+)',
    description:
      'Acompanhamento clínico baseado em evidências (ABA, ACT e terapias contextuais), respeitando o perfil sensorial, a autonomia e o ritmo de cada pessoa.',
    accent: 'navy',
    icon: 'brain',
    topicId: 'psicoterapia',
  },
  {
    id: 'avaliacao-neuropsicologica',
    title: 'Avaliação Neuropsicológica',
    subtitle: 'Realizada exclusivamente por psicólogos com registro ativo no CRP',
    description:
      'Iniciada com anamnese prévia para mapear a história clínica antes do plano de avaliação (incluindo protocolo ADOS-2 quando indicado), com devolutiva clara para famílias e escolas.',
    accent: 'terracotta',
    icon: 'clipboard',
    topicId: 'avaliacao',
  },
  {
    id: 'grupos-habilidades-sociais',
    title: 'Grupos de Habilidades Sociais',
    subtitle: 'Infantil, adolescente e adulto · inclui RPG em Cores',
    description:
      'Espaços estruturados e seguros — incluindo encontros de RPG em Cores — para praticar interação social, comunicação e autonomia sem punição.',
    accent: 'amber',
    icon: 'users',
    topicId: 'grupos',
    anchorId: 'grupos',
  },
  {
    id: 'saude-mental-escolas-empresas',
    title: 'Saúde Mental para Escolas e Empresas',
    subtitle: 'Plano de adaptação escolar (PEI) e saúde mental no trabalho (norma NR-1)',
    description:
      'Acompanhamento pedagógico em rotina e plano de adaptação escolar (PEI), além de palestras e programas de saúde mental no trabalho (norma NR-1).',
    accent: 'neutral',
    icon: 'school',
    topicId: 'escolas-empresas',
  },
];

export const ROOMS: RoomItem[] = [
  {
    id: 'sala-vermelha',
    name: 'Sala Vermelha',
    shortCaption:
      'Sala Vermelha — piso de madeira acolhedor, duas poltronas claras, escrivaninha, estante e iluminação quente.',
    description:
      'Recebe todas as faixas etárias e atendimentos, equipada com duas poltronas claras, escrivaninha, estante e iluminação quente.',
    accent: 'terracotta',
    image: './images/sala-vermelha.jpg',
    imageAlt:
      'Sala Vermelha da Clínica Cores: espaço acolhedor preparado para diferentes faixas etárias com iluminação suave e conforto sensorial.',
    idealFor: [
      'Atendimentos clínicos para todas as faixas etárias',
      'Psicoterapia, acolhimento familiar e consultas em poltronas',
      'Sessões que pedem iluminação quente e mesa de apoio',
    ],
    sensoryDetails: [
      'Piso de madeira acolhedor e destaque em tom terracota',
      'Duas poltronas claras confortáveis, escrivaninha e estante',
      'Iluminação quente regulável e ambiente reservado',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, família ou pequenos grupos',
    availabilityNote:
      'Disponível para atendimentos da clínica e coworking clínico (hora avulsa, turnos fixos de 4h ou sábados sob agendamento).',
  },
  {
    id: 'sala-azul',
    name: 'Sala Azul',
    shortCaption:
      'Sala Azul — painéis acústicos em azul-marinho, mesa ergonômica ampla, armários organizados e luz natural.',
    description:
      'Recebe todas as faixas etárias e atendimentos, equipada com painéis acústicos em azul-marinho, mesa ergonômica ampla e luz natural.',
    accent: 'navy',
    image: './images/sala-azul.jpg',
    imageAlt:
      'Sala Azul da Clínica Cores: consultório sereno com conforto acústico, iluminação equilibrada e detalhes em azul-marinho.',
    idealFor: [
      'Atendimentos clínicos para todas as faixas etárias',
      'Avaliação neuropsicológica e atividades em mesa ampla',
      'Supervisão clínica e encontros com baixa estimulação visual',
    ],
    sensoryDetails: [
      'Painéis acústicos em azul-marinho para maior conforto sonoro',
      'Mesa ergonômica ampla e armários organizados',
      'Luz natural equilibrada e internet dedicada para sessões híbridas',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, dupla ou supervisão',
    availabilityNote:
      'Disponível por hora avulsa, turnos fixos de 4h semanais ou sábados sob agendamento.',
  },
  {
    id: 'sala-amarela',
    name: 'Sala Amarela',
    shortCaption:
      'Sala Amarela — revestimento acolchoado suave, tapete sensorial modular, mesinha infantil, almofadas e estante em madeira âmbar.',
    description:
      'Recebe todas as faixas etárias e atendimentos, equipada com tapete sensorial modular, revestimento acolchoado, almofadas e recursos lúdicos.',
    accent: 'amber',
    image: './images/sala-amarela.jpg',
    imageAlt:
      'Sala Amarela da Clínica Cores: ambiente luminoso com recursos sensoriais, madeira em tom âmbar e conforto para todas as idades.',
    idealFor: [
      'Atendimentos para todas as faixas etárias, com recursos lúdicos e sensoriais',
      'Intervenção comportamental, orientação familiar e atividades no tapete',
      'Grupos de habilidades sociais e dinâmicas em movimento',
    ],
    sensoryDetails: [
      'Revestimento acolchoado suave e tapete sensorial modular',
      'Mesinha infantil, almofadas e estante em madeira âmbar',
      'Iluminação suave e circulação livre para conforto sensorial',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, família ou pequenos grupos',
    availabilityNote:
      'Disponível para atendimentos da clínica e profissionais parceiros em horários livres.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'primeiro-contato',
    question: 'Como funciona o primeiro contato?',
    answer:
      'Ao enviar sua mensagem no WhatsApp, você recebe uma saudação inicial padrão para agilizar o contato e, em seguida, nossa equipe responde pessoalmente para tirar dúvidas sobre horários, perfil do atendimento e acessibilidade antes de agendar.',
  },
  {
    id: 'agenda-neuroafirmativa',
    question: 'E se no dia da sessão houver sobrecarga sensorial ou chuva forte?',
    answer:
      'Trabalhamos com agenda neuroafirmativa: quando aplicável ao atendimento, é possível converter a sessão presencial para vídeo com até 2 horas de antecedência em dias de sobrecarga sensorial, chuva forte ou imprevisto logístico.',
  },
  {
    id: 'recibo-nota-fiscal',
    question: 'A clínica emite recibo ou nota fiscal?',
    answer:
      'Sim. Os atendimentos são particulares e emitimos recibo ou nota fiscal com as informações necessárias para organização financeira ou solicitações de reembolso, conforme as regras de cada contrato.',
  },
  {
    id: 'diferenca-clinico-oficinas',
    question: 'Qual a diferença entre atendimento clínico e oficinas/grupos?',
    answer:
      'As oficinas e grupos de habilidades sociais têm foco em convivência, comunicação e autonomia em pequenas turmas. Já a psicoterapia individual e a avaliação neuropsicológica — incluindo a emissão de laudos e documentos psicológicos — são realizadas exclusivamente por psicólogos com registro ativo no CRP.',
  },
  {
    id: 'agendar-visita',
    question: 'Como agendar uma visita para conhecer as salas?',
    answer:
      'Basta enviar uma mensagem pelo WhatsApp informando o melhor dia e horário. Combinamos uma visita tranquila ao espaço no Bacacheri para que você conheça as salas e verifique o conforto sensorial do ambiente sem compromisso.',
  },
];

export const CONTACT_TOPICS: ContactTopic[] = [
  {
    id: 'psicoterapia',
    label: 'Psicoterapia Individual',
    defaultGreeting: 'Gostaria de saber mais sobre horários disponíveis para psicoterapia individual.',
  },
  {
    id: 'avaliacao',
    label: 'Avaliação Neuropsicológica',
    defaultGreeting:
      'Gostaria de informações sobre como funciona o processo de avaliação neuropsicológica.',
  },
  {
    id: 'grupos',
    label: 'Grupos de Habilidades Sociais',
    defaultGreeting:
      'Tenho interesse em conhecer os grupos de habilidades sociais e faixas etárias abertas.',
  },
  {
    id: 'escolas-empresas',
    label: 'Escolas e Empresas — plano de adaptação escolar (PEI) e norma NR-1',
    defaultGreeting:
      'Gostaria de conversar sobre palestras, plano de adaptação escolar (PEI) ou saúde mental no trabalho (norma NR-1).',
  },
  {
    id: 'supervisao',
    label: 'Supervisão Clínica ("O Bom Psicólogo")',
    defaultGreeting:
      'Sou psicólogo(a) e gostaria de saber sobre a supervisão clínica baseada em evidências.',
  },
  {
    id: 'sublocacao',
    label: 'Sublocação de Salas (Coworking Clínico)',
    defaultGreeting:
      'Sou profissional da saúde mental e gostaria de consultar horários e valores de sublocação.',
    showRoomSelect: true,
  },
  {
    id: 'visita',
    label: 'Visita para conhecer as salas',
    defaultGreeting:
      'Gostaria de agendar uma visita tranquila ao espaço no Bacacheri para conhecer as salas.',
    showRoomSelect: true,
  },
];

export const PREFERRED_PERIODS = ['Manhã', 'Tarde', 'Noite', 'Sábado'] as const;

export interface QuickWhatsAppPreset {
  id: string;
  label: string;
  topicId: ContactTopicId;
  message: string;
}

export const QUICK_WHATSAPP_PRESETS: QuickWhatsAppPreset[] = [
  {
    id: 'preset-psicoterapia',
    label: 'Agendar psicoterapia',
    topicId: 'psicoterapia',
    message:
      'Olá, equipe da Clínica Cores! Gostaria de saber sobre horários disponíveis para psicoterapia individual.',
  },
  {
    id: 'preset-avaliacao',
    label: 'Avaliação neuropsicológica',
    topicId: 'avaliacao',
    message:
      'Olá, equipe da Clínica Cores! Gostaria de informações sobre como funciona a avaliação neuropsicológica e a anamnese inicial.',
  },
  {
    id: 'preset-grupos',
    label: 'Grupos / RPG em Cores',
    topicId: 'grupos',
    message:
      'Olá, equipe da Clínica Cores! Tenho interesse em conhecer os grupos de habilidades sociais e o RPG em Cores.',
  },
  {
    id: 'preset-sublocacao',
    label: 'Salas / Sublocação',
    topicId: 'sublocacao',
    message:
      'Olá, equipe da Clínica Cores! Gostaria de conhecer as salas e consultar horários de sublocação no Bacacheri.',
  },
];
