import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/clinicData';

interface FaqAccordionProps {
  heading?: string;
  description?: string;
  items?: FaqItem[];
}

export function FaqAccordion({
  heading = 'Perguntas Frequentes',
  description = 'Respostas diretas para você saber o que esperar antes do primeiro contato.',
  items = FAQ_ITEMS,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft px-4 py-12 md:px-6 md:py-[72px]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4">
          <h2 className="font-headline text-headline-lg text-graphite-ink">
            {heading}
          </h2>
          <p className="font-body text-body-md text-graphite-muted text-pretty">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-8">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-lg border border-outline-soft bg-surface-card transition-colors duration-120 ease-out"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-lg px-4 py-3 text-left font-body text-title-md text-graphite-ink transition-colors duration-120 ease-out hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 focus-visible:ring-offset-cream-ground md:px-6 md:py-4 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-[22px] w-[22px] shrink-0 text-navy-blue transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-4 pt-1 pb-5 md:px-6 md:pb-6"
                  >
                    <p className="max-w-prose font-body text-body-md text-graphite-muted text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
