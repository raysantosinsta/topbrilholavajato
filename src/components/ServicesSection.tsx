import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES_CATALOG } from '../data/catalog';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Tabela de serviços</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cuidamos do seu veículo com alto padrão
          </h2>
        </div>

        <div className="lg:col-span-5">
          <p className="text-base text-on-surface-variant leading-relaxed text-pretty">
            Serviços completos da lavagem rápida à vitrificação automotiva. Clique em
            qualquer serviço para solicitar seu agendamento.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {SERVICES_CATALOG.map((service) => {
          const isCta = Boolean(service.isFeaturedCta);
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.quoteService)}
              className={`text-left group rounded-md p-5 sm:p-6 flex flex-col justify-between gap-4 border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-w-0 ${
                isCta
                  ? 'bg-surface-container border-outline hover:bg-surface-container-high hover:border-primary'
                  : 'bg-surface-container-low border-outline-variant hover:bg-surface-container hover:border-outline'
              }`}
            >
              <div className="flex items-start justify-between gap-3 w-full min-w-0">
                <h3 className="font-headline text-lg font-bold text-on-surface leading-snug min-w-0">
                  {service.title}
                </h3>
                {isCta ? (
                  <ArrowRight
                    className="w-5 h-5 text-primary shrink-0 mt-0.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowUpRight
                    className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface shrink-0 mt-0.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                )}
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed">
                {service.description}
              </p>

              <span
                className={`font-label text-xs tracking-wide tabular-nums ${
                  isCta ? 'text-primary font-medium' : 'text-on-surface/90'
                }`}
              >
                {service.meta}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
