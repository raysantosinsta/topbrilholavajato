import { useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  QUOTE_SERVICE_OPTIONS,
  VEHICLE_SIZES,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimatedTotal,
  formatBRL,
  type QuoteFormState,
  type VehicleSize,
} from '../data/catalog';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  formState: QuoteFormState;
  onChange: (next: QuoteFormState) => void;
}

export function QuoteModal({
  open,
  onClose,
  formState,
  onChange,
}: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const toggleService = (value: string) => {
    const exists = formState.services.includes(value);
    const nextServices = exists
      ? formState.services.filter((item) => item !== value)
      : [...formState.services, value];
    onChange({ ...formState, services: nextServices });
  };

  const setPorte = (porte: VehicleSize) => {
    onChange({ ...formState, porte });
  };

  const message = buildWhatsAppMessage(formState);
  const whatsAppUrl = buildWhatsAppUrl(message);
  const estimate = calculateEstimatedTotal(formState);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="quote-modal-title"
      aria-describedby="quote-modal-desc"
      className="quote-modal bg-surface-container-low text-on-surface border border-outline-variant rounded-lg p-0 max-w-2xl w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] m-auto max-h-[90vh] overflow-y-auto"
    >
      <div className="p-4 sm:p-6 md:p-7">
        {/* Header */}
        <header className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant">
          <div>
            <span className="font-label text-xs text-on-surface-variant">
              Agendamento rápido
            </span>
            <h2
              id="quote-modal-title"
              className="font-headline text-2xl font-bold text-on-surface mt-1"
            >
              Conte sobre o seu veículo
            </h2>
            <p
              id="quote-modal-desc"
              className="text-sm text-on-surface-variant mt-1"
            >
              Monte sua mensagem e envie direto pelo WhatsApp para confirmar horário e valor.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de orçamento"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Form Body */}
        <div className="py-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs text-on-surface-variant">
                Seu nome
              </span>
              <input
                type="text"
                value={formState.name}
                onChange={(e) => onChange({ ...formState, name: e.target.value })}
                placeholder="Ex.: Carlos Eduardo"
                className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs text-on-surface-variant">
                Veículo (marca, modelo e ano)
              </span>
              <input
                type="text"
                value={formState.car}
                onChange={(e) => onChange({ ...formState, car: e.target.value })}
                placeholder="Ex.: Fiat Argo 2024"
                className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          {/* Porte selector */}
          <fieldset className="flex flex-col gap-2">
            <legend className="font-label text-xs text-on-surface-variant mb-2">
              Porte (conforme tabela)
            </legend>
            <div className="flex flex-wrap gap-2">
              {VEHICLE_SIZES.map((size) => {
                const active = formState.porte === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPorte(size)}
                    className={`px-3 py-2 rounded-sm border text-xs sm:text-sm transition-colors duration-150 cursor-pointer text-left ${
                      active
                        ? 'bg-primary text-on-primary border-primary font-bold'
                        : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Tipo / Motorização */}
          <fieldset className="flex flex-col gap-2">
            <legend className="font-label text-xs text-on-surface-variant mb-2">
              Tipo de veículo
            </legend>
            <div className="flex flex-wrap gap-2">
              {(['Uso diário', '0 km / Seminovo'] as const).map((tipo) => {
                const active = formState.estado === tipo;
                return (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => onChange({ ...formState, estado: tipo })}
                    className={`px-3 py-2 rounded-sm border text-xs sm:text-sm transition-colors duration-150 cursor-pointer text-left ${
                      active
                        ? 'bg-primary text-on-primary border-primary font-bold'
                        : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                    }`}
                  >
                    {tipo}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() =>
                  onChange({ ...formState, isEvOrHybrid: !formState.isEvOrHybrid })
                }
                aria-pressed={formState.isEvOrHybrid}
                className={`px-3 py-2 rounded-sm border text-xs sm:text-sm transition-colors duration-150 cursor-pointer text-left ${
                  formState.isEvOrHybrid
                    ? 'bg-primary text-on-primary border-primary font-bold'
                    : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                }`}
              >
                É elétrico ou híbrido
              </button>
            </div>
          </fieldset>

          {/* Services multi-select */}
          <fieldset className="flex flex-col gap-2">
            <legend className="font-label text-xs text-on-surface-variant mb-2">
              Serviços desejados (pode marcar mais de um)
            </legend>
            <div className="flex flex-wrap gap-2">
              {QUOTE_SERVICE_OPTIONS.map((opt) => {
                const active = formState.services.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleService(opt.value)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-sm border text-xs sm:text-sm transition-colors duration-150 cursor-pointer text-left leading-snug ${
                      active
                        ? 'bg-primary text-on-primary border-primary font-bold'
                        : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Notes */}
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-xs text-on-surface-variant">
              Observações (opcional)
            </span>
            <textarea
              rows={2}
              value={formState.notes}
              onChange={(e) => onChange({ ...formState, notes: e.target.value })}
              placeholder="Ex.: horário de preferência, manchas no banco..."
              className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none resize-none"
            />
          </label>

          {/* Live estimate + message preview */}
          <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant">
              <span className="font-label text-xs text-on-surface-variant">
                Estimativa pela tabela ({formState.porte})
              </span>
              {estimate.subtotal !== null ? (
                <span className="font-headline text-lg font-bold text-tertiary tabular-nums">
                  {formatBRL(estimate.subtotal)}
                  {estimate.hasCustomServices && (
                    <span className="font-label text-xs font-normal text-on-surface-variant ml-1.5">
                      + itens sob avaliação
                    </span>
                  )}
                </span>
              ) : (
                <span className="font-label text-xs text-on-surface">
                  {formState.services.length > 0
                    ? 'Sob avaliação pelo WhatsApp'
                    : 'Selecione um serviço'}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] text-on-surface-variant">
                  Prévia da mensagem
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 text-xs font-label text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                      <span className="text-secondary">Mensagem copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap break-words font-label text-xs text-on-surface/90 bg-surface-container-lowest border border-outline-variant rounded-sm p-3 leading-relaxed overflow-x-auto">
                {message}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <footer className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-5 border-t border-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm border border-outline-variant text-on-surface font-headline text-xs font-bold uppercase tracking-wider hover:bg-surface-container transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-secondary text-on-secondary font-headline text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enviar pelo WhatsApp</span>
          </a>
        </footer>
      </div>
    </dialog>
  );
}
