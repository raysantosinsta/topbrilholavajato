import { ArrowRight, Banknote, Gem, ShieldCheck, Timer, Wrench } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/catalog';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onOpenQuote: () => void;
}

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Qualidade garantida',
    description: 'Acabamento profissional em cada detalhe',
  },
  {
    icon: Timer,
    title: 'Agilidade no atendimento',
    description: 'Organização e entrega pontual',
  },
  {
    icon: Gem,
    title: 'Produtos premium',
    description: 'Ceras importadas e vitrificadores',
  },
  {
    icon: Wrench,
    title: 'Profissionais qualificados',
    description: 'Motos, carros e utilitários HR',
  },
];

export function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-outline-variant"
    >
      {/* Full-bleed dark detailing studio photo with measured contrast scrims */}
      <div className="absolute inset-0 z-0">
        <StudioImage
          src={STUDIO_IMAGES.hero}
          alt="Estúdio de estética automotiva com iluminação LED de inspeção"
          className="w-full h-full object-cover object-center opacity-55"
          loading="eager"
          fallbackLabel={STUDIO_INFO.fullName}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-surface via-surface/88 to-surface/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-surface/65"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-6 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>
              {STUDIO_INFO.fullName}
              <span className="mx-2 text-outline" aria-hidden="true">·</span>
              {STUDIO_INFO.tagline}
              <span className="mx-2 text-outline hidden sm:inline" aria-hidden="true">·</span>
              <span className="hidden sm:inline">{STUDIO_INFO.city}</span>
            </span>
          </div>

          <h1
            className="font-display font-extrabold text-on-surface tracking-tight leading-[1.05]"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)',
              textWrap: 'balance',
            }}
          >
            Cuidamos do seu veículo com{' '}
            <span className="text-on-surface-variant">
              qualidade e alto padrão.
            </span>
          </h1>

          <p className="text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed text-pretty">
            Lavagem Express, Premium e Gold, higienização de bancos e ar-condicionado,
            polimento automotivo, cristalização, vitrificação e limpeza técnica de motor e chassi.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary px-6 py-3.5 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <span>Agendar atendimento</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#precos"
              className="inline-flex items-center justify-center gap-2.5 bg-surface-container-low/90 border border-outline-variant text-on-surface px-6 py-3.5 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-surface-container-high hover:border-outline transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <Banknote className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              <span>Ver tabela de preços</span>
            </a>
          </div>
        </div>

        {/* 4-column studio pillars strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-8 border-t border-outline-variant/90">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3">
                <Icon
                  className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-[15px] font-bold text-on-surface">
                    {pillar.title}
                  </span>
                  <span className="text-sm text-on-surface-variant">
                    {pillar.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
