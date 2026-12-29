import {
  CLINIC_INFO,
  FAQ_ITEMS,
  FaqItem,
  ROOMS,
  RoomItem,
  SERVICES,
  ServiceItem,
} from '../data/clinicData';

export interface EditableClinicContent {
  schemaVersion: '1.0';
  updatedAt?: string;
  hero: {
    locationBadge: string;
    headline: string;
    subheadline: string;
    caption: string;
  };
  servicesSection: {
    heading: string;
    description: string;
    items: Pick<ServiceItem, 'id' | 'title' | 'subtitle' | 'description'>[];
  };
  roomsSection: {
    heading: string;
    description: string;
    items: Pick<
      RoomItem,
      'id' | 'name' | 'shortCaption' | 'description' | 'capacity' | 'availabilityNote'
    >[];
  };
  psychologistsSection: {
    eyebrow: string;
    heading: string;
    supervisionTitle: string;
    supervisionDescription: string;
    subleaseTitle: string;
    subleaseDescription: string;
    footerNote: string;
  };
  faqSection: {
    heading: string;
    description: string;
    items: FaqItem[];
  };
  clinicMeta: {
    whatsappNumber: string;
    hours: string;
    locationReference: string;
    crp: string;
    ethicsNote: string;
  };
}

export function createDefaultClinicContent(): EditableClinicContent {
  return {
    schemaVersion: '1.0',
    hero: {
      locationBadge: CLINIC_INFO.locationShort,
      headline: 'Cuidado psicológico baseado em evidências, no seu ritmo.',
      subheadline:
        'Atendimento neuroafirmativo para crianças, adolescentes, adultos e famílias no Bacacheri, Curitiba — com escuta ética, ambiente confortável e atendimento humano desde a primeira mensagem.',
      caption: 'Espaço pensado para conforto sensorial, luz natural e acolhimento tranquilo.',
    },
    servicesSection: {
      heading: 'Como podemos ajudar',
      description:
        'Frentes de cuidado e convivência estruturadas com rigor técnico, respeito à neurodiversidade e linguagem clara para cada etapa.',
      items: SERVICES.map(({ id, title, subtitle, description }) => ({
        id,
        title,
        subtitle,
        description,
      })),
    },
    roomsSection: {
      heading: 'Conheça nossas salas',
      description:
        'Três ambientes preparados no Bacacheri com iluminação confortável, acústica cuidadosa e identidade própria.',
      items: ROOMS.map(
        ({ id, name, shortCaption, description, capacity, availabilityNote }) => ({
          id,
          name,
          shortCaption,
          description,
          capacity,
          availabilityNote,
        }),
      ),
    },
    psychologistsSection: {
      eyebrow: 'Para Psicólogos',
      heading: 'Supervisão e Sublocação de Salas',
      supervisionTitle: 'Supervisão Clínica ("O Bom Psicólogo")',
      supervisionDescription:
        'Acompanhamento técnico de casos e prática clínica baseada em evidências.',
      subleaseTitle: 'Sublocação de Salas (Coworking Clínico)',
      subleaseDescription:
        'Estrutura pronta no Bacacheri para profissionais da saúde mental atenderem com conforto e privacidade.',
      footerNote:
        'Turnos flexíveis por hora ou período, com recepção acolhedora e internet dedicada.',
    },
    faqSection: {
      heading: 'Perguntas Frequentes',
      description:
        'Respostas diretas para você saber o que esperar antes do primeiro contato.',
      items: FAQ_ITEMS.map((item) => ({ ...item })),
    },
    clinicMeta: {
      whatsappNumber: CLINIC_INFO.whatsappNumber,
      hours: CLINIC_INFO.hours,
      locationReference: CLINIC_INFO.locationReference,
      crp: CLINIC_INFO.crp,
      ethicsNote: CLINIC_INFO.ethicsNote,
    },
  };
}

export function serializeClinicContentJson(content: EditableClinicContent): string {
  return JSON.stringify(
    {
      ...content,
      updatedAt: new Date().toISOString(),
    },
    null,
    2,
  );
}

export function buildAgentBriefMarkdown(content: EditableClinicContent): string {
  const serviceLines = content.servicesSection.items
    .map((s) => `- **${s.title}** (${s.subtitle}): ${s.description}`)
    .join('\n');

  const roomLines = content.roomsSection.items
    .map((r) => `- **${r.name}**: ${r.description} | Capacidade: ${r.capacity}`)
    .join('\n');

  const faqLines = content.faqSection.items
    .map((f) => `### ${f.question}\n${f.answer}`)
    .join('\n\n');

  return [
    '# Clínica Cores — Briefing Estruturado para Refinamento por Agentes',
    '',
    'Este documento acompanha o arquivo `clinica-cores-conteudo.json`.',
    'Para atualizar o aplicativo automaticamente, sua rede de agentes pode editar os textos no arquivo JSON mantendo as chaves originais e salvá-lo no Google Drive. Depois, clique em **Aplicar JSON no site** dentro do painel Google Drive do app.',
    '',
    '## Diretrizes Éticas e de Tom (Obrigatório)',
    '- Psicologia baseada em evidências e atendimento neuroafirmativo.',
    '- Respeito estrito ao Código de Ética Profissional do Psicólogo (sem promessas de cura ou garantia de resultados) e conformidade LGPD.',
    `- Registro técnico: ${content.clinicMeta.crp}`,
    '',
    '## 1. Hero',
    `- **Localização:** ${content.hero.locationBadge}`,
    `- **Título:** ${content.hero.headline}`,
    `- **Subtítulo:** ${content.hero.subheadline}`,
    `- **Legenda:** ${content.hero.caption}`,
    '',
    `## 2. ${content.servicesSection.heading}`,
    content.servicesSection.description,
    '',
    serviceLines,
    '',
    `## 3. ${content.roomsSection.heading}`,
    content.roomsSection.description,
    '',
    roomLines,
    '',
    `## 4. ${content.psychologistsSection.eyebrow} — ${content.psychologistsSection.heading}`,
    `- **${content.psychologistsSection.supervisionTitle}:** ${content.psychologistsSection.supervisionDescription}`,
    `- **${content.psychologistsSection.subleaseTitle}:** ${content.psychologistsSection.subleaseDescription}`,
    `- **Nota:** ${content.psychologistsSection.footerNote}`,
    '',
    `## 5. ${content.faqSection.heading}`,
    faqLines,
    '',
  ].join('\n');
}

export interface ParseClinicContentResult {
  ok: boolean;
  content?: EditableClinicContent;
  error?: string;
}

function asNonEmptyString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
}

export function parseImportedClinicContent(
  rawText: string,
  base: EditableClinicContent = createDefaultClinicContent(),
): ParseClinicContentResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: 'O arquivo selecionado não é um JSON válido da Clínica Cores.',
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      error: 'Estrutura JSON inválida. Esperado um objeto de conteúdo da Clínica Cores.',
    };
  }

  const record = parsed as Record<string, unknown>;
  const hasKnownSection =
    'hero' in record ||
    'servicesSection' in record ||
    'roomsSection' in record ||
    'psychologistsSection' in record ||
    'faqSection' in record ||
    'clinicMeta' in record;

  if (!hasKnownSection) {
    return {
      ok: false,
      error:
        'Este JSON não contém campos reconhecidos da Clínica Cores (hero, servicesSection, roomsSection, faqSection).',
    };
  }

  const heroObj = (record.hero ?? {}) as Record<string, unknown>;
  const servicesObj = (record.servicesSection ?? {}) as Record<string, unknown>;
  const roomsObj = (record.roomsSection ?? {}) as Record<string, unknown>;
  const psychObj = (record.psychologistsSection ?? {}) as Record<string, unknown>;
  const faqObj = (record.faqSection ?? {}) as Record<string, unknown>;
  const metaObj = (record.clinicMeta ?? {}) as Record<string, unknown>;

  const rawServiceItems = Array.isArray(servicesObj.items) ? servicesObj.items : [];
  const mergedServices = base.servicesSection.items.map((defItem) => {
    const match = rawServiceItems.find(
      (item) => item && typeof item === 'object' && (item as { id?: string }).id === defItem.id,
    ) as Record<string, unknown> | undefined;
    if (!match) return defItem;
    return {
      id: defItem.id,
      title: asNonEmptyString(match.title, defItem.title),
      subtitle: asNonEmptyString(match.subtitle, defItem.subtitle),
      description: asNonEmptyString(match.description, defItem.description),
    };
  });

  const rawRoomItems = Array.isArray(roomsObj.items) ? roomsObj.items : [];
  const mergedRooms = base.roomsSection.items.map((defRoom) => {
    const match = rawRoomItems.find(
      (item) => item && typeof item === 'object' && (item as { id?: string }).id === defRoom.id,
    ) as Record<string, unknown> | undefined;
    if (!match) return defRoom;
    return {
      id: defRoom.id,
      name: asNonEmptyString(match.name, defRoom.name),
      shortCaption: asNonEmptyString(match.shortCaption, defRoom.shortCaption),
      description: asNonEmptyString(match.description, defRoom.description),
      capacity: asNonEmptyString(match.capacity, defRoom.capacity),
      availabilityNote: asNonEmptyString(match.availabilityNote, defRoom.availabilityNote),
    };
  });

  const rawFaqItems = Array.isArray(faqObj.items)
    ? faqObj.items
        .filter(
          (item): item is Record<string, unknown> =>
            Boolean(item) && typeof item === 'object',
        )
        .map((item, idx) => ({
          id: asNonEmptyString(item.id, `faq-import-${idx + 1}`),
          question: asNonEmptyString(item.question, ''),
          answer: asNonEmptyString(item.answer, ''),
        }))
        .filter((item) => item.question.length > 0 && item.answer.length > 0)
    : [];

  return {
    ok: true,
    content: {
      schemaVersion: '1.0',
      updatedAt:
        typeof record.updatedAt === 'string' ? record.updatedAt : new Date().toISOString(),
      hero: {
        locationBadge: asNonEmptyString(heroObj.locationBadge, base.hero.locationBadge),
        headline: asNonEmptyString(heroObj.headline, base.hero.headline),
        subheadline: asNonEmptyString(heroObj.subheadline, base.hero.subheadline),
        caption: asNonEmptyString(heroObj.caption, base.hero.caption),
      },
      servicesSection: {
        heading: asNonEmptyString(servicesObj.heading, base.servicesSection.heading),
        description: asNonEmptyString(
          servicesObj.description,
          base.servicesSection.description,
        ),
        items: mergedServices,
      },
      roomsSection: {
        heading: asNonEmptyString(roomsObj.heading, base.roomsSection.heading),
        description: asNonEmptyString(roomsObj.description, base.roomsSection.description),
        items: mergedRooms,
      },
      psychologistsSection: {
        eyebrow: asNonEmptyString(psychObj.eyebrow, base.psychologistsSection.eyebrow),
        heading: asNonEmptyString(psychObj.heading, base.psychologistsSection.heading),
        supervisionTitle: asNonEmptyString(
          psychObj.supervisionTitle,
          base.psychologistsSection.supervisionTitle,
        ),
        supervisionDescription: asNonEmptyString(
          psychObj.supervisionDescription,
          base.psychologistsSection.supervisionDescription,
        ),
        subleaseTitle: asNonEmptyString(
          psychObj.subleaseTitle,
          base.psychologistsSection.subleaseTitle,
        ),
        subleaseDescription: asNonEmptyString(
          psychObj.subleaseDescription,
          base.psychologistsSection.subleaseDescription,
        ),
        footerNote: asNonEmptyString(
          psychObj.footerNote,
          base.psychologistsSection.footerNote,
        ),
      },
      faqSection: {
        heading: asNonEmptyString(faqObj.heading, base.faqSection.heading),
        description: asNonEmptyString(faqObj.description, base.faqSection.description),
        items: rawFaqItems.length > 0 ? rawFaqItems : base.faqSection.items,
      },
      clinicMeta: {
        whatsappNumber: asNonEmptyString(
          metaObj.whatsappNumber,
          base.clinicMeta.whatsappNumber,
        ),
        hours: asNonEmptyString(metaObj.hours, base.clinicMeta.hours),
        locationReference: asNonEmptyString(
          metaObj.locationReference,
          base.clinicMeta.locationReference,
        ),
        crp: asNonEmptyString(metaObj.crp, base.clinicMeta.crp),
        ethicsNote: asNonEmptyString(metaObj.ethicsNote, base.clinicMeta.ethicsNote),
      },
    },
  };
}
