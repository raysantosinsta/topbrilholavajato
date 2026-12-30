import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="duvidas"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs font-label tracking-wide text-on-surface-variant">
            <span className="w-5 h-px bg-on-surface-variant/70 shrink-0" aria-hidden="true" />
            <span>Dúvidas frequentes</span>
          </div>
          <h2
            className="font-headline font-extrabold text-on-surface tracking-tight leading-tight text-2xl md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Perguntas que sempre recebemos
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Não achou a sua? Chame no WhatsApp ou clique em agendar para falar com a
            nossa equipe.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="font-headline text-[15px] md:text-base font-bold leading-snug">
                      {item.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-45 text-on-surface' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={`${item.id}-panel`} className="pb-5 pr-2 sm:pr-8">
                      <p className="text-sm md:text-[15px] text-on-surface-variant leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
