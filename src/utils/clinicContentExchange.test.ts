import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAgentBriefMarkdown,
  createDefaultClinicContent,
  parseImportedClinicContent,
  serializeClinicContentJson,
} from './clinicContentExchange';

test('serializeClinicContentJson and parseImportedClinicContent round-trip cleanly', () => {
  const original = createDefaultClinicContent();
  original.hero.headline = 'Cuidado neuroafirmativo atualizado pelos agentes.';
  original.faqSection.items.push({
    id: 'novo-faq',
    question: 'Há estacionamento próximo?',
    answer: 'Sim, há vagas na rua tranquila em frente à clínica.',
  });

  const json = serializeClinicContentJson(original);
  const parsed = parseImportedClinicContent(json);

  assert.equal(parsed.ok, true);
  assert.equal(
    parsed.content?.hero.headline,
    'Cuidado neuroafirmativo atualizado pelos agentes.',
  );
  assert.equal(parsed.content?.faqSection.items.length, 5);
});

test('parseImportedClinicContent rejects malformed JSON and unrelated JSON objects', () => {
  assert.equal(parseImportedClinicContent('{invalid').ok, false);
  assert.equal(parseImportedClinicContent('{"foo": "bar"}').ok, false);
  assert.equal(parseImportedClinicContent('[]').ok, false);
});

test('parseImportedClinicContent merges partial updates safely without losing defaults', () => {
  const partial = JSON.stringify({
    hero: { headline: 'Novo título clínico' },
    roomsSection: {
      items: [{ id: 'sala-azul', description: 'Descrição refinada da Sala Azul.' }],
    },
  });

  const result = parseImportedClinicContent(partial);
  assert.equal(result.ok, true);
  assert.equal(result.content?.hero.headline, 'Novo título clínico');
  assert.equal(result.content?.hero.locationBadge, 'Bacacheri · Curitiba, PR');
  const azul = result.content?.roomsSection.items.find((r) => r.id === 'sala-azul');
  assert.equal(azul?.description, 'Descrição refinada da Sala Azul.');
  assert.equal(azul?.name, 'Sala Azul');
});

test('buildAgentBriefMarkdown includes CRP compliance and all major sections', () => {
  const md = buildAgentBriefMarkdown(createDefaultClinicContent());
  assert.match(md, /CRP 08\/30225/);
  assert.match(md, /Sala Vermelha/);
  assert.match(md, /Psicoterapia Individual/);
  assert.match(md, /clinica-cores-conteudo\.json/);
});
