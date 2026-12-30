import { ArrowRight } from 'lucide-react';
import { DIFFERENTIAL_STEPS, STUDIO_IMAGES } from '../data/catalog';
import { StudioImage } from './StudioImage';

interface DifferentialsSectionProps {
  onOpenEvQuote: () => void;
}

export function DifferentialsSection({ onOpenEvQuote }: DifferentialsSectionProps) {
  return (
    <section
      id="diferenciais"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Nossos diferenciais</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cuidado técnico em{' '}
            <span className="text-metallic">cada etapa.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3 items-start">
          <p className="text-base text-on-surface-variant leading-relaxed text-pretty">
            Produtos importados, equipamentos adequados e equipe treinada para entregar
            brilho, limpeza e proteção sem agredir a pintura.
          </p>
          <a
            href="#precos"
            className="inline-flex items-center gap-1.5 font-headline text-xs font-bold uppercase tracking-wider text-primary hover:text-on-primary-container transition-colors"
          >
            <span>Ver tabela de preços</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 4 Technical Steps + Cinematic Snow Foam Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {DIFFERENTIAL_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-surface-container-low border border-outline-variant rounded-md p-5 flex items-start gap-4"
            >
              <span className="font-label text-sm text-on-surface-variant shrink-0 pt-0.5 tabular-nums">
                {step.number}.
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-base font-bold text-on-surface">
                  {step.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <figure className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 min-h-[240px] sm:min-h-[280px] overflow-hidden">
            <StudioImage
              src={STUDIO_IMAGES.processFoamWash}
              alt="SUV coberto de espuma neutra durante pré-lavagem técnica"
              fallbackLabel="Pré-lavagem com espuma neutra"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 sm:h-1/2 bg-gradient-to-t from-surface/95 via-surface/50 to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-col gap-1">
              <span className="font-label text-[11px] sm:text-xs text-on-surface/80">
                Pré-lavagem técnica · Shampoo neutro
              </span>
              <p className="font-headline text-base sm:text-lg md:text-xl font-bold text-on-surface max-w-lg leading-snug">
                Espuma densa que solta a sujeira antes do toque na pintura.
              </p>
            </figcaption>
          </div>
        </figure>
      </div>

      {/* EV / Hybrids / HR Callout Band */}
      <div className="mt-8 sm:mt-10 bg-surface-container-low border border-outline-variant rounded-md p-5 sm:p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Elétricos, híbridos e utilitários HR</span>
          </div>
          <h3
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-xl sm:text-2xl md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Cuidado específico para{' '}
            <span className="text-on-surface-variant">cada motorização.</span>
          </h3>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed text-pretty">
            De veículos híbridos e elétricos a caminhonetes e utilitários HR, aplicamos
            técnicas seguras na lavagem de motor, chassi e proteção da pintura.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="#duvidas"
            className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-outline-variant bg-surface-container text-on-surface font-headline text-xs font-bold uppercase tracking-wider hover:bg-surface-container-high transition-colors duration-150 whitespace-nowrap"
          >
            Tirar dúvidas
          </a>
          <button
            type="button"
            onClick={onOpenEvQuote}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-on-primary font-headline text-xs font-bold uppercase tracking-wider hover:bg-on-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Agendar avaliação</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
