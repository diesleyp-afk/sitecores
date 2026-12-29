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
  instagramTourUrl: string;
  instagramTourLabel: string;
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
  arrivalGuidance:
    'Atendimento na Av. Paraná, 1634 · Sobre Loja 10 · Bacacheri — entrada tranquila e sinalizada para facilitar sua chegada.',
  locationReference:
    'Fácil acesso no Bacacheri, em ambiente tranquilo preparado para conforto sensorial e privacidade.',
  hours: 'Segunda a sexta, das 8h às 20h · Sábados, das 8h às 17h (mediante agendamento)',
  hoursShort: 'Seg a sex, 8h–20h · Sábados, 8h–17h (sob agendamento)',
  crp: 'Clínica Cores · Resp. Técnico: Diesley Patrick Moraes — CRP 08/30225 · CNPJ 45.160.147/0001-87',
  ethicsNote:
    'Atuação em conformidade com o Código de Ética Profissional do Psicólogo (sem promessas de cura ou garantia de resultados), Resoluções CFP nº 31/2022, nº 06/2019 e Res. CFP nº 14/2023, e proteção de dados conforme a LGPD.',
  emergencyNote:
    'Este canal não realiza atendimento de urgência; em crise emocional imediata, procure o SAMU (192), UPA, CAPS ou ligue para o CVV (188).',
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
  instagramTourUrl: 'https://www.instagram.com/reel/DbtuZdbSOML/',
  instagramTourLabel: 'Assistir ao tour no Instagram',
  heading: 'Conheça toda a estrutura da Clínica Cores em vídeo',
  subtitle:
    'Um tour pelos corredores, recepção e salas sensoriais para que você saiba exatamente o que encontrar antes da sua primeira visita.',
  comingSoonTitle: 'Tour completo disponível no Instagram',
  comingSoonDescription:
    'Assista ao tour real pela nossa sede na Av. Paraná, 1634 diretamente no @clinica_cores ou agende uma visita presencial tranquila para conhecer as salas sem compromisso.',
  ctaLabel: 'Agendar visita presencial',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'psicoterapia-individual',
    title: 'Psicoterapia Individual',
    subtitle: 'Crianças, adolescentes e adultos · presencial e online',
    description:
      'Acompanhamento clínico baseado em evidências — Análise do Comportamento Aplicada (ABA), Terapia de Aceitação e Compromisso (ACT) e terapias contextuais —, com acolhimento, vínculo e respeito ao perfil sensorial e ao ritmo de cada pessoa.',
    accent: 'navy',
    icon: 'brain',
    topicId: 'psicoterapia',
  },
  {
    id: 'avaliacao-neuropsicologica',
    title: 'Avaliação Neuropsicológica',
    subtitle: 'Realizada exclusivamente por psicólogos com registro ativo no CRP',
    description:
      'Iniciada com anamnese prévia para mapear a história clínica antes do plano de avaliação, combinando instrumentos psicológicos favoráveis no SATEPSI e protocolo observacional ADOS-2 quando indicado, com devolutiva clara para famílias e escolas.',
    accent: 'terracotta',
    icon: 'clipboard',
    topicId: 'avaliacao',
  },
  {
    id: 'grupos-habilidades-sociais',
    title: 'Habilidades Sociais & Saídas Sociais',
    subtitle: 'Individual ou em grupo · infantil, adolescente e adulto · RPG em Cores',
    description:
      'Protocolos validados em formato individual ou grupos por nível de desenvolvimento, com jogos de tabuleiro e virtuais, RPG em Cores, culinária, artesanato e Saídas Sociais (mercado, cinema, shopping e parques) para autonomia e segurança.',
    accent: 'amber',
    icon: 'users',
    topicId: 'grupos',
    anchorId: 'grupos',
  },
  {
    id: 'saude-mental-escolas-empresas',
    title: 'Saúde Mental para Escolas e Empresas',
    subtitle: 'Adaptação escolar (PEI) e NR-1 (gestão de riscos psicossociais)',
    description:
      'Orientação sobre rotina e inclusão escolar junto a famílias e educadores, além de palestras e programas de saúde mental no trabalho alinhados à NR-1 (gestão de riscos psicossociais).',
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
      'Tapete sensorial em EVA, bola suíça, prateleiras acessíveis e nichos vermelhos.',
    description:
      'Aberta a todas as faixas etárias, combina circulação livre, iluminação suave e recursos de regulação corporal — como tapete sensorial modular, bola suíça e materiais lúdicos ao alcance.',
    accent: 'terracotta',
    image: './images/sala-vermelha.jpg',
    imageAlt:
      'Foto real da Sala Vermelha da Clínica Cores: espaço com tapete sensorial modular colorido em EVA, bola suíça azul, prateleiras acessíveis com materiais lúdicos e sensoriais, estante organizada, nichos hexagonais vermelhos e iluminação suave.',
    idealFor: [
      'Atendimentos clínicos para todas as faixas etárias',
      'Intervenção comportamental, regulação sensorial e atividades no tapete',
      'Sessões que utilizam bola suíça, recursos lúdicos e movimento livre',
    ],
    sensoryDetails: [
      'Tapete sensorial modular colorido (EVA) e bola suíça para regulação corporal',
      'Prateleiras acessíveis com materiais lúdicos, livros e estante organizada',
      'Nichos hexagonais vermelhos, iluminação suave e circulação livre',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, família ou pequenos grupos',
    availabilityNote:
      'Disponível para atendimentos da clínica e coworking clínico — hora avulsa, turnos fixos de 4h ou sábados sob agendamento.',
  },
  {
    id: 'sala-azul',
    name: 'Sala Azul',
    shortCaption:
      'Mesa ampla, estante de jogos e livros, quadro branco, mesinha auxiliar e persiana.',
    description:
      'Aberta a todas as faixas etárias, oferece mesa ampla e luz natural regulável por persiana para avaliações neuropsicológicas, grupos de habilidades sociais, jogos de tabuleiro e RPG em Cores.',
    accent: 'navy',
    image: './images/sala-azul.jpg',
    imageAlt:
      'Foto real da Sala Azul da Clínica Cores: ambiente amplo com mesa branca grande e cadeiras, estante repleta de jogos de tabuleiro e livros, quadro branco na parede, mesinha auxiliar com tampo azul e janela com persiana.',
    idealFor: [
      'Atendimentos clínicos para todas as faixas etárias',
      'Avaliação neuropsicológica, supervisão clínica e atividades em mesa ampla',
      'Grupos de habilidades sociais, jogos de tabuleiro e encontros de RPG em Cores',
    ],
    sensoryDetails: [
      'Mesa ampla com cadeiras confortáveis e mesinha auxiliar de apoio',
      'Estante completa com jogos de tabuleiro, livros e armário fechado organizado',
      'Quadro branco para apoio visual e luz natural regulável com persiana',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, supervisão ou grupos',
    availabilityNote:
      'Disponível para atendimentos da clínica e coworking clínico — hora avulsa, turnos fixos de 4h ou sábados sob agendamento.',
  },
  {
    id: 'sala-amarela',
    name: 'Sala Amarela',
    shortCaption:
      'Duas poltronas confortáveis, armário, prateleiras com plantas e canto lúdico.',
    description:
      'Aberta a todas as faixas etárias, reúne iluminação quente e duas poltronas confortáveis em uma atmosfera calma, com plantas naturais e um canto lúdico organizado para acolher conversas no seu ritmo.',
    accent: 'amber',
    image: './images/sala-amarela.jpg',
    imageAlt:
      'Foto real da Sala Amarela da Clínica Cores: consultório aconchegante com duas poltronas confortáveis, armário branco, prateleiras com plantas naturais, canto lúdico organizado com detalhes em amarelo e iluminação quente suave.',
    idealFor: [
      'Atendimentos clínicos para todas as faixas etárias',
      'Psicoterapia individual, conversas em poltronas e acolhimento familiar',
      'Sessões que combinam conforto aconchegante e canto lúdico organizado',
    ],
    sensoryDetails: [
      'Duas poltronas confortáveis com atmosfera calma e iluminação quente acolhedora',
      'Armário branco fechado e prateleiras altas com plantas naturais',
      'Canto lúdico organizado com materiais acessíveis e detalhes em amarelo',
    ],
    capacity: 'Todas as faixas etárias · atendimento individual, família ou pequenos grupos',
    availabilityNote:
      'Disponível para atendimentos da clínica e coworking clínico — hora avulsa, turnos fixos de 4h ou sábados sob agendamento.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'primeiro-contato',
    question: 'Como funciona o primeiro contato e a primeira consulta?',
    answer:
      'Você envia uma mensagem pelo WhatsApp contando um pouco sobre o que precisa para direcionarmos ao profissional mais adequado. No atendimento infantojuvenil, iniciamos com uma anamnese com os responsáveis sobre histórico e rotina familiar e escolar; para adolescentes e adultos, a primeira sessão prioriza acolhimento, vínculo e objetivos da terapia. Ao final, alinhamos juntos a frequência ideal (em geral semanal no início, podendo evoluir para quinzenal em manutenção), presencial ou online.',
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
      'Sim. Os atendimentos são particulares e emitimos nota fiscal e documentos complementares (como declarações com identificação e CRP do psicólogo responsável) para organização financeira ou solicitações de reembolso, conforme as regras de cada contrato.',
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
    label: 'Escolas e Empresas — adaptação escolar (PEI) e NR-1 (gestão de riscos psicossociais)',
    defaultGreeting:
      'Gostaria de conversar sobre palestras, plano de adaptação escolar (PEI) ou NR-1 (gestão de riscos psicossociais).',
  },
  {
    id: 'supervisao',
    label: 'Supervisão Clínica ("O Bom Psicólogo")',
    defaultGreeting:
      'Sou psicólogo(a) e gostaria de saber sobre a supervisão clínica baseada em evidências.',
  },
  {
    id: 'sublocacao',
    label: 'Coworking Clínico (Cessão de Infraestrutura)',
    defaultGreeting:
      'Sou profissional da saúde mental e gostaria de consultar horários e condições do coworking clínico.',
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
    label: 'Coworking Clínico',
    topicId: 'sublocacao',
    message:
      'Olá, equipe da Clínica Cores! Gostaria de conhecer as salas e consultar horários do coworking clínico no Bacacheri.',
  },
];
