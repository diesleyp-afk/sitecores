import { useEffect, useRef } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface PrivacyNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyNoticeModal({ isOpen, onClose }: PrivacyNoticeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-graphite-ink/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-xl border border-outline-soft bg-surface-card sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-soft px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy-tint text-navy-blue"
              aria-hidden="true"
            >
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="privacy-modal-title"
                className="font-headline text-headline-sm text-graphite-ink"
              >
                Aviso de Privacidade (LGPD)
              </h2>
              <p className="font-body text-body-sm text-graphite-muted">
                Transparência simples sobre como este site funciona
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso de privacidade"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-soft bg-surface-soft text-graphite-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5 font-body text-body-md text-graphite-muted sm:px-6">
          <p className="text-pretty">
            Este site institucional da <strong className="font-semibold text-graphite-ink">Clínica Cores</strong> é 100% estático: <strong className="font-semibold text-graphite-ink">não utilizamos cookies de rastreamento</strong>, pixels de publicidade nem armazenamos dados pessoais, prontuários ou mensagens em servidor próprio. Caso você ative o <strong className="font-semibold text-graphite-ink">Modo Relaxante</strong> ou o <strong className="font-semibold text-graphite-ink">Modo Noturno</strong>, apenas essa preferência visual fica salva localmente no seu navegador (sem cookies e sem envio a servidores).
          </p>

          <p className="text-pretty">
            Quando você escolhe um atalho ou escreve uma mensagem para abrir o <strong className="font-semibold text-graphite-ink">WhatsApp</strong>, o texto é preparado apenas no seu navegador e enviado voluntariamente por você no aplicativo oficial. Por segurança e privacidade, não é necessário enviar laudos ou dados clínicos sensíveis nesse primeiro contato.
          </p>

          <p className="text-pretty">
            O carregamento opcional do mapa interativo e os links externos para <strong className="font-semibold text-graphite-ink">Google Maps</strong>, <strong className="font-semibold text-graphite-ink">WhatsApp</strong> e <strong className="font-semibold text-graphite-ink">Instagram</strong> seguem as políticas de privacidade e os termos de uso dessas plataformas.
          </p>

          <div className="rounded-lg border border-outline-soft bg-cream-ground p-4">
            <p className="font-body text-label-sm text-graphite-ink">
              Dúvidas sobre privacidade ou proteção de dados?
            </p>
            <p className="mt-1 font-body text-body-sm text-graphite-muted">
              {CLINIC_INFO.crp}
            </p>
            <p className="mt-1 font-body text-body-sm text-graphite-muted">
              {CLINIC_INFO.addressOfficial}
            </p>
            <a
              href={CLINIC_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 font-body text-label-sm text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue"
            >
              <span>Falar pelo WhatsApp oficial {CLINIC_INFO.whatsappDisplay}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex justify-end border-t border-outline-soft bg-surface-soft px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-navy-blue px-6 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
