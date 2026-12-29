import { useEffect, useRef } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { RoomItem } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface RoomDetailModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onScheduleVisit: (roomId: RoomItem['id']) => void;
}

const ACCENT_CLASSES: Record<
  RoomItem['accent'],
  { border: string; tintBg: string; dot: string; text: string }
> = {
  terracotta: {
    border: 'border-terracotta-border',
    tintBg: 'bg-terracotta-tint',
    dot: 'bg-terracotta-red',
    text: 'text-terracotta-red',
  },
  navy: {
    border: 'border-navy-border',
    tintBg: 'bg-navy-tint',
    dot: 'bg-navy-blue',
    text: 'text-navy-blue',
  },
  amber: {
    border: 'border-amber-border',
    tintBg: 'bg-amber-tint',
    dot: 'bg-warm-amber',
    text: 'text-warm-amber',
  },
};

export function RoomDetailModal({
  room,
  onClose,
  onScheduleVisit,
}: RoomDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!room) return;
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
  }, [room, onClose]);

  if (!room) return null;

  const accent = ACCENT_CLASSES[room.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-graphite-ink/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-xl border bg-surface-card sm:rounded-xl ${accent.border}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-outline-soft px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className={`h-3 w-3 rounded-full ${accent.dot}`} aria-hidden="true" />
            <h2
              id="room-modal-title"
              className={`font-headline text-headline-sm ${accent.text}`}
            >
              {room.name}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da sala"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-soft bg-surface-soft text-graphite-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <ClinicImage
            src={room.image}
            alt={room.imageAlt}
            fallbackLabel={room.name}
            fallbackTone={room.accent}
            className="mb-5 h-56 w-full rounded-lg object-cover sm:h-64"
          />

          <p className="mb-6 font-body text-body-md text-graphite-muted">
            {room.description}
          </p>

          <div className="grid grid-cols-1 gap-6 border-t border-outline-soft pt-5 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 font-body text-label-sm text-graphite-ink">
                Indicada para
              </h3>
              <ul className="flex flex-col gap-2.5">
                {room.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-graphite-muted"
                  >
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-body text-label-sm text-graphite-ink">
                Conforto sensorial e estrutura
              </h3>
              <ul className="flex flex-col gap-2.5">
                {room.sensoryDetails.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-body text-body-sm text-graphite-muted"
                  >
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`mt-6 rounded-lg p-4 ${accent.tintBg}`}>
            <p className="font-body text-body-sm text-graphite-ink">
              <strong className="font-semibold">Capacidade:</strong> {room.capacity}
            </p>
            <p className="mt-1 font-body text-body-sm text-graphite-muted">
              {room.availabilityNote}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-outline-soft bg-surface-soft px-6 py-4 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-outline-strong bg-surface-card px-5 font-body text-label-lg text-graphite-ink transition-colors hover:bg-surface-muted cursor-pointer"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => onScheduleVisit(room.id)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-blue px-6 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90 cursor-pointer"
          >
            <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span>Consultar esta sala no WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
