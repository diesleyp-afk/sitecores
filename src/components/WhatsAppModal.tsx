import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CLINIC_INFO,
  CONTACT_TOPICS,
  ContactTopicId,
  PREFERRED_PERIODS,
  QUICK_WHATSAPP_PRESETS,
  ROOMS,
  RoomItem,
} from '../data/clinicData';
import {
  AUDIENCE_OPTIONS,
  AudienceOption,
  PreferredPeriod,
  buildQuickWhatsAppMessage,
  buildWhatsAppUrl,
  getDefaultAudienceForTopic,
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
  const [period, setPeriod] = useState<PreferredPeriod | ''>('');
  const [customMessage, setCustomMessage] = useState('');
  const [messageEditedManually, setMessageEditedManually] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const sendLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTopicId(initialTopic);
      setRoomId(initialRoomId);
      setAudience(getDefaultAudienceForTopic(initialTopic));
      setMessageEditedManually(false);
      setCustomMessage('');
      setShowDetails(initialRoomId !== 'sem-preferencia');
      setCopied(false);
      setCopyError('');
    }
  }, [isOpen, initialTopic, initialRoomId]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      sendLinkRef.current?.focus();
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

  const generatedMessage = useMemo(
    () =>
      buildQuickWhatsAppMessage({
        name,
        topicId,
        roomId,
        period,
        audience: showDetails ? audience : '',
      }),
    [name, topicId, roomId, period, audience, showDetails],
  );

  const finalMessage = messageEditedManually ? customMessage : generatedMessage;

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(finalMessage.trim() || generatedMessage, whatsappNumber),
    [finalMessage, generatedMessage, whatsappNumber],
  );

  if (!isOpen) return null;

  const handleSelectTopic = (nextTopic: ContactTopicId) => {
    setTopicId(nextTopic);
    setAudience(getDefaultAudienceForTopic(nextTopic));
    setMessageEditedManually(false);
    setCustomMessage('');
  };

  const handleSelectPreset = (presetTopicId: ContactTopicId, presetMessage: string) => {
    setTopicId(presetTopicId);
    setAudience(getDefaultAudienceForTopic(presetTopicId));
    setCustomMessage(presetMessage);
    setMessageEditedManually(true);
    setCopyError('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(finalMessage.trim() || generatedMessage);
      setCopied(true);
      setCopyError('');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError('Não foi possível copiar automaticamente. Você pode selecionar o texto acima.');
    }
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
        <div className="flex items-start justify-between gap-4 border-b border-outline-soft px-5 py-4 sm:px-6">
          <div>
            <h2
              id="whatsapp-modal-title"
              className="font-headline text-headline-sm text-graphite-ink"
            >
              Mensagem rápida no WhatsApp
            </h2>
            <p className="mt-1 font-body text-body-sm text-graphite-muted">
              Escolha um atalho ou envie a mensagem pronta em 1 clique. Após nossa saudação inicial padrão, a equipe responde pessoalmente.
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

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-5">
            {/* Atalhos de 1 clique */}
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-sm text-graphite-ink">
                1. Escolha o assunto (opcional)
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_WHATSAPP_PRESETS.map((preset) => {
                  const isActive =
                    topicId === preset.topicId &&
                    (!messageEditedManually || customMessage === preset.message);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.topicId, preset.message)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-2 font-body text-label-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'border-navy-blue bg-navy-tint text-navy-blue'
                          : 'border-outline-soft bg-surface-soft text-graphite-ink hover:border-outline-strong hover:bg-surface-muted'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Caixa de mensagem pronta e editável */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="whatsapp-quick-message"
                  className="font-body text-label-sm text-graphite-ink"
                >
                  2. Sua mensagem pronta (pode editar se quiser)
                </label>
                {messageEditedManually && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessageEditedManually(false);
                      setCustomMessage('');
                    }}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2.5 font-body text-[14px] leading-snug font-semibold text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
                  >
                    Restaurar texto padrão
                  </button>
                )}
              </div>
              <textarea
                id="whatsapp-quick-message"
                rows={4}
                value={finalMessage}
                onChange={(e) => {
                  setCustomMessage(e.target.value);
                  setMessageEditedManually(true);
                }}
                className="rounded-lg border border-outline-strong bg-cream-ground px-3.5 py-3 font-body text-body-sm text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
              />
            </div>

            {/* Botões de ação imediata — ZERO fricção */}
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a
                ref={sendLinkRef}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-3 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
              >
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Enviar agora no WhatsApp</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-5 py-3 font-body text-label-lg text-graphite-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-[18px] w-[18px] text-navy-blue" aria-hidden="true" />
                    <span>Texto copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            {copyError && (
              <p role="alert" className="font-body text-body-sm font-semibold text-error">
                {copyError}
              </p>
            )}

            {/* Personalização opcional recolhível */}
            <div className="border-t border-outline-soft pt-3">
              <button
                type="button"
                aria-expanded={showDetails}
                onClick={() => setShowDetails((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md font-body text-label-sm text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {showDetails
                    ? 'Ocultar opções adicionais'
                    : 'Quer incluir seu nome, período ou sala específica?'}
                </span>
              </button>

              {showDetails && (
                <div className="mt-3 flex flex-col gap-3.5 rounded-lg border border-outline-soft bg-surface-soft p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="font-body text-label-sm text-graphite-ink"
                      >
                        Seu nome <span className="font-normal text-graphite-muted">(opcional)</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="given-name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setMessageEditedManually(false);
                        }}
                        placeholder="Como prefere ser chamado(a)"
                        className="min-h-[44px] rounded-md border border-outline-strong bg-surface-card px-3 font-body text-body-sm text-graphite-ink placeholder:text-graphite-muted/60 focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-topic"
                        className="font-body text-label-sm text-graphite-ink"
                      >
                        Assunto completo
                      </label>
                      <select
                        id="contact-topic"
                        value={topicId}
                        onChange={(e) => handleSelectTopic(e.target.value as ContactTopicId)}
                        className="min-h-[44px] rounded-md border border-outline-strong bg-surface-card px-3 font-body text-body-sm text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                      >
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic.id} value={topic.id}>
                            {topic.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                        onChange={(e) => {
                          setAudience(e.target.value as AudienceOption);
                          setMessageEditedManually(false);
                        }}
                        className="min-h-[44px] rounded-md border border-outline-strong bg-surface-card px-3 font-body text-body-sm text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                      >
                        {AUDIENCE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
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
                          onChange={(e) => {
                            setRoomId(e.target.value as RoomItem['id'] | 'sem-preferencia');
                            setMessageEditedManually(false);
                          }}
                          className="min-h-[44px] rounded-md border border-outline-strong bg-surface-card px-3 font-body text-body-sm text-graphite-ink focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                        >
                          <option value="sem-preferencia">
                            Sem preferência (quero conhecer todas)
                          </option>
                          {ROOMS.map((room) => (
                            <option key={room.id} value={room.id}>
                              {room.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-body text-label-sm text-graphite-ink">
                      Período preferido para atendimento ou sala
                    </span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PREFERRED_PERIODS.map((option) => {
                        const selected = period === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setPeriod(selected ? '' : option);
                              setMessageEditedManually(false);
                            }}
                            aria-pressed={selected}
                            className={`min-h-[44px] rounded-md border px-3 font-body text-label-sm transition-colors cursor-pointer ${
                              selected
                                ? 'border-navy-blue bg-navy-tint text-navy-blue'
                                : 'border-outline-soft bg-surface-card text-graphite-muted hover:bg-surface-muted hover:text-graphite-ink'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 rounded-lg bg-cream-ground p-3.5">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-navy-blue"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-body text-body-sm text-graphite-muted">
                    Por privacidade (LGPD), não é necessário enviar dados clínicos ou laudos por aqui — apenas o assunto desejado.
                  </p>
                  <a
                    href={`https://wa.me/${whatsappNumber || CLINIC_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 self-start rounded-md font-body text-[14px] leading-snug font-semibold text-navy-blue underline underline-offset-4 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue"
                  >
                    <span>Ou abrir WhatsApp em branco</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <p className="border-t border-outline-soft pt-2 font-body text-body-sm text-graphite-muted">
                {CLINIC_INFO.emergencyNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
