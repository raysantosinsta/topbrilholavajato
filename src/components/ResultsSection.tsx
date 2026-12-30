import { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, Star, X } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  RESULT_GALLERY,
  type GalleryItem,
} from '../data/catalog';
import { StudioImage } from './StudioImage';

interface ResultsSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ResultsSection({ onSelectService }: ResultsSectionProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="resultados"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Resultados reais</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Quem trouxe o veículo, aprova
          </h2>
        </div>

        <a
          href="#contato"
          className="inline-flex items-center gap-2.5 bg-surface-container-low border border-outline-variant rounded-sm px-4 py-2.5 hover:bg-surface-container transition-colors duration-150 self-start md:self-auto"
        >
          <span className="flex items-center gap-0.5 text-tertiary" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-current" />
            ))}
          </span>
          <span className="font-label text-xs text-on-surface sm:whitespace-nowrap">
            5,0 · Avaliações de clientes
          </span>
        </a>
      </div>

      {/* 4 Client Reviews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch mb-8">
        {CLIENT_REVIEWS.map((review) => (
          <article
            key={review.author}
            className="bg-surface-container-low border border-outline-variant rounded-md p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex items-center gap-0.5 text-tertiary"
                aria-label="5 de 5 estrelas"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="text-xs text-on-surface-variant font-label">
                {review.service}
              </span>
            </div>

            <p className="text-sm text-on-surface leading-relaxed text-pretty">
              “{review.quote}”
            </p>

            <div className="text-xs font-label text-on-surface-variant">
              <span className="text-on-surface font-medium">{review.author}</span>
              <span className="mx-1.5 text-outline" aria-hidden="true">·</span>
              <span>{review.role}</span>
            </div>
          </article>
        ))}
      </div>

      {/* 4 Real Result Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {RESULT_GALLERY.map((item) => (
          <figure
            key={item.id}
            className="group bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col hover:border-outline transition-colors duration-150"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(item)}
              className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-offset-[-2px]"
              aria-label={`Ampliar foto: ${item.title}`}
            >
              <StudioImage
                src={item.image}
                alt={item.alt}
                fallbackLabel={item.title}
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  item.imagePosition ?? 'object-center'
                }`}
              />
              {item.overlayTopLeft && (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-surface/95 via-surface/65 to-transparent"
                  aria-hidden="true"
                />
              )}
              <div className="absolute inset-0 bg-surface/0 group-hover:bg-surface/20 transition-colors duration-150" aria-hidden="true" />
              <span className="absolute top-3 left-3 bg-surface/90 border border-outline-variant px-2.5 py-1 rounded-sm font-label text-[11px] font-medium text-on-surface">
                {item.tag}
              </span>
              <span
                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-sm bg-surface/85 border border-outline-variant text-on-surface opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                aria-hidden="true"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </button>

            <figcaption className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div>
                <p className="font-headline text-[15px] font-bold text-on-surface">
                  {item.title}
                </p>
                <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(item.quoteService)}
                className="self-start inline-flex items-center gap-1.5 text-xs font-label text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer"
              >
                <span>Agendar este serviço</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-surface-container-low border border-outline-variant rounded-lg max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full bg-surface">
              <StudioImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className={`w-full h-full object-cover ${activePhoto.imagePosition ?? 'object-center'}`}
              />
              {activePhoto.overlayTopLeft && (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-surface/95 via-surface/65 to-transparent"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Fechar visualização"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface/90 border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-label text-xs text-on-surface-variant">
                  {activePhoto.tag}
                </span>
                <h3
                  id="lightbox-title"
                  className="font-headline text-lg font-bold text-on-surface mt-0.5"
                >
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  {activePhoto.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const svc = activePhoto.quoteService;
                  setActivePhoto(null);
                  onSelectService(svc);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-sm font-headline text-xs font-bold uppercase tracking-wider hover:bg-on-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Agendar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
