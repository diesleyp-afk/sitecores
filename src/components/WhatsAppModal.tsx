import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck, X } from 'lucide-react';
import {
  CLINIC_INFO,
  CONTACT_TOPICS,
  ContactTopicId,
  PREFERRED_PERIODS,
  ROOMS,
  RoomItem,
} from '../data/clinicData';
import {
  AUDIENCE_OPTIONS,
  AudienceOption,
  PreferredPeriod,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getDefaultAudienceForTopic,
  validateContactDraft,
} from '../utils/whatsapp';

interface WhatsAppModalProps {
  isOpen: boolean;
  initialTopic: ContactTopicId;
  initialRoomId?: RoomItem['id'] | 'sem-preferencia';
  whatsappNumber?: string;
  onClose: () => void;
}

export function WhatsAppModal({
  isOpen,
  initialTopic,
  initialRoomId = 'sem-preferencia',
  whatsappNumber,
  onClose,
}: WhatsAppModalProps) {
  const [topicId, setTopicId] = useState<ContactTopicId>(initialTopic);
  const [roomId, setRoomId] = useState<RoomItem['id'] | 'sem-preferencia'>(initialRoomId);
  const [audience, setAudience] = useState<AudienceOption>(
    getDefaultAudienceForTopic(initialTopic),
  );
  const [name, setName] = useState('');
  const [period, setPeriod] = useState<PreferredPeriod>('Manhã');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTopicId(initialTopic);
      setRoomId(initialRoomId);
      setAudience(getDefaultAudienceForTopic(initialTopic));
      setError('');
      setCopied(false);
      setSubmitted(false);
    }
  }, [isOpen, initialTopic, initialRoomId]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  const activeTopic = useMemo(
    () => CONTACT_TOPICS.find((item) => item.id === topicId) ?? CONTACT_TOPICS[0],
    [topicId],
  );

  const messagePreview = useMemo(
    () =>
      buildWhatsAppMessage({
        name,
        topicId,
        roomId,
        period,
        audience,
        notes,
      }),
    [name, topicId, roomId, period, audience, notes],
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(messagePreview, whatsappNumber),
    [messagePreview, whatsappNumber],
  );

  if (!isOpen) return null;

  const handleTopicChange = (nextTopic: ContactTopicId) => {
    setTopicId(nextTopic);
    setAudience(getDefaultAudienceForTopic(nextTopic));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Não foi possível copiar automaticamente. Selecione o texto da prévia.');
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactDraft({ name });
    if (!validation.valid) {
      setError(validation.error ?? 'Verifique os campos obrigatórios.');
      nameInputRef.current?.focus();
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-graphite-ink/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-xl border border-outline-soft bg-surface-card sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-soft px-6 py-4">
          <div>
            <h2
              id="whatsapp-modal-title"
              className="font-headline text-headline-sm text-graphite-ink"
            >
              Conversar com a equipe no WhatsApp
            </h2>
            <p className="mt-1 font-body text-body-sm text-graphite-muted">
              Atendimento 100% humano, sem robôs. Prepare sua mensagem antes de abrir o WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de contato"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-soft bg-surface-soft text-graphite-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto px-6 py-5">
          {submitted ? (
            <div className="flex flex-col gap-5 py-2">
              <div className="rounded-lg border border-navy-border bg-navy-tint p-5">
                <div className="flex items-center gap-2.5 text-navy-blue">
                  <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-body text-title-md text-graphite-ink">
                    Mensagem pronta para envio
                  </h3>
                </div>
                <p className="mt-2 font-body text-body-sm text-graphite-muted">
                  Agora você pode abrir diretamente no WhatsApp ou copiar o texto abaixo para enviar no horário mais confortável.
                </p>
              </div>

              <div className="rounded-lg border border-outline-soft bg-cream-ground p-4">
                <p className="whitespace-pre-line font-body text-body-sm text-graphite-ink">
                  {messagePreview}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-navy-blue px-5 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>Abrir WhatsApp</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-5 font-body text-label-lg text-graphite-ink transition-colors hover:bg-surface-muted cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-[18px] w-[18px] text-navy-blue" aria-hidden="true" />
                      <span>Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex min-h-[44px] items-center self-start rounded-md font-body text-body-sm font-semibold text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
              >
                Editar mensagem
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-body text-label-sm text-graphite-ink"
                >
                  Seu nome
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'contact-name-error' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Como prefere ser chamado(a)"
                  className={`min-h-[46px] rounded-md border bg-surface-soft px-3.5 font-body text-body-md text-graphite-ink placeholder:text-graphite-muted/60 focus:outline-none focus:ring-2 focus:ring-navy-tint ${
                    error
                      ? 'border-error focus:border-error'
                      : 'border-outline-strong focus:border-navy-blue'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="font-body text-label-sm text-graphite-ink"
                  >
                    Assunto
                  </label>
                  <select
                    id="contact-topic"
                    value={topicId}
                    onChange={(e) => handleTopicChange(e.target.value as ContactTopicId)}
                    className="min-h-[46px] rounded-md border border-outline-strong bg-surface-soft px-3.5 font-body text-body-md text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                  >
                    {CONTACT_TOPICS.map((topic) => (
                      <option key={topic.id} value={topic.id}>
                        {topic.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-audience"
                    className="font-body text-label-sm text-graphite-ink"
                  >
                    Para quem é o contato
                  </label>
                  <select
                    id="contact-audience"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value as AudienceOption)}
                    className="min-h-[46px] rounded-md border border-outline-strong bg-surface-soft px-3.5 font-body text-body-md text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                  >
                    {AUDIENCE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {activeTopic.showRoomSelect && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-room"
                    className="font-body text-label-sm text-graphite-ink"
                  >
                    Sala de interesse
                  </label>
                  <select
                    id="contact-room"
                    value={roomId}
                    onChange={(e) =>
                      setRoomId(e.target.value as RoomItem['id'] | 'sem-preferencia')
                    }
                    className="min-h-[46px] rounded-md border border-outline-strong bg-surface-soft px-3.5 font-body text-body-md text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                  >
                    <option value="sem-preferencia">Sem preferência (quero conhecer todas)</option>
                    {ROOMS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <span className="font-body text-label-sm text-graphite-ink">
                  Melhor período para retorno
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PREFERRED_PERIODS.map((option) => {
                    const selected = period === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPeriod(option)}
                        aria-pressed={selected}
                        className={`min-h-[44px] rounded-md border px-3 font-body text-label-sm transition-colors cursor-pointer ${
                          selected
                            ? 'border-navy-blue bg-navy-tint text-navy-blue'
                            : 'border-outline-soft bg-surface-soft text-graphite-muted hover:bg-surface-muted hover:text-graphite-ink'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-notes"
                  className="font-body text-label-sm text-graphite-ink"
                >
                  Observação breve <span className="font-normal text-graphite-muted">(opcional)</span>
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={activeTopic.defaultGreeting}
                  className="rounded-md border border-outline-strong bg-surface-soft px-3.5 py-2.5 font-body text-body-sm text-graphite-ink placeholder:text-graphite-muted/60 focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                />
              </div>

              <div className="flex items-start gap-2.5 rounded-lg bg-cream-ground p-3.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-navy-blue"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm text-graphite-muted">
                  Por privacidade (LGPD), não é necessário enviar dados clínicos ou laudos por aqui — apenas o assunto e o melhor horário para retorno.
                </p>
              </div>

              {error && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="font-body text-body-sm font-semibold text-error"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`https://wa.me/${whatsappNumber || CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-body-sm font-medium text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue sm:self-auto"
                >
                  <span>Prefere abrir o WhatsApp direto sem preencher?</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-outline-strong bg-surface-card px-5 font-body text-label-lg text-graphite-ink transition-colors hover:bg-surface-muted cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-blue px-6 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                    <span>Preparar mensagem</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
