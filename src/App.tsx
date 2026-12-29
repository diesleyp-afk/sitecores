import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardList,
  DoorOpen,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';
import {
  AccentTone,
  CLINIC_INFO,
  ContactTopicId,
  QUICK_WHATSAPP_PRESETS,
  ROOMS,
  RoomItem,
  SERVICES,
  ServiceItem,
} from './data/clinicData';
import { ClinicImage } from './components/ClinicImage';
import { FaqAccordion } from './components/FaqAccordion';
import { FirstVisitGuide } from './components/FirstVisitGuide';
import { Footer } from './components/Footer';
import { Header, VisualMode } from './components/Header';
import { InstagramShowcase } from './components/InstagramShowcase';
import { OrganicBackdrop } from './components/OrganicBackdrop';
import { PrivacyNoticeModal } from './components/PrivacyNoticeModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { StructureVideoCard } from './components/StructureVideoCard';
import { WhatsAppModal } from './components/WhatsAppModal';
import { buildWhatsAppUrl } from './utils/whatsapp';

const SERVICE_ACCENT_MAP: Record<
  AccentTone,
  { iconBox: string; subtitle: string; hoverBorder: string }
> = {
  navy: {
    iconBox: 'bg-navy-tint text-navy-blue',
    subtitle: 'text-navy-blue',
    hoverBorder: 'hover:border-navy-border',
  },
  terracotta: {
    iconBox: 'bg-terracotta-tint text-terracotta-red',
    subtitle: 'text-terracotta-red',
    hoverBorder: 'hover:border-terracotta-border',
  },
  amber: {
    iconBox: 'bg-amber-tint text-warm-amber',
    subtitle: 'text-warm-amber',
    hoverBorder: 'hover:border-amber-border',
  },
  neutral: {
    iconBox: 'bg-surface-muted text-graphite-ink',
    subtitle: 'text-graphite-muted',
    hoverBorder: 'hover:border-outline-strong',
  },
};

const ROOM_ACCENT_MAP: Record<
  RoomItem['accent'],
  { border: string; badgeBg: string; dot: string; heading: string }
> = {
  terracotta: {
    border: 'border-terracotta-border',
    badgeBg: 'bg-terracotta-tint',
    dot: 'bg-terracotta-red',
    heading: 'text-terracotta-red',
  },
  navy: {
    border: 'border-navy-border',
    badgeBg: 'bg-navy-tint',
    dot: 'bg-navy-blue',
    heading: 'text-navy-blue',
  },
  amber: {
    border: 'border-amber-border',
    badgeBg: 'bg-amber-tint',
    dot: 'bg-warm-amber',
    heading: 'text-warm-amber',
  },
};

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'brain':
      return <Brain className="h-[22px] w-[22px] md:h-6 md:w-6" aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardList className="h-[22px] w-[22px] md:h-6 md:w-6" aria-hidden="true" />;
    case 'users':
      return <Users className="h-[22px] w-[22px] md:h-6 md:w-6" aria-hidden="true" />;
    case 'school':
      return <GraduationCap className="h-[22px] w-[22px] md:h-6 md:w-6" aria-hidden="true" />;
  }
}

const VISUAL_MODE_STORAGE_KEY = 'clinica-cores:visual-mode';

function readInitialVisualMode(): VisualMode {
  try {
    const saved = window.localStorage.getItem(VISUAL_MODE_STORAGE_KEY);
    if (saved === 'relax' || saved === 'night' || saved === 'default') {
      return saved;
    }
    if (window.localStorage.getItem('clinica-cores:calm-reading') === 'true') {
      return 'relax';
    }
    return 'default';
  } catch {
    return 'default';
  }
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<ContactTopicId>('psicoterapia');
  const [contactRoomId, setContactRoomId] = useState<RoomItem['id'] | 'sem-preferencia'>(
    'sem-preferencia',
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [visualMode, setVisualMode] = useState<VisualMode>(readInitialVisualMode);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('relax-mode', visualMode === 'relax');
    root.classList.toggle('night-mode', visualMode === 'night');
    return () => {
      root.classList.remove('relax-mode', 'night-mode');
    };
  }, [visualMode]);

  const handleSelectVisualMode = (nextMode: VisualMode) => {
    setVisualMode(nextMode);
    try {
      window.localStorage.setItem(VISUAL_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage restrictions in private browsing
    }
  };

  const openContact = (
    topic: ContactTopicId = 'psicoterapia',
    roomId: RoomItem['id'] | 'sem-preferencia' = 'sem-preferencia',
  ) => {
    setContactTopic(topic);
    setContactRoomId(roomId);
    setContactOpen(true);
  };

  const handleScheduleRoomVisit = (roomId: RoomItem['id']) => {
    setSelectedRoom(null);
    openContact('visita', roomId);
  };

  const visualModeClass =
    visualMode === 'relax'
      ? 'relax-mode'
      : visualMode === 'night'
        ? 'night-mode'
        : '';

  return (
    <div
      className={`flex min-h-screen flex-col bg-cream-ground text-graphite-ink transition-colors duration-200 ${visualModeClass}`}
    >
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-sm text-amber-900 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Link de acessibilidade para navegação por teclado */}
      <a
        href="#conteudo-principal"
        className="sr-only font-body text-label-lg focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-navy-blue focus:px-6 focus:py-3 focus:text-on-navy-blue"
      >
        Pular para o conteúdo principal
      </a>

      <Header
        onOpenContact={openContact}
        visualMode={visualMode}
        onSelectVisualMode={handleSelectVisualMode}
      />

      <div className="relative flex flex-1 flex-col overflow-x-clip">
        {visualMode === 'default' && <OrganicBackdrop />}

        <main id="conteudo-principal" className="relative z-10 flex-1">
          {/* 1. Hero (Primeira Dobra) */}
          <section
            id="topo"
            className="scroll-mt-24 mx-auto max-w-[1200px] px-4 pt-6 pb-12 md:px-6 md:pt-12 md:pb-[72px]"
          >
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização da Clínica Cores no Google Maps"
                className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-outline-soft bg-surface-card px-3.5 py-2 transition-colors duration-120 ease-out hover:border-navy-border hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground md:px-4"
              >
                <MapPin className="h-4 w-4 shrink-0 text-warm-amber md:h-[18px] md:w-[18px]" aria-hidden="true" />
                <span className="font-body text-label-sm text-graphite-ink">
                  {CLINIC_INFO.locationShort}
                </span>
              </a>

              <h1 className="text-display-lg text-graphite-ink text-balance">
                Cuidado psicológico baseado em evidências, no seu ritmo.
              </h1>

              <p className="max-w-prose font-body text-body-lg text-graphite-muted text-pretty">
                Atendimento neuroafirmativo para crianças, adolescentes, adultos e famílias no Bacacheri, Curitiba — com escuta ética, ambiente confortável e retorno acolhedor desde a primeira mensagem.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => openContact('psicoterapia')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-3 text-center font-body text-[14px] leading-snug font-semibold text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:w-auto cursor-pointer"
                >
                  <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>Conversar no WhatsApp</span>
                </button>

                <a
                  href="#servicos"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-5 py-3 text-center font-body text-[14px] leading-snug font-semibold text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:w-auto"
                >
                  <span>Conhecer os serviços</span>
                </a>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <span className="font-body text-body-sm font-medium text-graphite-muted">
                  Ou envie uma mensagem pronta em 1 clique:
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_WHATSAPP_PRESETS.slice(0, 3).map((preset) => (
                    <a
                      key={preset.id}
                      href={buildWhatsAppUrl(preset.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-outline-soft bg-surface-card px-3.5 py-2 font-body text-label-sm text-navy-blue transition-colors hover:border-navy-border hover:bg-navy-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue"
                    >
                      <span>{preset.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="rounded-xl border border-outline-soft bg-surface-card p-3 md:p-4">
                <ClinicImage
                  src={CLINIC_INFO.heroImage}
                  alt={CLINIC_INFO.heroImageAlt}
                  fallbackLabel="Espaço de acolhimento — Clínica Cores"
                  fallbackTone="amber"
                  priority
                  className="h-56 w-full rounded-lg object-cover sm:h-80 lg:h-[400px]"
                />
                <figcaption className="flex items-center justify-between gap-4 px-1 pt-3 md:pt-4">
                  <span className="font-body text-body-sm text-graphite-muted">
                    Nosso espaço de convivência no Bacacheri — mural colorido, rede, sofá e acesso tranquilo às salas.
                  </span>
                  <span className="hidden shrink-0 items-center gap-1.5 sm:inline-flex" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-terracotta-red" />
                    <span className="h-2.5 w-2.5 rounded-full bg-navy-blue" />
                    <span className="h-2.5 w-2.5 rounded-full bg-warm-amber" />
                  </span>
                </figcaption>
              </figure>
            </div>
            </div>
          </section>

          {/* 2. Bloco "Como podemos ajudar" */}
          <section
            id="servicos"
            className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft/75 px-4 py-12 md:px-6 md:py-[72px]"
          >
            <div className="mb-6 flex max-w-2xl flex-col gap-2 md:mb-8">
            <h2 className="font-headline text-headline-lg text-graphite-ink">
              Como podemos ajudar
            </h2>
            <p className="font-body text-body-lg text-graphite-muted text-pretty">
              Frentes de cuidado e convivência estruturadas com rigor técnico, respeito à neurodiversidade e linguagem clara para cada etapa.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
            {SERVICES.map((service) => {
              const accent = SERVICE_ACCENT_MAP[service.accent];
              return (
                <article
                  key={service.id}
                  id={service.anchorId}
                  className={`scroll-mt-28 flex h-full flex-col justify-between gap-4 rounded-lg border border-outline-soft bg-surface-card p-6 transition-colors duration-120 ease-out md:p-8 ${accent.hoverBorder}`}
                >
                  <div className="flex flex-col gap-4">
                    <header className="flex items-start gap-4">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md md:h-12 md:w-12 ${accent.iconBox}`}
                        aria-hidden="true"
                      >
                        <ServiceIcon icon={service.icon} />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <h3 className="font-headline text-headline-sm text-graphite-ink">
                          {service.title}
                        </h3>
                        <p className={`font-body text-label-sm ${accent.subtitle}`}>
                          {service.subtitle}
                        </p>
                      </div>
                    </header>
                    <p className="font-body text-body-md text-graphite-muted text-pretty">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Tirar dúvidas sobre ${service.title}`}
                    onClick={() => openContact(service.topicId)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-label-sm text-navy-blue underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
                  >
                    <span>Tirar dúvidas sobre este serviço</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
            </div>
          </section>

          {/* 2.5. Guia Visual "Sua Primeira Visita" (Previsibilidade Sensorial) */}
          <FirstVisitGuide />

          {/* 3. Bloco "Conheça nossas salas" + Vídeo da estrutura */}
          <section
            id="salas"
            className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft/75 px-4 py-12 md:px-6 md:py-[72px]"
          >
            <div className="mb-6 flex max-w-2xl flex-col gap-2 md:mb-8">
            <h2 className="font-headline text-headline-lg text-graphite-ink">
              Conheça nossas salas
            </h2>
            <p className="font-body text-body-lg text-graphite-muted text-pretty">
              Três ambientes no Bacacheri preparados para receber todas as faixas etárias e tipos de atendimento — o que muda entre as salas são o mobiliário e os equipamentos disponíveis.
            </p>
          </div>

          <figure className="mb-6 overflow-hidden rounded-xl border border-outline-soft bg-surface-card p-3 md:mb-8 md:p-4">
            <ClinicImage
              src={CLINIC_INFO.hallwayImage}
              alt={CLINIC_INFO.hallwayImageAlt}
              fallbackLabel="Acesso às Salas Vermelha, Azul e Amarela"
              fallbackTone="navy"
              className="h-52 w-full rounded-lg object-cover sm:h-72 md:h-80"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-1 pt-3 md:pt-4">
              <span className="font-body text-body-sm text-graphite-muted">
                Área central na Av. Paraná, 1634 — as portas identificadas por cor facilitam a orientação e trazem previsibilidade desde a chegada.
              </span>
              <span className="inline-flex items-center gap-2 font-body text-label-sm text-graphite-ink">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-terracotta-red" aria-hidden="true" />
                  Vermelha
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-navy-blue" aria-hidden="true" />
                  Azul
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-warm-amber" aria-hidden="true" />
                  Amarela
                </span>
              </span>
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 items-stretch gap-4 md:gap-6 lg:grid-cols-3">
            {ROOMS.map((room) => {
              const accent = ROOM_ACCENT_MAP[room.accent];
              return (
                <article
                  key={room.id}
                  className={`flex h-full flex-col justify-between gap-4 rounded-lg border bg-surface-card p-4 transition-shadow duration-120 ease-out hover:shadow-sm md:p-6 ${accent.border}`}
                >
                  <div className="flex flex-col gap-4">
                    <figure className="flex flex-col gap-2">
                      <ClinicImage
                        src={room.image}
                        alt={room.imageAlt}
                        fallbackLabel={room.name}
                        fallbackTone={room.accent}
                        className="h-48 w-full rounded-md object-cover md:h-56"
                      />
                      <figcaption className="font-body text-body-sm text-graphite-muted">
                        {room.shortCaption}
                      </figcaption>
                    </figure>

                    <div className="flex flex-col gap-2 pt-1">
                      <div
                        className={`inline-flex items-center gap-2 self-start rounded-full px-3 py-1 ${accent.badgeBg}`}
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        <h3 className={`font-headline text-headline-sm ${accent.heading}`}>
                          {room.name}
                        </h3>
                      </div>
                      <p className="font-body text-body-md text-graphite-muted text-pretty">
                        {room.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`Ver detalhes e estrutura da ${room.name}`}
                    onClick={() => setSelectedRoom(room)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border bg-surface-soft px-4 font-body text-label-sm transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer ${accent.border} ${accent.heading}`}
                  >
                    <span>Ver detalhes e estrutura</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>

            <StructureVideoCard onScheduleVisit={() => openContact('visita')} />
          </section>

          {/* 4. Bloco "Para Psicólogos — Supervisão e Sublocação" */}
          <section
            id="para-psicologos"
            className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft/75 px-4 py-12 md:px-6 md:py-[72px]"
          >
            <article className="flex flex-col gap-6 rounded-xl border border-outline-soft bg-surface-card p-6 md:gap-8 md:p-8">
            <header className="flex max-w-2xl flex-col gap-1.5">
              <span className="font-body text-label-sm tracking-wider text-navy-blue uppercase">
                Para Psicólogos
              </span>
              <h2 className="font-headline text-headline-lg text-graphite-ink">
                Supervisão e Sublocação de Salas
              </h2>
            </header>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
              <div className="flex flex-col gap-2 rounded-lg border border-outline-soft bg-surface-soft p-4 md:p-6">
                <div className="inline-flex items-center gap-2 text-navy-blue">
                  <BookOpen className="h-5 w-5 shrink-0 md:h-[22px] md:w-[22px]" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm text-graphite-ink">
                    Supervisão Clínica (&ldquo;O Bom Psicólogo&rdquo;)
                  </h3>
                </div>
                <p className="font-body text-body-md text-graphite-muted text-pretty">
                  Supervisão individual, em grupo e intervisão colegial não punitiva baseada em evidências, com casos 100% anonimizados (LGPD/CFP).
                </p>
                <button
                  type="button"
                  onClick={() => openContact('supervisao')}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-label-sm text-navy-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
                >
                  <span>Consultar supervisão</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-2 rounded-lg border border-outline-soft bg-surface-soft p-4 md:p-6">
                <div className="inline-flex items-center gap-2 text-warm-amber">
                  <DoorOpen className="h-5 w-5 shrink-0 md:h-[22px] md:w-[22px]" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm text-graphite-ink">
                    Sublocação de Salas (Coworking Clínico)
                  </h3>
                </div>
                <p className="font-body text-body-md text-graphite-muted text-pretty">
                  Cessão de infraestrutura pronta no Bacacheri para profissionais parceiros (hora avulsa, turnos fixos de 4h semanais ou sábados sob agendamento), com acesso à intervisão semanal.
                </p>
                <button
                  type="button"
                  onClick={() => openContact('sublocacao')}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md font-body text-label-sm text-warm-amber underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
                >
                  <span>Consultar sublocação</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <footer className="flex flex-col justify-between gap-4 border-t border-outline-soft pt-5 sm:flex-row sm:items-center">
              <p className="font-body text-body-sm text-graphite-muted">
                Condições comerciais detalhadas são informadas individualmente no WhatsApp, sem compromisso.
              </p>
              <button
                type="button"
                onClick={() => openContact('sublocacao')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy-blue px-6 py-3 font-body text-label-lg text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card sm:w-auto sm:whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Consultar horários e disponibilidade no WhatsApp</span>
              </button>
            </footer>
            </article>
          </section>

          {/* 5. Perguntas Frequentes */}
          <FaqAccordion />

          {/* 5.5. Vitrine Curada do Instagram @clinica_cores */}
          <InstagramShowcase />
        </main>

        {/* 6. Rodapé Institucional e Ético */}
        <Footer
          onOpenContact={openContact}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </div>

      {/* Modais interativos */}
      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onScheduleVisit={handleScheduleRoomVisit}
      />

      <WhatsAppModal
        isOpen={contactOpen}
        initialTopic={contactTopic}
        initialRoomId={contactRoomId}
        onClose={() => setContactOpen(false)}
      />

      <PrivacyNoticeModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      {/* Atalho discreto e acessível para abrir o WhatsApp em 1 clique com mensagem pronta */}
      <a
        href={buildWhatsAppUrl(
          'Olá, equipe da Clínica Cores! Gostaria de tirar uma dúvida e saber sobre horários disponíveis.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp da Clínica Cores com mensagem pronta em 1 clique"
        className="no-print fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-navy-border/40 bg-navy-blue px-4 py-2.5 font-body text-label-sm text-on-navy-blue shadow-md transition-opacity duration-120 ease-out hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:right-6 sm:bottom-6 sm:px-5 sm:text-label-lg"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp rápido</span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
