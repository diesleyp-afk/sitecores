import { Compass, DoorOpen, HeartHandshake, MapPin } from 'lucide-react';

interface VisitStep {
  stepNumber: string;
  title: string;
  description: string;
  accent: 'navy' | 'amber' | 'terracotta' | 'neutral';
  icon: 'arrival' | 'reception' | 'doors' | 'session';
}

const FIRST_VISIT_STEPS: VisitStep[] = [
  {
    stepNumber: '01',
    title: 'Chegada na Av. Paraná, 1634 · Bacacheri',
    description:
      'Atendimento na Sobre Loja 10 (ou online, quando preferir), com fácil acesso no Bacacheri e chegada tranquila, sem aglomeração.',
    accent: 'navy',
    icon: 'arrival',
  },
  {
    stepNumber: '02',
    title: 'Recepção acolhedora com mural e rede',
    description:
      'Espaço de convivência calmo com mural colorido, rede sobre tatame, sofá confortável, livros e detalhes lúdicos para chegar sem pressa.',
    accent: 'amber',
    icon: 'reception',
  },
  {
    stepNumber: '03',
    title: 'Salas identificadas pela cor da porta',
    description:
      'Os batentes Vermelho, Azul e Amarelo facilitam a orientação visual e trazem previsibilidade antes de entrar.',
    accent: 'terracotta',
    icon: 'doors',
  },
  {
    stepNumber: '04',
    title: 'Acolhimento, vínculo e ritmo combinado',
    description:
      'Anamnese com os responsáveis (infantojuvenil) ou conversa inicial de vínculo e objetivos (adolescentes e adultos), definindo juntos a frequência ideal.',
    accent: 'neutral',
    icon: 'session',
  },
];

const STEP_ACCENT_STYLES: Record<VisitStep['accent'], { badge: string; icon: string }> = {
  navy: {
    badge: 'bg-navy-tint text-navy-blue',
    icon: 'text-navy-blue',
  },
  amber: {
    badge: 'bg-amber-tint text-warm-amber',
    icon: 'text-warm-amber',
  },
  terracotta: {
    badge: 'bg-terracotta-tint text-terracotta-red',
    icon: 'text-terracotta-red',
  },
  neutral: {
    badge: 'bg-surface-muted text-graphite-ink',
    icon: 'text-graphite-ink',
  },
};

function StepIcon({ icon, className }: { icon: VisitStep['icon']; className: string }) {
  switch (icon) {
    case 'arrival':
      return <MapPin className={className} aria-hidden="true" />;
    case 'reception':
      return <Compass className={className} aria-hidden="true" />;
    case 'doors':
      return <DoorOpen className={className} aria-hidden="true" />;
    case 'session':
      return <HeartHandshake className={className} aria-hidden="true" />;
  }
}

export function FirstVisitGuide() {
  return (
    <section
      id="primeira-visita"
      aria-labelledby="primeira-visita-heading"
      className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft/75 px-4 py-12 md:px-6 md:py-[64px]"
    >
      <div className="mb-6 flex max-w-2xl flex-col gap-2 md:mb-8">
        <span className="font-body text-label-sm tracking-wider text-navy-blue uppercase">
          Previsibilidade sensorial
        </span>
        <h2
          id="primeira-visita-heading"
          className="font-headline text-headline-lg text-graphite-ink"
        >
          Sua primeira visita, passo a passo
        </h2>
        <p className="font-body text-body-lg text-graphite-muted text-pretty">
          Saber o que esperar reduz a ansiedade antes mesmo de sair de casa. Veja como funciona chegar à Clínica Cores:
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {FIRST_VISIT_STEPS.map((step) => {
          const styles = STEP_ACCENT_STYLES[step.accent];
          return (
            <li
              key={step.stepNumber}
              className="flex h-full flex-col gap-3 rounded-lg border border-outline-soft bg-surface-card p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-mono-sm ${styles.badge}`}
                >
                  Passo {step.stepNumber}
                </span>
                <StepIcon icon={step.icon} className={`h-5 w-5 shrink-0 ${styles.icon}`} />
              </div>

              <h3 className="font-headline text-[1.125rem] leading-snug font-semibold text-graphite-ink">
                {step.title}
              </h3>

              <p className="font-body text-body-sm text-graphite-muted text-pretty">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
