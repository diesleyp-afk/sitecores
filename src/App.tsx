import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardList,
  DoorOpen,
  GraduationCap,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';
import {
  AccentTone,
  CLINIC_INFO,
  ContactTopicId,
  ROOMS,
  RoomItem,
  SERVICES,
  ServiceItem,
} from './data/clinicData';
import {
  EditableClinicContent,
  createDefaultClinicContent,
} from './utils/clinicContentExchange';
import { ClinicImage } from './components/ClinicImage';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { GoogleDriveWorkspace } from './components/GoogleDriveWorkspace';
import { Header } from './components/Header';
import { RoomDetailModal } from './components/RoomDetailModal';
import { WhatsAppModal } from './components/WhatsAppModal';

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

export default function App() {
  const [clinicContent, setClinicContent] = useState<EditableClinicContent>(() =>
    createDefaultClinicContent(),
  );
  const [importedSourceName, setImportedSourceName] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<ContactTopicId>('psicoterapia');
  const [contactRoomId, setContactRoomId] = useState<RoomItem['id'] | 'sem-preferencia'>(
    'sem-preferencia',
  );
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);

  const mergedServices = useMemo<ServiceItem[]>(
    () =>
      SERVICES.map((baseService) => {
        const override = clinicContent.servicesSection.items.find(
          (item) => item.id === baseService.id,
        );
        return override ? { ...baseService, ...override } : baseService;
      }),
    [clinicContent.servicesSection.items],
  );

  const mergedRooms = useMemo<RoomItem[]>(
    () =>
      ROOMS.map((baseRoom) => {
        const override = clinicContent.roomsSection.items.find(
          (item) => item.id === baseRoom.id,
        );
        return override ? { ...baseRoom, ...override } : baseRoom;
      }),
    [clinicContent.roomsSection.items],
  );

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

  const handleApplyImportedContent = (
    nextContent: EditableClinicContent,
    fileName: string,
  ) => {
    setClinicContent(nextContent);
    setImportedSourceName(fileName);
  };

  const handleResetContent = () => {
    setClinicContent(createDefaultClinicContent());
    setImportedSourceName(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream-ground text-graphite-ink">
      {/* Link de acessibilidade para navegação por teclado */}
      <a
        href="#conteudo-principal"
        className="sr-only font-body text-label-lg focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-navy-blue focus:px-6 focus:py-3 focus:text-on-navy-blue"
      >
        Pular para o conteúdo principal
      </a>

      <Header onOpenContact={openContact} />

      <main id="conteudo-principal" className="flex-1">
        {/* 1. Hero (Primeira Dobra) */}
        <section
          id="topo"
          className="scroll-mt-24 mx-auto max-w-[1200px] px-4 pt-6 pb-12 md:px-6 md:pt-12 md:pb-[72px]"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-outline-soft bg-surface-card px-3 py-1 md:px-4">
                <MapPin className="h-4 w-4 text-warm-amber md:h-[18px] md:w-[18px]" aria-hidden="true" />
                <span className="font-body text-label-sm text-graphite-ink">
                  {clinicContent.hero.locationBadge}
                </span>
              </div>

              <h1 className="text-display-lg text-graphite-ink text-balance">
                {clinicContent.hero.headline}
              </h1>

              <p className="max-w-prose font-body text-body-lg text-graphite-muted text-pretty">
                {clinicContent.hero.subheadline}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => openContact('psicoterapia')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-3 font-body text-label-lg whitespace-nowrap text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:w-auto cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Conversar com a equipe no WhatsApp</span>
                </button>

                <a
                  href="#servicos"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-6 py-3 font-body text-label-lg whitespace-nowrap text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:w-auto"
                >
                  <span>Conhecer os serviços</span>
                </a>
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
                    {clinicContent.hero.caption}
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
          className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft px-4 py-12 md:px-6 md:py-[72px]"
        >
          <div className="mb-6 flex max-w-2xl flex-col gap-2 md:mb-8">
            <h2 className="font-headline text-headline-lg text-graphite-ink">
              {clinicContent.servicesSection.heading}
            </h2>
            <p className="font-body text-body-lg text-graphite-muted text-pretty">
              {clinicContent.servicesSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
            {mergedServices.map((service) => {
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-md font-body text-label-sm text-navy-blue underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
                  >
                    <span>Tirar dúvidas sobre este serviço</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Bloco "Conheça nossas salas" */}
        <section
          id="salas"
          className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft px-4 py-12 md:px-6 md:py-[72px]"
        >
          <div className="mb-6 flex max-w-2xl flex-col gap-2 md:mb-8">
            <h2 className="font-headline text-headline-lg text-graphite-ink">
              {clinicContent.roomsSection.heading}
            </h2>
            <p className="font-body text-body-lg text-graphite-muted text-pretty">
              {clinicContent.roomsSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:gap-6 lg:grid-cols-3">
            {mergedRooms.map((room) => {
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
                    className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border bg-surface-soft px-4 font-body text-label-sm transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer ${accent.border} ${accent.heading}`}
                  >
                    <span>Ver detalhes e estrutura</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Bloco "Para Psicólogos — Supervisão e Sublocação" */}
        <section
          id="para-psicologos"
          className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft px-4 py-12 md:px-6 md:py-[72px]"
        >
          <article className="flex flex-col gap-6 rounded-xl border border-outline-soft bg-surface-card p-6 md:gap-8 md:p-8">
            <header className="flex max-w-2xl flex-col gap-1.5">
              <span className="font-body text-label-sm tracking-wider text-navy-blue uppercase">
                {clinicContent.psychologistsSection.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-graphite-ink">
                {clinicContent.psychologistsSection.heading}
              </h2>
            </header>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
              <div className="flex flex-col gap-2 rounded-lg border border-outline-soft bg-surface-soft p-4 md:p-6">
                <div className="inline-flex items-center gap-2 text-navy-blue">
                  <BookOpen className="h-5 w-5 shrink-0 md:h-[22px] md:w-[22px]" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm text-graphite-ink">
                    {clinicContent.psychologistsSection.supervisionTitle}
                  </h3>
                </div>
                <p className="font-body text-body-md text-graphite-muted text-pretty">
                  {clinicContent.psychologistsSection.supervisionDescription}
                </p>
                <button
                  type="button"
                  onClick={() => openContact('supervisao')}
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 self-start font-body text-label-sm text-navy-blue underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>Consultar supervisão</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-2 rounded-lg border border-outline-soft bg-surface-soft p-4 md:p-6">
                <div className="inline-flex items-center gap-2 text-warm-amber">
                  <DoorOpen className="h-5 w-5 shrink-0 md:h-[22px] md:w-[22px]" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm text-graphite-ink">
                    {clinicContent.psychologistsSection.subleaseTitle}
                  </h3>
                </div>
                <p className="font-body text-body-md text-graphite-muted text-pretty">
                  {clinicContent.psychologistsSection.subleaseDescription}
                </p>
                <button
                  type="button"
                  onClick={() => openContact('sublocacao')}
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 self-start font-body text-label-sm text-warm-amber underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>Consultar sublocação</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <footer className="flex flex-col justify-between gap-4 border-t border-outline-soft pt-5 sm:flex-row sm:items-center">
              <p className="font-body text-body-sm text-graphite-muted">
                {clinicContent.psychologistsSection.footerNote}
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
        <FaqAccordion
          heading={clinicContent.faqSection.heading}
          description={clinicContent.faqSection.description}
          items={clinicContent.faqSection.items}
        />

        {/* 6. Central Google Drive (Exportação e Refinamento com Agentes) */}
        <GoogleDriveWorkspace
          content={clinicContent}
          importedSourceName={importedSourceName}
          onApplyImportedContent={handleApplyImportedContent}
          onResetContent={handleResetContent}
        />
      </main>

      {/* 7. Rodapé Institucional e Ético */}
      <Footer onOpenContact={openContact} meta={clinicContent.clinicMeta} />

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
        whatsappNumber={clinicContent.clinicMeta.whatsappNumber}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
