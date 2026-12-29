import { Camera, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface CuratedInstagramHighlight {
  id: string;
  tag: string;
  title: string;
  summary: string;
  href: string;
  actionLabel: string;
  image: string;
  imageAlt: string;
  tone: 'navy' | 'terracotta' | 'amber';
}

const INSTAGRAM_HIGHLIGHTS: CuratedInstagramHighlight[] = [
  {
    id: 'tour-clinica',
    tag: 'Tour em vídeo',
    title: 'Tour real pela nossa sede no Bacacheri',
    summary:
      'Veja em vídeo a entrada, a recepção com mural colorido e rede, os batentes coloridos e cada detalhe acolhedor das salas.',
    href: 'https://www.instagram.com/reel/DbtuZdbSOML/',
    actionLabel: 'Assistir ao tour no Instagram',
    image: './images/hero-clinica-cores.jpg',
    imageAlt:
      'Foto real do espaço de convivência da Clínica Cores no Bacacheri com mural colorido, rede e sofá.',
    tone: 'amber',
  },
  {
    id: 'primeira-consulta',
    tag: 'Primeira consulta',
    title: 'Como funciona o início do acompanhamento',
    summary:
      'Do contato inicial pelo WhatsApp à anamnese com os responsáveis, acolhimento, vínculo e definição conjunta da frequência.',
    href: 'https://www.instagram.com/p/DchNQF9GeJl/',
    actionLabel: 'Ler o carrossel no Instagram',
    image: './images/sala-amarela.jpg',
    imageAlt:
      'Foto real da Sala Amarela da Clínica Cores com duas poltronas confortáveis, plantas e iluminação quente acolhedora.',
    tone: 'terracotta',
  },
  {
    id: 'habilidades-saidas-sociais',
    tag: 'Habilidades e Saídas Sociais',
    title: 'Jogos, oficinas práticas e vivências na comunidade',
    summary:
      'Treino individual ou em grupo com jogos de tabuleiro, culinária, artesanato e Saídas Sociais em cinema, mercado e parques.',
    href: 'https://www.instagram.com/p/DCUiJHExEPS/',
    actionLabel: 'Ver detalhes no Instagram',
    image: './images/sala-azul.jpg',
    imageAlt:
      'Foto real da Sala Azul da Clínica Cores com mesa ampla e estante repleta de jogos de tabuleiro e livros.',
    tone: 'navy',
  },
];

const TAG_TONE_CLASSES: Record<CuratedInstagramHighlight['tone'], string> = {
  navy: 'bg-navy-tint text-navy-blue',
  terracotta: 'bg-terracotta-tint text-terracotta-red',
  amber: 'bg-amber-tint text-warm-amber',
};

export function InstagramShowcase() {
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft/75 px-4 py-12 md:px-6 md:py-[64px]"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-outline-soft bg-surface-card p-5 sm:flex-row sm:items-center md:mb-8 md:p-6">
        <div className="flex items-start gap-3.5">
          <span
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-tint text-navy-blue"
            aria-hidden="true"
          >
            <Camera className="h-6 w-6" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-body text-label-sm text-navy-blue">
              Instagram oficial · {CLINIC_INFO.instagramHandle}
            </span>
            <h2
              id="instagram-heading"
              className="font-headline text-headline-sm text-graphite-ink"
            >
              Bastidores, grupos e conteúdos no Instagram
            </h2>
            <p className="font-body text-body-sm text-graphite-muted text-pretty">
              Acompanhe nossa rotina, dicas de convivência, grupos abertos e novidades da clínica.
            </p>
          </div>
        </div>

        <a
          href={CLINIC_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-3 font-body text-label-lg whitespace-nowrap text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
        >
          <Camera className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span>Seguir {CLINIC_INFO.instagramHandle}</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {INSTAGRAM_HIGHLIGHTS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.title} — ${item.actionLabel} (${CLINIC_INFO.instagramHandle})`}
            className="group flex h-full flex-col justify-between gap-4 rounded-lg border border-outline-soft bg-surface-card p-4 transition-colors duration-120 ease-out hover:border-navy-border hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground"
          >
            <div className="flex flex-col gap-3">
              <ClinicImage
                src={item.image}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                fallbackTone={item.tone}
                className="h-44 w-full rounded-md object-cover"
              />
              <span
                className={`inline-flex self-start rounded-full px-3 py-1 font-body text-label-sm ${TAG_TONE_CLASSES[item.tone]}`}
              >
                {item.tag}
              </span>
              <h3 className="font-headline text-[1.125rem] leading-snug font-semibold text-graphite-ink">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-graphite-muted text-pretty">
                {item.summary}
              </p>
            </div>

            <span className="inline-flex min-h-[44px] items-center gap-1.5 font-body text-label-sm text-navy-blue underline-offset-4 group-hover:underline">
              <span>{item.actionLabel}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
