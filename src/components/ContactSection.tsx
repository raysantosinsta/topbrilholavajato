import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/catalog';

interface ContactSectionProps {
  onOpenQuote: () => void;
}

export function ContactSection({ onOpenQuote }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <>
      <section
        id="contato"
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
                <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
                <span>Atendimento</span>
              </div>
              <h2
                className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Top Brilho{' '}
                <span className="text-on-surface-variant">Lava Jato.</span>
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed text-pretty">
                Atendimento ágil e cuidado completo para o seu veículo. Agende pelo
                WhatsApp ou venha fazer uma avaliação.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs text-on-surface-variant">
                    Endereço
                  </span>
                  <span className="text-sm text-on-surface font-medium">
                    {STUDIO_INFO.address}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {STUDIO_INFO.city}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs text-on-surface-variant">
                    Telefone e WhatsApp
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-on-surface tabular-nums font-medium">
                      {STUDIO_INFO.phoneDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1 text-xs font-label text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                          <span className="text-secondary">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs text-on-surface-variant">
                    Horário de funcionamento
                  </span>
                  <span className="text-sm text-on-surface">
                    {STUDIO_INFO.hoursSummary}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-3 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-on-primary-container transition-colors duration-150 cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Agendar agora</span>
              </button>

              <a
                href={buildWhatsAppUrl('Olá! Gostaria de verificar a disponibilidade de atendimento na Top Brilho Lava Jato.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-surface-container-low border border-outline-variant text-on-surface px-5 py-3 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-surface-container-high hover:border-outline transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Card */}
          <div className="lg:col-span-6 w-full min-w-0 flex">
            <div className="group bg-surface-container-low border border-outline-variant hover:border-outline rounded-md w-full min-w-0 overflow-hidden flex flex-col justify-between transition-colors duration-150">
              <div className="relative w-full h-[280px] sm:h-[320px] lg:h-[340px] bg-surface-container">
                <iframe
                  title={`Mapa — ${STUDIO_INFO.address}`}
                  src="https://maps.google.com/maps?q=Rua+Tenente+Moacir+Matos,+815,+Montese,+Fortaleza+-+CE&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ width: '100%', height: '100%', border: 0 }}
                  className="block w-full h-full border-0"
                />
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir localização da ${STUDIO_INFO.fullName} no Google Maps`}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-surface/90 hover:bg-surface border border-outline-variant px-2.5 py-1.5 rounded-sm font-label text-[11px] font-medium text-on-surface transition-colors shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>Montese · Fortaleza/CE</span>
                </a>
              </div>

              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-surface-container-low hover:bg-surface-container border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-colors duration-150"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-headline text-sm font-bold text-on-surface leading-snug">
                    {STUDIO_INFO.address}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    Clique para abrir a rota no Google Maps
                  </span>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary px-3.5 py-2 rounded-sm font-headline text-[11px] font-bold uppercase tracking-wider shrink-0 self-start sm:self-auto group-hover:bg-on-primary-container transition-colors">
                  <span>Abrir mapa</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Band */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Agende seu horário</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Seu carro com brilho de{' '}
            <span className="text-metallic">zero km hoje mesmo.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary px-6 py-3.5 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-on-primary-container transition-colors duration-150 cursor-pointer min-h-[46px]"
            >
              <span>Monte seu orçamento</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={buildWhatsAppUrl('Olá! Gostaria de agendar um serviço na Top Brilho Lava Jato.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-surface-container-low border border-outline-variant text-on-surface px-6 py-3.5 rounded-sm font-headline text-xs font-bold tracking-wider hover:bg-surface-container-high hover:border-outline transition-colors duration-150 tabular-nums min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
