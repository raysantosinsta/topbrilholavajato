import { ArrowRight, Check } from 'lucide-react';
import { PACKAGE_LINES } from '../data/catalog';

interface PackagesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function PackagesSection({ onSelectService }: PackagesSectionProps) {
  return (
    <section
      id="linhas"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Nossos pacotes</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Da lavagem rápida à{' '}
            <span className="text-metallic">proteção total.</span>
          </h2>
        </div>

        <div className="lg:col-span-5">
          <p className="text-base text-on-surface-variant leading-relaxed text-pretty">
            Compare o que entra em cada nível de atendimento: Express, Premium, Gold ou
            tratamentos avançados de proteção da pintura.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {PACKAGE_LINES.map((pkg) => {
          const isGold = pkg.accent === 'gold';
          return (
            <article
              key={pkg.number}
              className={`rounded-md p-5 sm:p-6 flex flex-col justify-between gap-6 border transition-all duration-200 hover:-translate-y-0.5 ${
                isGold
                  ? 'bg-surface-container border-tertiary/45 hover:border-tertiary/80'
                  : 'bg-surface-container-low border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                  <span className="font-label text-xs text-on-surface-variant">
                    {pkg.number}. {pkg.eyebrow}
                  </span>
                  <span
                    className={`font-label text-xs tabular-nums ${
                      isGold ? 'text-tertiary font-medium' : 'text-on-surface-variant'
                    }`}
                  >
                    {pkg.startingPrice}
                  </span>
                </div>

                <div>
                  <h3 className="font-headline text-xl font-bold text-on-surface leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-2.5 pt-2">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-on-surface/90"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isGold ? 'text-tertiary' : 'text-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(pkg.quoteService)}
                className={`inline-flex items-center justify-between gap-2 w-full px-4 py-3 rounded-sm font-headline text-xs font-bold uppercase tracking-wider transition-colors duration-150 cursor-pointer ${
                  isGold
                    ? 'bg-tertiary text-on-tertiary hover:bg-tertiary/90'
                    : 'bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high hover:border-outline'
                }`}
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
