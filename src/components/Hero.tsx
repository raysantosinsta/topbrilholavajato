import { ArrowRight, Gem, MessageCircle, ShieldCheck, Timer, Wrench } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO, buildWhatsAppUrl } from '../data/catalog';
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
      {/* Full-bleed dark detailing studio photo with lighter scrims for higher visibility */}
      <div className="absolute inset-0 z-0">
        <StudioImage
          src={STUDIO_IMAGES.hero}
          alt="Estúdio de estética automotiva com iluminação LED de inspeção"
          className="w-full h-full object-cover object-center opacity-85"
          loading="eager"
          fallbackLabel={STUDIO_INFO.fullName}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-surface/85 via-surface/45 to-surface/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-surface/25"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-10 md:pt-24 md:pb-16">
        <div className="max-w-3xl flex flex-col gap-5 md:gap-6">
          <div className="animate-fade-up flex items-center gap-3 text-[11px] sm:text-xs font-label tracking-wide text-on-surface/85 min-w-0">
            <span className="w-5 sm:w-6 h-px bg-on-surface-variant/80 shrink-0" aria-hidden="true" />
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 leading-snug">
              <span>{STUDIO_INFO.fullName}</span>
              <span className="text-outline" aria-hidden="true">·</span>
              <span>{STUDIO_INFO.tagline}</span>
              <span className="text-outline hidden sm:inline" aria-hidden="true">·</span>
              <span className="hidden sm:inline">{STUDIO_INFO.city}</span>
            </span>
          </div>

          <h1
            className="animate-fade-up animate-delay-100 font-display font-extrabold text-on-surface tracking-tight leading-[1.06]"
            style={{
              fontSize: 'clamp(2rem, 4.4vw, 3.65rem)',
              textWrap: 'balance',
            }}
          >
            Cuidamos do seu veículo com{' '}
            <span className="text-metallic">
              qualidade e alto padrão.
            </span>
          </h1>

          <p className="animate-fade-up animate-delay-200 text-sm sm:text-base md:text-lg text-on-surface/85 max-w-xl leading-relaxed text-pretty">
            Lavagem Express, Premium e Gold, higienização de bancos e ar-condicionado,
            polimento automotivo, cristalização, vitrificação e limpeza técnica de motor e chassi.
          </p>

          <div className="animate-fade-up animate-delay-300 flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2 max-w-xl w-full">
            <button
              type="button"
              onClick={onOpenQuote}
              className="group btn-metallic-chamfer chamfer-clip w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-7 py-3.5 sm:py-4 font-headline text-[11px] sm:text-[13px] font-extrabold uppercase tracking-[0.08em] sm:tracking-[0.1em] cursor-pointer text-center min-h-[48px] sm:min-h-[52px]"
            >
              <span>Monte seu orçamento</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href={buildWhatsAppUrl('Olá! Gostaria de falar com a Top Brilho Lava Jato.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-whatsapp-chamfer-border chamfer-clip w-full sm:w-auto inline-flex min-h-[48px] sm:min-h-[52px]"
            >
              <span className="btn-whatsapp-chamfer-inner chamfer-clip w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3 sm:py-3.5 font-headline text-[11px] sm:text-[13px] font-extrabold uppercase tracking-[0.08em] sm:tracking-[0.1em] text-center">
                <MessageCircle
                  className="w-4 h-4 shrink-0 text-secondary transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Falar no WhatsApp</span>
              </span>
            </a>
          </div>
        </div>

        {/* 4-column studio pillars strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mt-10 pt-6 md:mt-16 md:pt-8 border-t border-outline-variant/90">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group flex items-start gap-3 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Icon
                  className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface transition-colors duration-200 shrink-0 mt-0.5"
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
