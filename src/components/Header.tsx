import { useEffect, useState } from 'react';
import { Leaf, Menu, MessageCircle, Moon, X } from 'lucide-react';
import { CLINIC_INFO, ContactTopicId } from '../data/clinicData';

export type VisualMode = 'default' | 'relax' | 'night';

interface HeaderProps {
  onOpenContact: (topic?: ContactTopicId) => void;
  visualMode: VisualMode;
  onSelectVisualMode: (mode: VisualMode) => void;
}

const NAV_LINKS = [
  { href: '#servicos', id: 'servicos', label: 'Serviços' },
  { href: '#grupos', id: 'grupos', label: 'Grupos' },
  { href: '#salas', id: 'salas', label: 'Nossas Salas' },
  { href: '#para-psicologos', id: 'para-psicologos', label: 'Para Psicólogos' },
] as const;

export function Header({
  onOpenContact,
  visualMode,
  onSelectVisualMode,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const sectionIds = ['servicos', 'grupos', 'salas', 'para-psicologos', 'faq'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-soft bg-cream-ground/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 py-3 md:gap-4 md:px-6 md:py-4">
        <a
          href="#topo"
          aria-label="Clínica Cores — voltar ao topo"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-md py-0.5 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground md:pr-2"
        >
          {logoFailed ? (
            <span className="font-headline text-[20px] leading-none font-bold whitespace-nowrap text-navy-blue sm:text-[22px]">
              {CLINIC_INFO.name}
            </span>
          ) : (
            <img
              src={CLINIC_INFO.logoHeaderImage}
              alt={CLINIC_INFO.logoAlt}
              width={144}
              height={48}
              onError={() => setLogoFailed(true)}
              className="brand-logo h-10 w-auto object-contain sm:h-11 md:h-12"
            />
          )}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isCurrent = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? 'location' : undefined}
                className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 font-body text-label-lg whitespace-nowrap transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground ${
                  isCurrent
                    ? 'bg-surface-muted text-navy-blue'
                    : 'text-graphite-ink hover:bg-surface-muted'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Modos de conforto visual"
            className="flex shrink-0 items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() =>
                onSelectVisualMode(visualMode === 'relax' ? 'default' : 'relax')
              }
              aria-pressed={visualMode === 'relax'}
              aria-label={
                visualMode === 'relax'
                  ? 'Desativar Modo Relaxante e voltar ao padrão'
                  : 'Ativar Modo Relaxante (suaviza as cores, oculta formas decorativas e deixa a leitura mais leve)'
              }
              title="Modo Relaxante"
              className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 font-body text-label-sm whitespace-nowrap transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground xl:px-3.5 cursor-pointer ${
                visualMode === 'relax'
                  ? 'border-navy-blue bg-navy-tint text-navy-blue'
                  : 'border-outline-soft bg-surface-card text-graphite-ink hover:bg-surface-muted'
              }`}
            >
              <Leaf className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Relaxante</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onSelectVisualMode(visualMode === 'night' ? 'default' : 'night')
              }
              aria-pressed={visualMode === 'night'}
              aria-label={
                visualMode === 'night'
                  ? 'Desativar Modo Noturno e voltar ao padrão'
                  : 'Ativar Modo Noturno (fundo escuro acolhedor com contraste confortável para a noite)'
              }
              title="Modo Noturno"
              className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 font-body text-label-sm whitespace-nowrap transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground xl:px-3.5 cursor-pointer ${
                visualMode === 'night'
                  ? 'border-navy-blue bg-navy-tint text-navy-blue'
                  : 'border-outline-soft bg-surface-card text-graphite-ink hover:bg-surface-muted'
              }`}
            >
              <Moon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Noturno</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenContact('psicoterapia')}
            className="hidden min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-navy-blue px-3.5 py-2 font-body text-label-sm whitespace-nowrap text-on-navy-blue transition-opacity duration-120 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground sm:inline-flex lg:min-h-[48px] lg:gap-2 lg:px-5 lg:py-3 lg:text-label-lg cursor-pointer"
          >
            <MessageCircle className="h-[18px] w-[18px] shrink-0 lg:h-5 lg:w-5" aria-hidden="true" />
            <span className="lg:hidden">WhatsApp</span>
            <span className="hidden lg:inline">Falar no WhatsApp</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-soft bg-surface-card text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-[22px] w-[22px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[22px] w-[22px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable inline mobile navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação principal"
          className="border-t border-outline-soft bg-surface-soft px-4 pt-2 pb-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-4 font-body text-label-lg text-graphite-ink transition-colors hover:bg-surface-muted"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-1 border-t border-outline-soft pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact('psicoterapia');
                }}
                className="flex min-h-[44px] items-center gap-2 rounded-full bg-navy-blue px-4 font-body text-label-lg text-on-navy-blue transition-opacity hover:opacity-90 cursor-pointer sm:hidden"
              >
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onSelectVisualMode(visualMode === 'relax' ? 'default' : 'relax')
                }
                aria-pressed={visualMode === 'relax'}
                className={`flex min-h-[44px] items-center gap-2 rounded-md px-4 text-left font-body text-label-lg transition-colors cursor-pointer ${
                  visualMode === 'relax'
                    ? 'bg-navy-tint text-navy-blue'
                    : 'text-graphite-ink hover:bg-surface-muted'
                }`}
              >
                <Leaf className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>
                  {visualMode === 'relax' ? 'Modo Relaxante: ativado' : 'Ativar Modo Relaxante'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onSelectVisualMode(visualMode === 'night' ? 'default' : 'night')
                }
                aria-pressed={visualMode === 'night'}
                className={`flex min-h-[44px] items-center gap-2 rounded-md px-4 text-left font-body text-label-lg transition-colors cursor-pointer ${
                  visualMode === 'night'
                    ? 'bg-navy-tint text-navy-blue'
                    : 'text-graphite-ink hover:bg-surface-muted'
                }`}
              >
                <Moon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>
                  {visualMode === 'night' ? 'Modo Noturno: ativado' : 'Ativar Modo Noturno'}
                </span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
