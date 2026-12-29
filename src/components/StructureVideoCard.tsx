import { ExternalLink, Film, MessageCircle, Video } from 'lucide-react';
import { STRUCTURE_VIDEO } from '../data/clinicData';
import { resolveStructureVideo } from '../utils/video';

interface StructureVideoCardProps {
  onScheduleVisit: () => void;
}

export function StructureVideoCard({ onScheduleVisit }: StructureVideoCardProps) {
  const resolved = resolveStructureVideo(STRUCTURE_VIDEO.videoUrl);

  return (
    <article
      aria-labelledby="estrutura-video-heading"
      className="mt-6 rounded-xl border border-outline-soft bg-surface-card p-6 md:mt-8 md:p-8"
    >
      <div className="mb-5 flex flex-col gap-1.5 max-w-2xl">
        <span className="font-body text-label-sm text-navy-blue">
          Tour pelo espaço · Bacacheri
        </span>
        <h3
          id="estrutura-video-heading"
          className="font-headline text-headline-sm text-graphite-ink md:text-[26px]"
        >
          {STRUCTURE_VIDEO.heading}
        </h3>
        <p className="font-body text-body-md text-graphite-muted text-pretty">
          {STRUCTURE_VIDEO.subtitle}
        </p>
      </div>

      {resolved.kind === 'empty' ? (
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-outline-soft bg-cream-ground p-6 lg:flex-row lg:items-center md:p-8">
          <div className="flex items-start gap-4 max-w-2xl">
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy-tint text-navy-blue"
              aria-hidden="true"
            >
              <Video className="h-6 w-6" />
            </span>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 shrink-0 text-warm-amber" aria-hidden="true" />
                <span className="font-body text-label-sm text-warm-amber">
                  {STRUCTURE_VIDEO.comingSoonTitle}
                </span>
              </div>
              <p className="font-body text-body-md text-graphite-muted text-pretty">
                {STRUCTURE_VIDEO.comingSoonDescription}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:shrink-0">
            <a
              href={STRUCTURE_VIDEO.instagramTourUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-3 font-body text-label-lg whitespace-nowrap text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground"
            >
              <Video className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{STRUCTURE_VIDEO.instagramTourLabel}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onScheduleVisit}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-5 py-3 font-body text-label-lg whitespace-nowrap text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground cursor-pointer"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{STRUCTURE_VIDEO.ctaLabel}</span>
            </button>
          </div>
        </div>
      ) : resolved.kind === 'youtube' ? (
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-soft bg-graphite-ink">
          <iframe
            src={resolved.embedUrl}
            title={STRUCTURE_VIDEO.heading}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-outline-soft bg-graphite-ink">
          <video
            src={resolved.src}
            controls
            playsInline
            preload="metadata"
            aria-label={STRUCTURE_VIDEO.heading}
            className="h-full w-full object-cover"
          />
        </div>
      )}
    </article>
  );
}
