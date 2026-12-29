import {
  CLINIC_INFO,
  CONTACT_TOPICS,
  ContactTopicId,
  PREFERRED_PERIODS,
  ROOMS,
  RoomItem,
} from '../data/clinicData';

export type PreferredPeriod = (typeof PREFERRED_PERIODS)[number];

export type AudienceOption =
  | 'Criança'
  | 'Adolescente'
  | 'Adulto'
  | 'Família / Pais'
  | 'Escola / Empresa'
  | 'Psicólogo(a)';

export const AUDIENCE_OPTIONS: readonly AudienceOption[] = [
  'Criança',
  'Adolescente',
  'Adulto',
  'Família / Pais',
  'Escola / Empresa',
  'Psicólogo(a)',
] as const;

export interface ContactDraft {
  name: string;
  topicId: ContactTopicId;
  roomId: RoomItem['id'] | 'sem-preferencia';
  period: PreferredPeriod;
  audience?: AudienceOption;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function getDefaultAudienceForTopic(topicId: ContactTopicId): AudienceOption {
  switch (topicId) {
    case 'supervisao':
    case 'sublocacao':
      return 'Psicólogo(a)';
    case 'escolas-empresas':
      return 'Escola / Empresa';
    case 'grupos':
      return 'Criança';
    case 'avaliacao':
      return 'Família / Pais';
    default:
      return 'Adulto';
  }
}

export function validateContactDraft(draft: Pick<ContactDraft, 'name'>): ValidationResult {
  const cleaned = draft.name.trim();
  if (!cleaned) {
    return {
      valid: false,
      error: 'Informe seu nome para preparar a mensagem de contato.',
    };
  }
  if (cleaned.length < 2) {
    return {
      valid: false,
      error: 'Digite pelo menos 2 caracteres no campo de nome.',
    };
  }
  return { valid: true };
}

export function resolveRoomLabel(roomId: RoomItem['id'] | 'sem-preferencia'): string {
  if (roomId === 'sem-preferencia') {
    return 'Sem preferência de sala';
  }
  return ROOMS.find((room) => room.id === roomId)?.name ?? 'Sem preferência de sala';
}

export function buildWhatsAppMessage(draft: ContactDraft): string {
  const topic =
    CONTACT_TOPICS.find((item) => item.id === draft.topicId) ?? CONTACT_TOPICS[0];
  const trimmedName = draft.name.trim() || '[seu nome]';
  const lines = [
    `Olá, equipe da ${CLINIC_INFO.name}! Meu nome é ${trimmedName}.`,
    `Assunto: ${topic.label}.`,
  ];

  if (draft.audience) {
    lines.push(`Perfil: ${draft.audience}.`);
  }

  if (topic.showRoomSelect) {
    lines.push(`Sala de interesse: ${resolveRoomLabel(draft.roomId)}.`);
  }

  lines.push(`Melhor período para retorno/horário: ${draft.period}.`);
  lines.push(draft.notes.trim() || topic.defaultGreeting);

  return lines.join('\n');
}

export function buildQuickWhatsAppMessage(draft: {
  name?: string;
  topicId: ContactTopicId;
  roomId?: RoomItem['id'] | 'sem-preferencia';
  period?: PreferredPeriod | '';
  audience?: AudienceOption | '';
  notes?: string;
}): string {
  const topic =
    CONTACT_TOPICS.find((item) => item.id === draft.topicId) ?? CONTACT_TOPICS[0];
  const cleanedName = draft.name?.trim();
  const greeting = cleanedName
    ? `Olá, equipe da ${CLINIC_INFO.name}! Meu nome é ${cleanedName}.`
    : `Olá, equipe da ${CLINIC_INFO.name}!`;

  const lines = [greeting, draft.notes?.trim() || topic.defaultGreeting];

  const metaParts: string[] = [`Assunto: ${topic.label}`];
  if (draft.audience) {
    metaParts.push(`Perfil: ${draft.audience}`);
  }
  if (topic.showRoomSelect && draft.roomId && draft.roomId !== 'sem-preferencia') {
    metaParts.push(`Sala: ${resolveRoomLabel(draft.roomId)}`);
  }
  if (draft.period) {
    metaParts.push(`Período preferido: ${draft.period}`);
  }

  lines.push(metaParts.join(' · '));
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, phone = CLINIC_INFO.whatsappNumber): string {
  const digitsOnly = phone.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
