import { useState } from 'react';
import { ArrowRight, Award, BadgeCheck, Zap } from 'lucide-react';
import {
  OFFICIAL_PRICE_TABLE,
  formatBRL,
  type VehicleSize,
} from '../data/catalog';

interface PricingSectionProps {
  onSelectPriceOption: (size: VehicleSize, serviceName: string) => void;
  onOpenQuote: () => void;
}

const FILTER_OPTIONS: { value: VehicleSize | 'Todos'; label: string }[] = [
  { value: 'Todos', label: 'Todos' },
  { value: 'Moto', label: 'Moto' },
  { value: 'Carro Pequeno', label: 'Pequeno' },
  { value: 'Carro Médio', label: 'Médio' },
  { value: 'Carro Grande', label: 'Grande' },
  { value: 'Utilitário HR', label: 'HR' },
];

export function PricingSection({
  onSelectPriceOption,
  onOpenQuote,
}: PricingSectionProps) {
  const [selectedSize, setSelectedSize] = useState<VehicleSize | 'Todos'>('Todos');

  const visibleRows =
    selectedSize === 'Todos'
      ? OFFICIAL_PRICE_TABLE
      : OFFICIAL_PRICE_TABLE.filter((row) => row.size === selectedSize);

  return (
    <section
      id="precos"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Tabela de preços</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Valores por porte do veículo
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed text-pretty">
            Preços transparentes para Moto, Carro Pequeno, Carro Médio, Carro Grande e
            Utilitário HR. Clique em qualquer valor para pré-selecionar no orçamento.
          </p>
        </div>

        {/* Interactive segmented filter */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-surface-container-low border border-outline-variant rounded-md self-start lg:self-auto w-full sm:w-auto"
          role="tablist"
          aria-label="Filtrar por porte do veículo"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = selectedSize === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSize(opt.value)}
                className={`px-3 py-2 text-xs font-label rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer flex-1 sm:flex-initial text-center ${
                  active
                    ? 'bg-primary text-on-primary font-medium'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Pricing Cards (no horizontal scroll needed) */}
      <div className="md:hidden flex flex-col gap-4">
        {visibleRows.map((row) => (
          <article
            key={row.size}
            className="bg-surface-container-low border border-outline-variant rounded-md p-5 flex flex-col gap-4"
          >
            <div className="pb-3 border-b border-outline-variant">
              <h3 className="font-headline text-base font-bold text-on-surface">
                {row.label}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">{row.examples}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {row.express !== null && (
                <button
                  type="button"
                  onClick={() => onSelectPriceOption(row.size, 'Lavagem Express')}
                  className="flex items-center justify-between sm:flex-col sm:items-start gap-1 bg-surface-container border border-outline-variant hover:border-outline rounded-sm px-4 py-3 text-left transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface-variant">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Express</span>
                  </span>
                  <span className="font-headline text-base font-bold text-primary tabular-nums">
                    {formatBRL(row.express)}
                  </span>
                </button>
              )}

              {row.premium !== null && (
                <button
                  type="button"
                  onClick={() => onSelectPriceOption(row.size, 'Lavagem Premium')}
                  className="flex items-center justify-between sm:flex-col sm:items-start gap-1 bg-surface-container border border-outline-variant hover:border-outline rounded-sm px-4 py-3 text-left transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface-variant">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Premium</span>
                  </span>
                  <span className="font-headline text-base font-bold text-primary tabular-nums">
                    {formatBRL(row.premium)}
                  </span>
                </button>
              )}

              {row.gold !== null && (
                <button
                  type="button"
                  onClick={() => onSelectPriceOption(row.size, 'Lavagem Gold')}
                  className="flex items-center justify-between sm:flex-col sm:items-start gap-1 bg-surface-container border border-tertiary/40 hover:border-tertiary rounded-sm px-4 py-3 text-left transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-xs text-tertiary">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Gold</span>
                  </span>
                  <span className="font-headline text-base font-bold text-tertiary tabular-nums">
                    {formatBRL(row.gold)}
                  </span>
                </button>
              )}
            </div>

            {(row.expressNote || row.goldNote) && (
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {row.expressNote ?? row.goldNote}
              </p>
            )}
          </article>
        ))}
      </div>

      {/* Desktop/Tablet Pricing Matrix Table */}
      <div className="hidden md:block w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container">
              <th
                scope="col"
                className="px-6 py-4 w-1/4 font-label text-xs font-medium text-on-surface-variant"
              >
                Porte do veículo
              </th>
              <th
                scope="col"
                className="px-6 py-4 w-1/4 text-on-surface border-l border-outline-variant"
              >
                <div className="inline-flex items-center gap-2 font-headline text-sm font-bold">
                  <Zap className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                  <span>Lavagem Express</span>
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-4 w-1/4 text-on-surface border-l border-outline-variant"
              >
                <div className="inline-flex items-center gap-2 font-headline text-sm font-bold">
                  <BadgeCheck className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                  <span>Lavagem Premium</span>
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-4 w-1/4 text-on-surface border-l border-outline-variant"
              >
                <div className="inline-flex items-center gap-2 font-headline text-sm font-bold">
                  <Award className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  <span>Lavagem Gold</span>
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-outline-variant">
            {visibleRows.map((row) => (
              <tr key={row.size} className="hover:bg-surface-container/40 transition-colors duration-150">
                <td className="px-6 py-5 align-top">
                  <div className="font-headline text-[15px] font-bold text-on-surface">
                    {row.label}
                  </div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    {row.examples}
                  </div>
                </td>

                <td className="px-6 py-5 border-l border-outline-variant align-top">
                  {row.express !== null ? (
                    <button
                      type="button"
                      onClick={() => onSelectPriceOption(row.size, 'Lavagem Express')}
                      className="text-left group cursor-pointer w-full"
                    >
                      <span className="font-headline text-lg font-bold text-primary tabular-nums group-hover:underline underline-offset-4">
                        {formatBRL(row.express)}
                      </span>
                      {row.expressNote && (
                        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                          {row.expressNote}
                        </p>
                      )}
                      <span className="block text-[11px] font-label text-on-surface-variant/0 group-hover:text-on-surface-variant transition-colors mt-1">
                        Selecionar →
                      </span>
                    </button>
                  ) : (
                    <span className="text-sm text-on-surface-variant/70">—</span>
                  )}
                </td>

                <td className="px-6 py-5 border-l border-outline-variant align-top">
                  {row.premium !== null ? (
                    <button
                      type="button"
                      onClick={() => onSelectPriceOption(row.size, 'Lavagem Premium')}
                      className="text-left group cursor-pointer w-full"
                    >
                      <span className="font-headline text-lg font-bold text-primary tabular-nums group-hover:underline underline-offset-4">
                        {formatBRL(row.premium)}
                      </span>
                      <span className="block text-[11px] font-label text-on-surface-variant/0 group-hover:text-on-surface-variant transition-colors mt-1">
                        Selecionar →
                      </span>
                    </button>
                  ) : (
                    <span className="text-sm text-on-surface-variant/70">—</span>
                  )}
                </td>

                <td className="px-6 py-5 border-l border-outline-variant align-top">
                  {row.gold !== null ? (
                    <button
                      type="button"
                      onClick={() => onSelectPriceOption(row.size, 'Lavagem Gold')}
                      className="text-left group cursor-pointer w-full"
                    >
                      <span className="font-headline text-lg font-bold text-tertiary tabular-nums group-hover:underline underline-offset-4">
                        {formatBRL(row.gold)}
                      </span>
                      {row.goldNote && (
                        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                          {row.goldNote}
                        </p>
                      )}
                      <span className="block text-[11px] font-label text-tertiary/0 group-hover:text-tertiary transition-colors mt-1">
                        Selecionar →
                      </span>
                    </button>
                  ) : (
                    <span className="text-sm text-on-surface-variant/70">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer summary note */}
      <div className="mt-4 bg-surface-container-low border border-outline-variant rounded-md px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-on-surface leading-relaxed">
          <strong className="font-bold">O que inclui:</strong>{' '}
          <span className="text-on-surface-variant">
            Express (lavagem, aspiração e cera de carnaúba) · Premium (lavagem, aspiração, limpeza interna, cera de carnaúba, lavagem de chassi e lubrificação) · Gold (serviços da Premium + lavagem do motor).
          </span>
        </p>
        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center gap-1.5 font-headline text-xs font-bold uppercase tracking-wider text-primary hover:text-on-primary-container transition-colors shrink-0 whitespace-nowrap cursor-pointer"
        >
          <span>Agendar lavagem</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
