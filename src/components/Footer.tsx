import { Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO, buildWhatsAppUrl } from '../data/catalog';

export function Footer() {
  return (
    <>
      <footer className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 flex flex-col gap-3">
            <a
              href="#topo"
              className="self-start"
              aria-label={STUDIO_INFO.fullName}
            >
              <img
                src={STUDIO_IMAGES.logo}
                alt={STUDIO_INFO.fullName}
                className="h-12 w-auto rounded-sm object-contain"
              />
            </a>
            <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
              Lava jato e estética automotiva completa com produtos premium e alto padrão
              de qualidade.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-xs text-on-surface-variant mb-1">
              Serviços
            </span>
            <a
              href="#precos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Lavagem Express, Premium e Gold
            </a>
            <a
              href="#servicos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Polimento e vitrificação
            </a>
            <a
              href="#servicos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Higienização de bancos e ar
            </a>
            <a
              href="#servicos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Limpeza de motor e chassi
            </a>
            <a
              href="#servicos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Hidratação de couro
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <span className="font-label text-xs text-on-surface-variant mb-1">
              {STUDIO_INFO.brandName}
            </span>
            <a
              href="#precos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Tabela de preços
            </a>
            <a
              href="#resultados"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Resultados
            </a>
            <a
              href="#videos"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Vídeos
            </a>
            <a
              href="#diferenciais"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Diferenciais
            </a>
            <a
              href="#duvidas"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Dúvidas frequentes
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-label text-xs text-on-surface-variant mb-1">
              Contato
            </span>
            <span className="text-sm text-on-surface">
              {STUDIO_INFO.address}
            </span>
            <span className="text-sm text-on-surface-variant">
              {STUDIO_INFO.city}
            </span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-on-surface tabular-nums hover:underline underline-offset-4 self-start"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${STUDIO_INFO.secondaryPhoneDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-on-surface tabular-nums hover:underline underline-offset-4 self-start"
            >
              {STUDIO_INFO.secondaryPhoneDisplay}
            </a>
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 self-start pt-0.5"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>
            <span className="font-label text-xs text-on-surface-variant pt-1">
              {STUDIO_INFO.hoursShort}
            </span>
          </div>
        </div>

        <div className="border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-on-surface-variant pr-16 sm:pr-6">
            <span className="font-label text-xs">
              © 2026 {STUDIO_INFO.fullName}. Todos os direitos reservados.
            </span>
            <span className="font-label text-xs">
              Qualidade · Agilidade · Produtos Premium
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Social Shortcuts (Instagram + WhatsApp) */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2.5 sm:gap-3">
        <a
          href={STUDIO_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Seguir no Instagram"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-150"
        >
          <Instagram className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        </a>
        <a
          href={buildWhatsAppUrl('Olá! Gostaria de falar com a Top Brilho Lava Jato.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-lg hover:bg-secondary-container hover:text-on-secondary-container hover:scale-105 transition-all duration-150"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
