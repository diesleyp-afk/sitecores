import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuickWhatsAppMessage,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getDefaultAudienceForTopic,
  resolveRoomLabel,
  validateContactDraft,
} from './whatsapp';

test('validateContactDraft rejects empty or single-character names', () => {
  assert.equal(validateContactDraft({ name: '' }).valid, false);
  assert.equal(validateContactDraft({ name: '   ' }).valid, false);
  assert.equal(validateContactDraft({ name: 'A' }).valid, false);
  assert.equal(validateContactDraft({ name: 'Ana' }).valid, true);
});

test('getDefaultAudienceForTopic maps psychologist and institutional topics accurately', () => {
  assert.equal(getDefaultAudienceForTopic('supervisao'), 'Psicólogo(a)');
  assert.equal(getDefaultAudienceForTopic('sublocacao'), 'Psicólogo(a)');
  assert.equal(getDefaultAudienceForTopic('escolas-empresas'), 'Escola / Empresa');
  assert.equal(getDefaultAudienceForTopic('psicoterapia'), 'Adulto');
});

test('resolveRoomLabel returns readable room names', () => {
  assert.equal(resolveRoomLabel('sala-vermelha'), 'Sala Vermelha');
  assert.equal(resolveRoomLabel('sala-azul'), 'Sala Azul');
  assert.equal(resolveRoomLabel('sala-amarela'), 'Sala Amarela');
  assert.equal(resolveRoomLabel('sem-preferencia'), 'Sem preferência de sala');
});

test('buildWhatsAppMessage includes room only for room-related topics and uses default greeting when notes are empty', () => {
  const therapyMsg = buildWhatsAppMessage({
    name: 'Mariana',
    topicId: 'psicoterapia',
    roomId: 'sala-azul',
    period: 'Tarde',
    audience: 'Adulto',
    notes: '',
  });

  assert.match(therapyMsg, /Meu nome é Mariana\./);
  assert.match(therapyMsg, /Assunto: Psicoterapia Individual\./);
  assert.match(therapyMsg, /Perfil: Adulto\./);
  assert.doesNotMatch(therapyMsg, /Sala de interesse:/);
  assert.match(therapyMsg, /Melhor período para retorno\/horário: Tarde\./);

  const visitMsg = buildWhatsAppMessage({
    name: 'Carlos',
    topicId: 'visita',
    roomId: 'sala-azul',
    period: 'Manhã',
    audience: 'Psicólogo(a)',
    notes: 'Quero conhecer a iluminação da sala.',
  });

  assert.match(visitMsg, /Sala de interesse: Sala Azul\./);
  assert.match(visitMsg, /Quero conhecer a iluminação da sala\./);
});

test('buildQuickWhatsAppMessage works cleanly without requiring name or optional fields', () => {
  const fastMsg = buildQuickWhatsAppMessage({
    topicId: 'avaliacao',
    period: 'Manhã',
  });

  assert.match(fastMsg, /^Olá, equipe da Clínica Cores!/);
  assert.doesNotMatch(fastMsg, /\[seu nome\]/);
  assert.match(fastMsg, /Assunto: Avaliação Neuropsicológica/);
  assert.match(fastMsg, /Período preferido: Manhã/);

  const namedMsg = buildQuickWhatsAppMessage({
    name: 'Juliana',
    topicId: 'visita',
    roomId: 'sala-amarela',
    notes: 'Posso passar na quinta à tarde?',
  });

  assert.match(namedMsg, /Meu nome é Juliana\./);
  assert.match(namedMsg, /Sala: Sala Amarela/);
  assert.match(namedMsg, /Posso passar na quinta à tarde\?/);
});

test('buildWhatsAppUrl encodes text and uses official Clínica Cores phone 5541998147938', () => {
  const defaultUrl = buildWhatsAppUrl('Olá Clínica Cores');
  assert.equal(
    defaultUrl,
    'https://wa.me/5541998147938?text=Ol%C3%A1%20Cl%C3%ADnica%20Cores',
  );

  const formattedUrl = buildWhatsAppUrl('Olá Clínica Cores', '+55 (41) 99814-7938');
  assert.equal(
    formattedUrl,
    'https://wa.me/5541998147938?text=Ol%C3%A1%20Cl%C3%ADnica%20Cores',
  );
});
