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
  hours: 'Segunda a sexta, das 8h às 20h · Sábados mediante agendamento',
  hoursShort: 'Seg a sex, 8h às 20h · Sábados sob agendamento',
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
    subtitle: 'Crianças, adolescentes e adultos',
    description:
      'Acompanhamento clínico baseado em evidências para crianças, adolescentes e adultos, respeitando o perfil sensorial e o ritmo de cada pessoa.',
    accent: 'navy',
    icon: 'brain',
    topicId: 'psicoterapia',
  },
  {
    id: 'avaliacao-neuropsicologica',
    title: 'Avaliação Neuropsicológica',
    subtitle: 'Realizada exclusivamente por psicólogos com registro ativo no CRP',
    description:
      'Investigação clínica detalhada e devolutiva clara para famílias e escolas, realizada exclusivamente por psicólogos com registro ativo no CRP.',
    accent: 'terracotta',
    icon: 'clipboard',
    topicId: 'avaliacao',
  },
  {
    id: 'grupos-habilidades-sociais',
    title: 'Grupos de Habilidades Sociais',
    subtitle: 'Convivência e autonomia em pequenos grupos',
    description:
      'Encontros em pequenos grupos com oportunidade de praticar convivência, comunicação e autonomia em ambiente seguro.',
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
      'Palestras, apoio ao plano de adaptação escolar (PEI) e programas de saúde mental no trabalho (norma NR-1).',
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
      'Sala Vermelha — mobiliário baixo, tapete macio e iluminação natural suave para brincar e conviver.',
    description:
      'Espaço amplo e acolhedor preparado para atendimentos lúdicos, infantis e grupos.',
    accent: 'terracotta',
    image: './images/sala-vermelha.jpg',
    imageAlt:
      'Sala Vermelha da Clínica Cores: espaço amplo com estantes de madeira em altura acessível, almofadas em tom terracota e iluminação natural suave.',
    idealFor: [
      'Psicoterapia infantil e lúdica',
      'Grupos de habilidades sociais',
      'Oficinas de convivência em pequenos grupos',
    ],
    sensoryDetails: [
      'Estantes de madeira em altura acessível para autonomia da criança',
      'Tapete macio e almofadas em tecido natural',
      'Iluminação natural difusa com cortinas em linho',
    ],
    capacity: 'Até 6 pessoas em atividades de grupo',
    availabilityNote: 'Disponível para atendimentos da clínica e sublocação em horários livres.',
  },
  {
    id: 'sala-azul',
    name: 'Sala Azul',
    shortCaption:
      'Sala Azul — poltronas confortáveis e luz indireta regulável para sessões tranquilas.',
    description:
      'Ambiente sereno de iluminação confortável para psicoterapia de jovens, adultos e avaliações.',
    accent: 'navy',
    image: './images/sala-azul.jpg',
    imageAlt:
      'Sala Azul da Clínica Cores: consultório sereno com duas poltronas confortáveis, luminária de luz indireta e detalhes em azul-marinho.',
    idealFor: [
      'Psicoterapia de adolescentes e adultos',
      'Sessões de avaliação neuropsicológica',
      'Atendimentos com preferência por baixa estimulação visual',
    ],
    sensoryDetails: [
      'Duas poltronas ergonômicas de apoio confortável',
      'Luminária de luz indireta regulável',
      'Acústica cuidadosa e ambiente reservado',
    ],
    capacity: 'Atendimento individual ou dupla (até 3 pessoas)',
    availabilityNote: 'Disponível por hora ou período fixo para profissionais da saúde mental.',
  },
  {
    id: 'sala-amarela',
    name: 'Sala Amarela',
    shortCaption:
      'Sala Amarela — mesa de apoio, luz natural e atmosfera acolhedora para famílias e supervisões.',
    description:
      'Espaço versátil e luminoso para atendimento clínico, orientação parental e supervisão.',
    accent: 'amber',
    image: './images/sala-amarela.jpg',
    imageAlt:
      'Sala Amarela da Clínica Cores: sala luminosa com mesa de madeira natural, cadeiras ergonômicas, plantas e detalhes em âmbar quente.',
    idealFor: [
      'Orientação parental e acolhimento familiar',
      'Devolutivas e reuniões escolares',
      'Supervisão clínica ("O Bom Psicólogo")',
    ],
    sensoryDetails: [
      'Mesa ampla em madeira natural e cadeiras ergonômicas',
      'Luz natural suave em paleta quente e equilibrada',
      'Internet dedicada para sessões híbridas e supervisões',
    ],
    capacity: 'Até 6 pessoas ao redor da mesa',
    availabilityNote: 'Ideal para reuniões clínicas, devolutivas e supervisões presenciais.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'primeiro-contato',
    question: 'Como funciona o primeiro contato?',
    answer:
      'O atendimento pelo WhatsApp é 100% humano, sem robôs ou mensagens automáticas apressadas. Você conversa diretamente com a nossa equipe para tirar dúvidas sobre horários, perfil do atendimento e acessibilidade antes de agendar.',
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
