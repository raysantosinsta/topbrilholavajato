import { Film, Play } from 'lucide-react';
import { VIDEO_PROOFS } from '../data/catalog';

export function VideoProofSection() {
  return (
    <section
      id="videos"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Prova social em vídeo</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Veja nossos resultados na prática
          </h2>
        </div>

        <p className="text-sm text-on-surface-variant max-w-md leading-relaxed text-pretty">
          Registros reais dos nossos atendimentos, antes e depois e acabamento final dos
          veículos no estúdio.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {VIDEO_PROOFS.map((item) => (
          <article
            key={item.id}
            className="bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[4/5] w-full bg-surface-container overflow-hidden border-b border-outline-variant">
              {item.videoSrc ? (
                <video
                  src={item.videoSrc}
                  poster={item.posterSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6 text-center bg-gradient-to-b from-surface-container via-surface-container-low to-surface-container-lowest">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface">
                    <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-wider text-on-surface-variant bg-surface/80 border border-outline-variant px-2.5 py-1 rounded-sm">
                      <Film className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Vídeo em breve</span>
                    </span>
                    <p className="text-xs text-on-surface-variant/80 max-w-[220px] leading-relaxed">
                      Espaço reservado para vídeo real de atendimento.
                    </p>
                  </div>
                </div>
              )}

              <span className="absolute top-3 left-3 bg-surface/90 border border-outline-variant px-2.5 py-1 rounded-sm font-label text-[11px] font-medium text-on-surface pointer-events-none">
                {item.tag}
              </span>
            </div>

            <div className="p-5 flex flex-col gap-1.5">
              <h3 className="font-headline text-[15px] font-bold text-on-surface">
                {item.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
