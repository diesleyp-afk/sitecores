import { useState } from 'react';
import { Camera, Clock, ExternalLink, Map as MapIcon, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, ContactTopicId } from '../data/clinicData';
import { ClinicLocationMap } from './ClinicLocationMap';

interface FooterProps {
  onOpenContact: (topic?: ContactTopicId) => void;
  onOpenPrivacy: () => void;
}

type FooterLogoStage = 'complete' | 'header' | 'text';

export function Footer({ onOpenContact, onOpenPrivacy }: FooterProps) {
  const [logoStage, setLogoStage] = useState<FooterLogoStage>('complete');

  const handleLogoError = () => {
    setLogoStage((prev) => (prev === 'complete' ? 'header' : 'text'));
  };

  return (
    <footer
      id="contato"
      className="relative z-10 scroll-mt-24 border-t border-outline-soft/80 bg-surface-card/72 backdrop-blur-[2px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex flex-col items-start gap-2">
              {logoStage === 'text' ? (
                <>
                  <span className="font-headline text-headline-sm text-navy-blue">
                    {CLINIC_INFO.name}
                  </span>
                  <p className="font-body text-label-lg tracking-wide text-graphite-muted">
                    {CLINIC_INFO.logoSubtitle}
                  </p>
                </>
              ) : (
                <>
                  <img
                    src={
                      logoStage === 'complete'
                        ? CLINIC_INFO.logoCompleteImage
                        : CLINIC_INFO.logoHeaderImage
                    }
                    alt={CLINIC_INFO.logoAlt}
                    width={248}
                    height={96}
                    loading="lazy"
                    onError={handleLogoError}
                    className="brand-logo h-20 w-auto object-contain sm:h-24"
                  />
                  {logoStage === 'header' && (
                    <p className="font-body text-label-lg tracking-wide text-navy-blue">
                      {CLINIC_INFO.logoSubtitle}
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-start gap-2 rounded-md py-1 text-graphite-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-blue" aria-hidden="true" />
                <span className="font-body text-body-md text-graphite-ink">
                  {CLINIC_INFO.addressOfficial}
                </span>
              </a>
              <div className="flex items-start gap-2 text-graphite-muted">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-warm-amber" aria-hidden="true" />
                <span className="font-body text-body-sm text-graphite-muted">
                  <span className="sm:hidden">{CLINIC_INFO.hoursShort}</span>
                  <span className="hidden sm:inline">{CLINIC_INFO.hours}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact('psicoterapia')}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-navy-blue px-4 py-2 font-body text-label-sm whitespace-nowrap text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card sm:flex-initial sm:text-label-lg cursor-pointer"
                >
                  <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{CLINIC_INFO.whatsappDisplay}</span>
                </button>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-outline-soft bg-surface-soft px-4 py-2 font-body text-label-sm whitespace-nowrap text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card sm:flex-initial sm:text-label-lg"
                >
                  <Camera className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.instagramHandle}</span>
                </a>
              </div>

              <a
                href={CLINIC_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-body-sm font-medium text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue"
              >
                <span>Ou abrir conversa direta no WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 rounded-lg border border-outline-soft bg-cream-ground p-5 md:p-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-body text-label-sm text-navy-blue">
                  Perfil oficial no Google · Bacacheri
                </span>
                <p className="font-headline text-[1.125rem] leading-snug font-semibold text-graphite-ink">
                  Clínica Cores — Intervenção Comportamental
                </p>
                <p className="font-body text-body-sm text-graphite-ink">
                  {CLINIC_INFO.addressOfficial}
                </p>
                <p className="font-body text-body-sm text-graphite-muted">
                  {CLINIC_INFO.arrivalGuidance}
                </p>
                <p className="font-body text-body-sm text-graphite-muted">
                  {CLINIC_INFO.hours}
                </p>
              </div>

              <ClinicLocationMap />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-4 py-2 font-body text-label-lg whitespace-nowrap text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground"
                >
                  <MapIcon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>Ver perfil no Google</span>
                </a>
                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-outline-soft bg-surface-soft px-4 py-2 font-body text-label-sm whitespace-nowrap text-navy-blue transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground"
                >
                  <MapPin className="h-[16px] w-[16px] shrink-0" aria-hidden="true" />
                  <span>Como chegar</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-outline-soft pt-6 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-1.5">
            <p className="font-mono text-mono-sm tabular-nums text-graphite-ink">
              {CLINIC_INFO.crp}
            </p>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-label-sm text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Aviso de Privacidade (LGPD)</span>
            </button>
          </div>
          <div className="flex max-w-2xl flex-col gap-1.5">
            <p className="font-body text-body-sm text-graphite-muted text-pretty">
              {CLINIC_INFO.ethicsNote}
            </p>
            <p className="font-body text-body-sm text-graphite-muted text-pretty">
              {CLINIC_INFO.emergencyNote}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
